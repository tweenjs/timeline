// Bundles the editor into one classic script, dist/editor.js: `bun run build`.
//
// The editor is written as ES modules, and a browser does not load modules from
// a page that was opened as a file: it only does over http(s). A classic script
// has no such rule, so with the bundle index.html works when it is simply opened,
// with no web server.
//
// Two things the editor only needs later are not in the file, and not served by
// this project at all: three.js (a layer that is a 3D scene) and the Lezer
// grammar (the colours of the code panel). They are EXTERNAL here, so the bundle
// keeps their `import('three')` as it is written, and the browser reads them when
// they are wanted from the jsDelivr CDN, a third party: the import map of
// index.html gives each name its address, at one exact version. A classic script
// can import a module that way, also on a page that was opened as a file. Without
// the network the editor works, apart from 3D scenes and the colours of the code.
//
// The premade templates (File > Premade templates) are not in the file either:
// each is a script of its own, dist/templates/<name>.js, which the editor reads
// when that template is chosen (src/templates.js). They are made here from the
// sources of the templates pack.
//
// `bun run dev` builds again whenever a source file changes.
import {watch} from 'node:fs'
import {mkdir, readFile, rm, writeFile} from 'node:fs/promises'
import {TEMPLATES, templateFile, templateScript} from '../src/model/templates.js'

/** What is read from the CDN when it is wanted (the import map of index.html), and so is not bundled. */
const EXTERNAL = ['three', 'three/*', '@lezer/*']

const TEMPLATE_SOURCES = 'public/docs/templates/src/'

async function build() {
	const started = performance.now()
	const result = await Bun.build({
		entrypoints: ['src/main.js'],
		outdir: 'dist',
		naming: 'editor.js',
		format: 'iife',
		target: 'browser',
		external: EXTERNAL,
		minify: true,
		sourcemap: 'linked',
		throw: false,
	})
	for (const log of result.logs) console.error(log)
	if (!result.success) return false
	const size = result.outputs.find(output => output.path.endsWith('editor.js'))?.size ?? 0
	console.log(`built dist/editor.js (${Math.round(size / 1024)} kB, ${Math.round(performance.now() - started)} ms)`)
	return true
}

/** A file for each premade template: its code, from the sources of the pack. */
async function templates() {
	const manifest = JSON.parse(await readFile(TEMPLATE_SOURCES + 'pack.json', 'utf8'))
	await mkdir('dist/templates', {recursive: true})
	for (const template of TEMPLATES) {
		const entry = manifest.templates.find(item => item.name === template.name)
		if (!entry) throw new Error(`${template.name} is not in ${TEMPLATE_SOURCES}pack.json.`)
		await writeFile(
			templateFile(template),
			templateScript(template.slug, await readFile(TEMPLATE_SOURCES + entry.file, 'utf8')),
		)
	}
	console.log(`wrote ${TEMPLATES.length} templates to dist/templates/`)
}

await rm('dist', {recursive: true, force: true})
const built = await build()
await templates()

if (process.argv.includes('--watch')) {
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let timer
	watch('src', {recursive: true}, () => {
		clearTimeout(timer)
		timer = setTimeout(build, 50)
	})
	console.log('watching src/ (open index.html, and reload it after a change)')
} else if (!built) process.exit(1)
