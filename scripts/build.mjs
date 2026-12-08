// Bundles the editor into one classic script, dist/editor.js: `bun run build`.
//
// The editor is written as ES modules, and a browser does not load modules from
// a page that was opened as a file: it only does over http(s). A classic script
// has no such rule, so with the bundle index.html works when it is simply opened,
// with no web server. Everything is in the one file, including what the editor
// only needs later (three.js, the highlighter's grammar): a classic script cannot
// import the rest when it is wanted. That code is still not run until then.
//
// `bun run dev` builds again whenever a source file changes.
import {watch} from 'node:fs'
import {rm} from 'node:fs/promises'

async function build() {
	const started = performance.now()
	const result = await Bun.build({
		entrypoints: ['src/main.js'],
		outdir: 'dist',
		naming: 'editor.js',
		format: 'iife',
		target: 'browser',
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

await rm('dist', {recursive: true, force: true})
const built = await build()

if (process.argv.includes('--watch')) {
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let timer
	watch('src', {recursive: true}, () => {
		clearTimeout(timer)
		timer = setTimeout(build, 50)
	})
	console.log('watching src/ (open index.html, and reload it after a change)')
} else if (!built) process.exit(1)
