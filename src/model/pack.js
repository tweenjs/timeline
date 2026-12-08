/**
 * Templates packs: one file that holds ready-made timelines, with their
 * pictures. A pack is a `.tar.gz` of a manifest and the files it names:
 *
 *     pack.json              {format, version, name, templates: [{name, description, file, image}]}
 *     code/dot-globe.js      the code of a timeline, as File > Save writes it
 *     embeds/dot-globe.png   its picture (optional)
 *
 * The folders are a habit, not a rule: the manifest says where each file is.
 * Nothing here runs code: a pack is unpacked into text and bytes.
 */

/** @typedef {{name: string, description: string, code: string, image: {type: string, bytes: Uint8Array} | null}} PackTemplate */
/** @typedef {{name: string, templates: PackTemplate[]}} Pack */

export const PACK_FORMAT = 'tweenjs-timeline-templates'
export const PACK_MANIFEST = 'pack.json'
/** The file names a pack may have. */
export const PACK_NAME = /\.(tgz|tar\.gz)$/i
/** The most a pack may hold, unpacked: a file that claims more is refused. */
const MAX_BYTES = 64 * 1024 * 1024
const MAX_TEMPLATES = 200

const IMAGE_TYPES = {
	png: 'image/png',
	jpg: 'image/jpeg',
	jpeg: 'image/jpeg',
	webp: 'image/webp',
	gif: 'image/gif',
	svg: 'image/svg+xml',
}

const utf8 = new TextDecoder('utf-8', {fatal: true})
const text = bytes => {
	try {
		return utf8.decode(bytes)
	} catch {
		throw new Error('A file that should be text is not UTF-8 text.')
	}
}

/** Unpacks gzip data, and stops at `limit` bytes. @param {Uint8Array} bytes @param {number} limit */
async function gunzip(bytes, limit) {
	const stream = new Blob([/** @type {BlobPart} */ (bytes)]).stream().pipeThrough(new DecompressionStream('gzip'))
	const reader = stream.getReader()
	const chunks = []
	let size = 0
	try {
		for (;;) {
			const {done, value} = await reader.read()
			if (done) break
			size += value.length
			if (size > limit) {
				await reader.cancel()
				throw new Error('The pack is too large.')
			}
			chunks.push(value)
		}
	} catch (error) {
		if (error.message === 'The pack is too large.') throw error
		throw new Error('The pack is damaged: its data cannot be unpacked.')
	}
	const out = new Uint8Array(size)
	let offset = 0
	for (const chunk of chunks) {
		out.set(chunk, offset)
		offset += chunk.length
	}
	return out
}

