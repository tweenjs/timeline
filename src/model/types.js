import {CUBE} from './scenes.js'

/**
 * The document the editor edits, saves, shares and compiles.
 *
 * @typedef {import('./easingCurve.js').CurveNode} CurveNode
 * @typedef {'x' | 'y' | 'scale' | 'rotation' | 'opacity'} Prop
 * @typedef {'rect' | 'circle' | 'text' | 'three'} Shape
 * @typedef {'left' | 'right'} Align
 * @typedef {{type: 'preset', name: string} | {type: 'curve', nodes: CurveNode[]}} Ease
 * @typedef {{t: number, v: number, ease: Ease}} Keyframe
 * @typedef {{name: string, shape: Shape, color: string, width: number, height: number, text: string, radius?: number, scene?: import('./scenes.js').SceneCode, align?: Align, values: Record<Prop, number>, tracks: Record<Prop, Keyframe[]>, closed?: boolean}} Layer
 * @typedef {{duration: number, layers: Layer[]}} Doc
 */

/** @type {Prop[]} */
export const PROPS = ['x', 'y', 'scale', 'rotation', 'opacity']

/**
 * `three` is a 3D scene drawn with three.js by the layer's own code, its
 * `scene` (see scenes.js). It is a layer like any other, but its `rotation`
 * and `scale` are not applied to the picture: they are given to the scene,
 * which uses them as it likes (the Black hole moves its camera with them).
 */
export const SHAPES = ['rect', 'circle', 'text', 'three']
/** The shapes the "+" buttons of the timeline add. @type {['rect', 'circle', 'text']} */
export const BASIC_SHAPES = ['rect', 'circle', 'text']

export const PROP_DEFAULTS = {x: 0, y: 0, scale: 1, rotation: 0, opacity: 1}
export const COLORS = ['#ff6b6b', '#4dabf7', '#ffd43b', '#69db7c', '#b197fc', '#ffa94d']
export const LINEAR = 'Linear.None'

export const ALIGNS = ['left', 'right']

/** The corner radius of a rectangle that does not say its own. */
export const RADIUS = 6

/** The size of the stage, in the units of `x` and `y`. */
export const COMP = {width: 640, height: 360}

/** @param {string} [name] @returns {Ease} */
export function presetEase(name = LINEAR) {
	return {type: 'preset', name}
}

/**
 * @param {number} index
 * @param {Partial<Omit<Layer, 'tracks' | 'values'>> & {values?: Partial<Record<Prop, number>>}} [options]
 * @returns {Layer}
 */
export function createLayer(index, options = {}) {
	const shape = typeof options.shape === 'string' && SHAPES.includes(options.shape) ? options.shape : 'rect'
	/** @type {Layer} */
	const layer = {
		name: options.name ?? 'Layer ' + (index + 1),
		shape: /** @type {Shape} */ (shape),
		color: options.color ?? COLORS[index % COLORS.length],
		width: options.width ?? 80,
		height: options.height ?? 80,
		text: options.text ?? 'Text',
		values: {...PROP_DEFAULTS, ...options.values},
		tracks: {x: [], y: [], scale: [], rotation: [], opacity: []},
	}
	if (typeof options.radius === 'number' && options.radius >= 0 && options.radius !== RADIUS && layer.shape === 'rect')
		layer.radius = options.radius
	const align = options.align
	if (typeof align === 'string' && ALIGNS.includes(align) && layer.shape === 'text')
		layer.align = /** @type {Align} */ (align)
	// A three.js layer always has a scene: a cube, until it is given its own.
	if (layer.shape === 'three') {
		const scene = options.scene ?? CUBE
		layer.scene = {imports: [...scene.imports], source: scene.source}
	}
	return layer
}

/** @param {number} t @param {number} v @param {Ease} [ease] @returns {Keyframe} */
export function key(t, v, ease = presetEase()) {
	return {t, v, ease}
}

/** Every keyframe time of a document. @param {Doc} doc @returns {number[]} */
export function keyframeTimes(doc) {
	return doc.layers.flatMap(layer => PROPS.flatMap(prop => layer.tracks[prop].map(keyframe => keyframe.t)))
}
