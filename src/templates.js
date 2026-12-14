import {TEMPLATE_CALL, templateFile} from './model/templates.js'

/**
 * Reads the code of a premade template, when it is wanted: the editor's script
 * holds none of it (model/templates.js says what its file is, and why it is a
 * script). A template that was read is kept while the page is open.
 */

/** @type {Map<string, Promise<string>>} */
const read = new Map()
/** @type {Map<string, (code: string) => void>} */
const waiting = new Map()

// What a template's file calls. Only a template that was asked for is taken.
Object.defineProperty(globalThis, TEMPLATE_CALL, {
	value(/** @type {unknown} */ slug, /** @type {unknown} */ code) {
		if (typeof slug === 'string' && typeof code === 'string') waiting.get(slug)?.(code)
	},
})

/** @param {import('./model/templates.js').Template} template @returns {Promise<string>} */
export function loadTemplate(template) {
	let code = read.get(template.slug)
	if (!code) {
		code = new Promise((resolve, reject) => {
			const script = document.createElement('script')
			const done = () => {
				waiting.delete(template.slug)
				script.remove()
			}
			waiting.set(template.slug, text => {
				done()
				resolve(text)
			})
			script.onerror = () => {
				done()
				// The next try asks again: the network may be back by then.
				read.delete(template.slug)
				reject(new Error(`${templateFile(template)} could not be read.`))
			}
			// A file that loads and is not a template leaves nothing to wait for.
			script.onload = () => {
				if (!waiting.has(template.slug)) return
				done()
				read.delete(template.slug)
				reject(new Error(`${templateFile(template)} is not a template.`))
			}
			script.src = templateFile(template)
			document.head.append(script)
		})
		read.set(template.slug, code)
	}
	return code
}
