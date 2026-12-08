// Makes the templates pack from its sources in public/docs/templates/src/:
// the manifest (pack.json) and the files it names (code/, embeds/), as
// public/docs/templates/templates.tar.gz. The editor reads it with
// File > Import templates. The pack depends only on the sources.
import {readFile, writeFile} from 'node:fs/promises'
import {tarGz} from '../src/model/pack.js'

const source = 'public/docs/templates/src/'
const out = 'public/docs/templates/templates.tar.gz'

const manifest = JSON.parse(await readFile(source + 'pack.json', 'utf8'))
const names = ['pack.json']
for (const template of manifest.templates) {
	for (const name of [template.file, template.image]) if (name && !names.includes(name)) names.push(name)
}
/** @type {Array<[string, Uint8Array]>} */
const files = []
for (const name of names) files.push([name, await readFile(source + name)])
await writeFile(out, await tarGz(files))

console.log(`packed ${manifest.templates.length} templates into ${out}`)
