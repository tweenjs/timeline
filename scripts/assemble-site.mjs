// Assembles the publishable site into site/: the editor with no build step,
// just the files a static server needs. Runtime imports resolve through the
// import map in index.html (`@tweenjs/tween.js` from vendor/, three.js and
// the highlight grammars from the node_modules subset copied here).
import {cp, mkdir, rm} from 'node:fs/promises'

await rm('site', {recursive: true, force: true})
await mkdir('site', {recursive: true})

await cp('index.html', 'site/index.html')
// The installed app: its manifest, and the worker that keeps the files for offline use.
await cp('manifest.webmanifest', 'site/manifest.webmanifest')
await cp('sw.js', 'site/sw.js')
await cp('src', 'site/src', {recursive: true})
await cp('vendor', 'site/vendor', {recursive: true})
// public/ is the site's root files: the docs are at docs/ (Help > Docs).
// The templates are published as a pack only (docs/templates/templates.tar.gz):
// its sources, the loose files the pack is made from, stay in the repository.
await cp('public', 'site', {
	recursive: true,
	filter: from => !from.replaceAll('\\', '/').endsWith('docs/templates/src'),
})
await cp('LICENSE', 'site/LICENSE')

// What the import map points at: the three.js runtime and the Lezer grammars.
await mkdir('site/node_modules/three', {recursive: true})
await cp('node_modules/three/package.json', 'site/node_modules/three/package.json')
await cp('node_modules/three/build', 'site/node_modules/three/build', {recursive: true})
await cp('node_modules/three/examples', 'site/node_modules/three/examples', {recursive: true})
for (const name of ['common', 'lr', 'highlight', 'javascript']) {
	await mkdir(`site/node_modules/@lezer/${name}`, {recursive: true})
	await cp(`node_modules/@lezer/${name}/package.json`, `site/node_modules/@lezer/${name}/package.json`)
	await cp(`node_modules/@lezer/${name}/dist`, `site/node_modules/@lezer/${name}/dist`, {recursive: true})
}

console.log('assembled site/')
