// Vendors the tween.js runtime the editor imports: `bun run vendor` copies
// node_modules/@tweenjs/tween.js/dist/tween.esm.js to vendor/tween/ so the
// editor (and its import map) is self-contained and works from any static
// server, including directly from the repo with no install and no build.
import {copyFile, mkdir} from 'node:fs/promises'

await mkdir('vendor/tween', {recursive: true})
await copyFile('node_modules/@tweenjs/tween.js/dist/tween.esm.js', 'vendor/tween/tween.esm.js')
console.log('vendored vendor/tween/tween.esm.js')
