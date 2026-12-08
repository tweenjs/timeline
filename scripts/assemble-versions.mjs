// Adds every release to the assembled site, each whole (its docs with its
// editor) under site/v/<version>/, so that the docs of a version run the code
// of that version. Run after `bun run assemble`, in CI:
//
//   site/                    the newest: this commit
//   site/v/0.2.0/            the release this commit becomes, when it is one (SITE_RELEASING=true)
//   site/v/0.1.0/            an earlier release, assembled again from its tag
//   site/versions.json       {latest, versions}: what the version choice of the docs lists
//
// An earlier release is checked out from its tag into a folder of its own and
// assembled there with its own script and its own locked dependencies.
import {execFileSync} from 'node:child_process'
import {existsSync} from 'node:fs'
import {cp, mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

/** The most releases that are kept on the site, newest first. */
const KEEP = 20
const isVersion = value => /^\d+\.\d+\.\d+$/.test(value)
const run = (command, args, options = {}) =>
	execFileSync(command, args, {encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], ...options})

const {version: current} = JSON.parse(await readFile('site/version.json', 'utf8'))
const releasing = process.env.SITE_RELEASING === 'true'

/** Puts an assembled site under site/v/<version>/, and tells it where the root is. */
async function keep(version, from) {
	const to = `site/v/${version}`
	await rm(to, {recursive: true, force: true})
	await mkdir('site/v', {recursive: true})
	await cp(from, to, {recursive: true})
	await rm(join(to, 'versions.json'), {force: true})
	await writeFile(join(to, 'version.json'), JSON.stringify({version, root: '../../'}) + '\n')
}

const tagged = run('git', ['tag', '--list', 'v*', '--sort=-v:refname'])
	.split('\n')
	.map(tag => tag.replace(/^v/, ''))
	.filter(isVersion)
const versions = []
const work = await mkdtemp(join(tmpdir(), 'site-versions-'))

// The release this commit becomes has no tag yet: it is the site that was just assembled.
if (releasing && !tagged.includes(current)) {
	const copy = join(work, 'current')
	await cp('site', copy, {recursive: true, filter: from => !from.replaceAll('\\', '/').endsWith('site/v')})
	await keep(current, copy)
	versions.push(current)
}

for (const version of tagged.slice(0, KEEP - versions.length)) {
	const tree = join(work, version)
	try {
		run('git', ['worktree', 'add', '--detach', tree, 'v' + version])
		const options = {cwd: tree, env: {...process.env, SITE_VERSION: version}}
		run('bun', ['install', '--frozen-lockfile'], options)
		// A release from before the docs read Docsify and Mermaid from a CDN copies them from node_modules first.
		const {scripts = {}} = JSON.parse(await readFile(join(tree, 'package.json'), 'utf8'))
		if (scripts['vendor:docs']) run('bun', ['run', 'vendor:docs'], options)
		run('bun', ['run', 'assemble'], options)
		await keep(version, join(tree, 'site'))
		versions.push(version)
		console.log(`kept v${version}`)
	} catch (error) {
		// One release that cannot be assembled any more does not stop the site.
		console.warn(`v${version} could not be assembled, and is left out: ${error.message}`)
	} finally {
		try {
			run('git', ['worktree', 'remove', '--force', tree])
		} catch {
			// It was never added.
		}
	}
}
await rm(work, {recursive: true, force: true})

const compare = (a, b) => {
	const [x, y] = [a, b].map(version => version.split('.').map(Number))
	return y[0] - x[0] || y[1] - x[1] || y[2] - x[2]
}
versions.sort(compare)
// The root is this commit: the newest release, or what is newer than it.
if (!versions.includes(current)) versions.unshift(current)
await writeFile('site/versions.json', JSON.stringify({latest: current, versions}) + '\n')

// Docs that are opened as files cannot fetch these two: they hold them in docs/pages.js
// (scripts/assemble-site.mjs), which is written again now that both are known.
const all = await readFile('site/versions.json', 'utf8')
for (const site of ['site', ...versions.map(version => `site/v/${version}`)]) {
	const held = join(site, 'docs/pages.js')
	if (!existsSync(held) || !existsSync(join(site, 'version.json'))) continue
	const start = 'window.DOCS_FILES = '
	const pages = JSON.parse((await readFile(held, 'utf8')).slice(start.length))
	pages['version.json'] = await readFile(join(site, 'version.json'), 'utf8')
	pages['versions.json'] = all
	await writeFile(held, `${start}${JSON.stringify(pages).replaceAll('</', '<\\/')}\n`)
}
console.log(`site/versions.json: ${versions.map(version => 'v' + version).join(', ')} (latest v${current})`)
