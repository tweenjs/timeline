import {normalizeDoc} from './compiler.js'

/**
 * A shared link is the page's address and, as its fragment, the code of the
 * timeline in base64: `https://example.org/#aW1wb3J0IHtFYXNpbmcs…`. Anyone can
 * read it back with `atob()`, and nothing is uploaded: a fragment is not sent
 * to the server.
 *
 * The alphabet is the URL-safe one (`-` and `_`, no padding), so that a link
 * survives being pasted into a chat. Standard base64 is read as well.
 *
 * Code is run to become a timeline, so the editor asks before it opens a link.
 *
 * Links made before this (`#t=…`: the document as deflated JSON) still open.
 *
 * @typedef {import('./types.js').Doc} Doc
 */

/** The code of a link, as base64 of its UTF-8 bytes. @param {string} code @returns {string} */
export function encodeCode(code) {
	const bytes = new TextEncoder().encode(code)
	let binary = ''
	// In pieces: a long argument list overflows the stack.
	for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
	return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/** The code in a link's fragment. Throws when it is not base64 of text. @param {string} text @returns {string} */
export function decodeCode(text) {
	if (text.length > LIMIT * 1.4) throw new Error('The shared code is too large.')
	// Some apps escape the fragment, or break it over lines.
	try {
		text = decodeURIComponent(text)
	} catch {}
	text = text.replace(/\s+/g, '')
	if (!/^[A-Za-z0-9+/_-]+={0,2}$/.test(text)) throw new Error('The link does not hold base64.')
	let binary
	try {
		binary = atob(text.replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, ''))
	} catch {
		throw new Error('The link does not hold base64.')
	}
	const bytes = Uint8Array.from(binary, char => char.charCodeAt(0))
	try {
		return new TextDecoder('utf-8', {fatal: true}).decode(bytes)
	} catch {
		throw new Error('The link does not hold text.')
	}
}

/**
 * The page's address, whatever it is (a site, or a file that was opened), with the code after the `#`.
 * @param {string} code
 * @returns {string}
 */
export function shareUrl(code) {
	return location.href.split('#')[0] + '#' + encodeCode(code)
}

const LIMIT = 2_000_000 // bytes of JSON

/** @param {Uint8Array<ArrayBuffer>} bytes @param {GenericTransformStream} transform */
async function pipe(bytes, transform) {
	const reader = new Blob([bytes]).stream().pipeThrough(transform).getReader()
	/** @type {Uint8Array<ArrayBuffer>[]} */
	const chunks = []
	let size = 0
	for (;;) {
		const {done, value} = await reader.read()
		if (done) break
		size += value.length
		if (size > LIMIT) throw new Error('The shared timeline is too large.')
		chunks.push(value)
	}
	return new Uint8Array(await new Blob(chunks).arrayBuffer())
}

/** @param {Doc} doc @returns {Promise<string>} */
export async function encodeDoc(doc) {
	const json = new TextEncoder().encode(JSON.stringify(doc))
	const compress = 'CompressionStream' in globalThis
	const bytes = compress ? await pipe(json, new CompressionStream('deflate-raw')) : json
	let binary = ''
	for (const byte of bytes) binary += String.fromCharCode(byte)
	return (compress ? 'z' : 'j') + btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/** @param {string} text @returns {Promise<Doc>} */
export async function decodeDoc(text) {
	if (text.length > LIMIT) throw new Error('The shared timeline is too large.')
	const binary = atob(text.slice(1).replace(/-/g, '+').replace(/_/g, '/'))
	let bytes = Uint8Array.from(binary, char => char.charCodeAt(0))
	if (text[0] === 'z') bytes = await pipe(bytes, new DecompressionStream('deflate-raw'))
	// A link is not from this editor: it may not bring code along as data.
	return normalizeDoc(JSON.parse(new TextDecoder().decode(bytes)), false)
}
