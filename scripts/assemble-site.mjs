// Assembles the publishable site into site/: the files of the editor and its
// docs, which work from a static server and when site/index.html is opened as a
// file. The editor's code is the one bundle of `bun run build` (dist/editor.js).
import {cp, mkdir, readdir, readFile, rm, writeFile} from 'node:fs/promises'

await rm('site', {recursive: true, force: true})
await mkdir('site', {recursive: true})

await cp('index.html', 'site/index.html')
await cp('dist', 'site/dist', {recursive: true})
// The installed app: its manifest, and the worker that keeps the files for offline use.
await cp('manifest.webmanifest', 'site/manifest.webmanifest')
await cp('sw.js', 'site/sw.js')
// Of src/, what the page asks for by name: the styles and the icons. The code is in the bundle.
for (const name of await readdir('src', {recursive: true})) {
	if (/\.(css|png|svg)$/.test(name)) await cp(`src/${name}`, `site/src/${name}`)
}
// public/ is the site's root files: the docs are at docs/ (Help > Docs).
// The templates are published as a pack only (docs/templates/templates.tar.gz):
// its sources, the loose files the pack is made from, stay in the repository.
await cp('public', 'site', {
	recursive: true,
	filter: from => !from.replaceAll('\\', '/').endsWith('docs/templates/src'),
})
await cp('LICENSE', 'site/LICENSE')

// Which release this site is: the docs show it, and offer the other releases
// (public/docs/widgets.js). CI passes the version of the release (SITE_VERSION);
// by hand it is the version of package.json. `root` is the way from this site to
// the root of the published one, which lists every release in versions.json:
// here they are the same place (scripts/assemble-versions.mjs adds the others).
const version = process.env.SITE_VERSION || JSON.parse(await readFile('package.json', 'utf8')).version
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`SITE_VERSION must be <major>.<minor>.<patch>, not "${version}".`)
await writeFile('site/version.json', JSON.stringify({version, root: './'}) + '\n')
await writeFile('site/versions.json', JSON.stringify({latest: version, versions: [version]}) + '\n')

// The docs opened as a file: a page cannot fetch its neighbours then, so the pages
// Docsify would fetch are also kept in a script, which is only loaded in that case
// (public/docs/widgets.js). Over http(s) the docs fetch the files as before.
/** @type {Record<string, string>} */
const pages = {}
for (const name of await readdir('site/docs')) {
	if (name.endsWith('.md')) pages[name] = await readFile(`site/docs/${name}`, 'utf8')
}
for (const name of ['version.json', 'versions.json']) pages[name] = await readFile(`site/${name}`, 'utf8')
await writeFile('site/docs/pages.js', `window.DOCS_FILES = ${JSON.stringify(pages).replaceAll('</', '<\\/')}\n`)

console.log(`assembled site/ (v${version})`)
