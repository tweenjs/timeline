/** @typedef {import('../model/scenes.js').SceneCode} SceneCode */

/**
 * Runs the scene of a three.js layer: the code that is in the code panel.
 *
 * A scene's imports are resolved here rather than by the browser, because the
 * code is text in the editor, not a file. These are the modules it can import.
 *
 * three.js is not in the editor's bundle: it is read from the jsDelivr CDN, a
 * third party, when a scene asks for it. The names below are given their
 * addresses, at one exact version, by the import map of index.html, which the
 * files of three.js themselves need as well: an addon imports `three` by that
 * name. Only what a scene imports is read, and only once a document has a
 * three.js layer.
 * @type {Object<string, () => Promise<Object<string, unknown>>>}
 */
const MODULES = {
	three: () => import('three'),
	'three/addons/geometries/RoundedBoxGeometry.js': () => import('three/addons/geometries/RoundedBoxGeometry.js'),
	'three/addons/postprocessing/EffectComposer.js': () => import('three/addons/postprocessing/EffectComposer.js'),
	'three/addons/postprocessing/OutputPass.js': () => import('three/addons/postprocessing/OutputPass.js'),
	'three/addons/postprocessing/Pass.js': () => import('three/addons/postprocessing/Pass.js'),
	'three/addons/postprocessing/RenderPass.js': () => import('three/addons/postprocessing/RenderPass.js'),
	'three/addons/postprocessing/ShaderPass.js': () => import('three/addons/postprocessing/ShaderPass.js'),
	'three/addons/postprocessing/UnrealBloomPass.js': () => import('three/addons/postprocessing/UnrealBloomPass.js'),
}

/**
 * What a scene is drawn from: the playhead, and the layer at that moment.
 * @typedef {object} SceneFrame
 * @property {number} time
 * @property {number} duration
 * @property {boolean} playing
 * @property {number} width
 * @property {number} height
 * @property {number} x
 * @property {number} y
 * @property {number} scale
 * @property {number} rotation
 * @property {number} opacity
 */

/**
 * @typedef {object} SceneView
 * @property {(frame: SceneFrame) => void} draw
 * @property {(() => void)} [dispose]
 */

/**
 * The names an import statement brings in, with what they are.
 * @param {string} statement
 * @returns {Promise<Array<[string, unknown]>>}
 */
async function bindings(statement) {
	const match = statement.match(/^import\s+([\s\S]+?)\s+from\s*['"]([^'"]+)['"]$/)
	if (!match) throw new Error('This import cannot be read: ' + statement)
	const path = match[2].replace(/^three\/examples\/jsm\//, 'three/addons/')
	if (!Object.hasOwn(MODULES, path)) {
		throw new Error(`'${match[2]}' cannot be imported in the editor. It has: ${Object.keys(MODULES).join(', ')}.`)
	}
	/** @type {Object<string, unknown>} */
	let module
	try {
		module = await MODULES[path]()
	} catch (error) {
		// No network, or the CDN does not answer: the rest of the editor does not need it.
		throw new Error(`'${match[2]}' could not be loaded from cdn.jsdelivr.net: three.js needs the network.`, {
			cause: error,
		})
	}

	/** @type {Array<[string, unknown]>} */
	const found = []
	let clause = match[1]
	const named = clause.match(/\{([^}]*)\}/)
	if (named) {
		for (const part of named[1].split(',')) {
			const [name, alias = name] = part.trim().split(/\s+as\s+/)
			if (!name) continue
			if (!(name in module)) throw new Error(`'${match[2]}' has no export named ${name}.`)
			found.push([alias.trim(), module[name]])
		}
		clause = clause.replace(named[0], '')
	}
	const namespace = clause.match(/\*\s*as\s+([\w$]+)/)
	if (namespace) {
		found.push([namespace[1], module])
		clause = clause.replace(namespace[0], '')
	}
	const standard = clause.replace(/,/g, '').trim()
	if (standard) found.push([standard, module.default])
	return found
}

/**
 * Builds the scene on a canvas, once three.js is there. Throws what the scene's
 * code throws, and what says that three.js could not be loaded.
 * @param {HTMLCanvasElement} canvas
 * @param {SceneCode} scene
 * @returns {Promise<SceneView>}
 */
export async function mountScene(canvas, scene) {
	const scope = (await Promise.all(scene.imports.map(bindings))).flat()
	const make = new Function(...scope.map(([name]) => name), `'use strict'\nreturn (${scene.source}\n)`)(
		...scope.map(([, value]) => value),
	)
	if (typeof make !== 'function') throw new Error('`scene` must be a function that gets the canvas.')
	const view = make(canvas)
	if (typeof view === 'function') return {draw: view}
	if (typeof view?.draw !== 'function') {
		throw new Error('The scene function must return {draw(frame) {...}}, or a function that draws a frame.')
	}
	return view
}