/** The files of a tar archive. @param {Uint8Array} bytes @returns {Map<string, Uint8Array>} */
function untar(bytes) {
	const field = (from, length) => {
		const part = bytes.subarray(from, from + length)
		const zero = part.indexOf(0)
		return text(zero < 0 ? part : part.subarray(0, zero))
	}
	const files = new Map()
	let longName = ''
	for (let at = 0; at + 512 <= bytes.length;) {
		const name = field(at, 100)
		if (!name) break
		const size = parseInt(field(at + 124, 12).trim() || '0', 8)
		if (!Number.isFinite(size) || at + 512 + size > bytes.length) throw new Error('The tar file is damaged.')
		const type = String.fromCharCode(bytes[at + 156] || 48)
		const data = bytes.subarray(at + 512, at + 512 + size)
		// A GNU long name is a record of its own, before the file it names.
		if (type === 'L') longName = text(data).replace(/\0+$/, '')
		else {
			if (type === '0' || type === '7') {
				const prefix = field(at + 345, 155)
				files.set((longName || (prefix ? prefix + '/' + name : name)).replace(/^\.\//, ''), data)
			}
			if (type !== 'x' && type !== 'g') longName = ''
		}
		at += 512 + Math.ceil(size / 512) * 512
	}
	return files
}

/**
 * Reads a templates pack: a `.tar.gz` file.
 * @param {Uint8Array} bytes @returns {Promise<Pack>}
 */
export async function readPack(bytes) {
	if (bytes.length > MAX_BYTES) throw new Error('The pack is too large.')
	if (bytes[0] !== 0x1f || bytes[1] !== 0x8b) throw new Error('This is not a templates pack: it is not a .tar.gz file.')
	const files = untar(await gunzip(bytes, MAX_BYTES))

	// An archive of a folder has every file under that folder: the manifest says where.
	const found = [...files.keys()]
		.filter(name => name.split('/').pop() === PACK_MANIFEST)
		.sort((a, b) => a.split('/').length - b.split('/').length)[0]
	if (!found) throw new Error(`This is not a templates pack: it has no ${PACK_MANIFEST}.`)
	const root = found.slice(0, -PACK_MANIFEST.length)
	let manifest
	try {
		manifest = JSON.parse(text(files.get(found)))
	} catch {
		throw new Error(`${PACK_MANIFEST} is not JSON.`)
	}

	if (!manifest || manifest.format !== PACK_FORMAT) {
		throw new Error(`This is not a templates pack: its format is not "${PACK_FORMAT}".`)
	}
	if (manifest.version !== 1) throw new Error('This pack was made for a newer editor.')
	const list = manifest.templates
	if (!Array.isArray(list) || !list.length) throw new Error('The pack has no templates.')
	if (list.length > MAX_TEMPLATES) throw new Error('The pack has too many templates.')

	const templates = list.map((entry, index) => {
		const where = `Template ${index + 1}`
		if (!entry || typeof entry.name !== 'string' || !entry.name.trim()) throw new Error(`${where} has no name.`)
		if (typeof entry.file !== 'string') throw new Error(`${entry.name} names no file.`)
		const code = files.get(root + entry.file)
		if (!code) throw new Error(`${entry.name}: ${entry.file} is not in the pack.`)
		/** @type {PackTemplate['image']} */
		let image = null
		if (typeof entry.image === 'string') {
			const type = IMAGE_TYPES[entry.image.split('.').pop()?.toLowerCase() ?? '']
			const data = files.get(root + entry.image)
			if (type && data) image = {type, bytes: data}
		}
		return {
			name: entry.name.trim(),
			description: typeof entry.description === 'string' ? entry.description : '',
			code: text(code),
			image,
		}
	})
	return {
		name: typeof manifest.name === 'string' && manifest.name.trim() ? manifest.name.trim() : 'Templates',
		templates,
	}
}

/**
 * A `.tar.gz` of files, in the order given. The same files make the same
 * archive: no dates, no owners.
 * @param {Array<[name: string, data: Uint8Array]>} files @returns {Promise<Uint8Array>}
 */
export async function tarGz(files) {
	const encoder = new TextEncoder()
	const parts = []
	for (const [name, data] of files) {
		const header = new Uint8Array(512)
		const write = (value, at) => header.set(encoder.encode(value), at)
		if (encoder.encode(name).length > 100) throw new Error(`${name}: a name in a pack may be 100 bytes long.`)
		write(name, 0)
		write('0000644\0', 100)
		write('0000000\0', 108)
		write('0000000\0', 116)
		write(data.length.toString(8).padStart(11, '0') + '\0', 124)
		write('00000000000\0', 136)
		write('        ', 148) // the checksum counts itself as spaces
		write('0', 156)
		write('ustar\x0000', 257)
		write(
			header
				.reduce((sum, byte) => sum + byte, 0)
				.toString(8)
				.padStart(6, '0') + '\0 ',
			148,
		)
		parts.push(header, data, new Uint8Array((512 - (data.length % 512)) % 512))
	}
	parts.push(new Uint8Array(1024))
	const packed = new Blob(/** @type {BlobPart[]} */ (parts)).stream().pipeThrough(new CompressionStream('gzip'))
	return new Uint8Array(await new Response(packed).arrayBuffer())
}

/** A file name made of a template's name: `Dot globe` is `dot-globe`. @param {string} name */
export const slug = name =>
	name
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '')
		.slice(0, 60) || 'template'

/**
 * Writes a templates pack: the reverse of `readPack`.
 * @param {Pack} pack @returns {Promise<Uint8Array>}
 */
export async function writePack(pack) {
	const encoder = new TextEncoder()
	const extensions = Object.fromEntries(Object.entries(IMAGE_TYPES).map(([extension, type]) => [type, extension]))
	/** @type {Array<[string, Uint8Array]>} */
	const files = []
	const taken = new Set()
	const templates = pack.templates.map(template => {
		let base = slug(template.name)
		for (let n = 2; taken.has(base); n++) base = `${slug(template.name)}-${n}`
		taken.add(base)
		const entry = {name: template.name, description: template.description, file: `code/${base}.js`}
		files.push([entry.file, encoder.encode(template.code)])
		if (template.image) {
			entry.image = `embeds/${base}.${extensions[template.image.type] ?? 'png'}`
			files.push([entry.image, template.image.bytes])
		}
		return entry
	})
	const manifest = {format: PACK_FORMAT, version: 1, name: pack.name, templates}
	return tarGz([[PACK_MANIFEST, encoder.encode(JSON.stringify(manifest, null, '\t') + '\n')], ...files])
}
