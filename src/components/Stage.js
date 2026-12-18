import {easingFunction, sampleTrack} from '../model/curveTools.js'
import {COMP, RADIUS} from '../model/types.js'
import {
	clamp,
	commit,
	doc,
	drag,
	getDocVersion,
	locked,
	player,
	round,
	select,
	setDoc,
	setValue,
	subscribe,
	ui,
} from '../state.js'
import {Base} from '../lib/nimble/Base.js'
import {html, svg} from '../lib/nimble/html.js'
import {controlsCss} from '../lib/controls.css.js'

/** @typedef {import('../model/types.js').Layer} Layer */
/** @typedef {import('../model/types.js').Prop} Prop */
/** @typedef {import('../model/types.js').Keyframe} Keyframe */
/** @typedef {import('../model/curveTools.js').EasingFn} EasingFn */
/** @typedef {import('../model/scenes.js').SceneCode} SceneCode */
/** @typedef {import('../scene3d/run.js').SceneView} SceneView */

let compScale = 1

/** The element of each layer, by layer index, and the styles last written to it. */
const shapes = []
/** @type {WeakMap<Element, {transform: string, opacity: number}>} */
const written = new WeakMap()
/** The `style` attribute each element was last rendered with. @type {WeakMap<Element, string>} */
const rendered = new WeakMap()

/**
 * The three.js scenes on the stage, by canvas. A scene is the layer's own code
 * (see model/scenes.js): scene3d/run.js runs it, with three.js, which is read
 * from a CDN once a document has such a layer. A canvas whose scene has drawn a
 * frame says so (`data-drawn`), and one whose scene stopped has the reason over
 * its layer: three.js that could not be read is such a reason.
 * @typedef {{layer: number, view?: SceneView, failed?: boolean, drawn?: boolean}} Scene3d
 */
const scenes = new Map()

/** What went wrong in a scene is written over its layer (see the styles). @param {HTMLCanvasElement} canvas @param {Scene3d} scene @param {unknown} error */
function fail(canvas, scene, error) {
	scene.failed = true
	const message = error instanceof Error ? error.message : String(error)
	if (canvas.parentElement) canvas.parentElement.dataset.error = message
	console.error(error)
}

/** @param {HTMLCanvasElement} canvas @param {number} layer @param {SceneCode} code */
function mountScene(canvas, layer, code) {
	const scene = {layer}
	scenes.set(canvas, scene)
	import('../scene3d/run.js')
		.then(({mountScene}) => mountScene(canvas, code))
		.then(view => {
			// The layer left the stage while three.js was loading.
			if (scenes.get(canvas) !== scene) return void view.dispose?.()
			scene.view = view
			player.emit(true)
		})
		.catch(error => fail(canvas, scene, error))
}

/**
 * Easing functions per track. The document is edited in place, so an entry is
 * only valid for the version of the document it was made for.
 * @type {WeakMap<object, {version: number, easings: Array<(k: number) => number>}>}
 */
const easingCache = new WeakMap()

/** The value of a property at any time, straight from the document. */
function sampleOf(layer, prop, time) {
	const track = layer.tracks[prop]
	const version = getDocVersion()
	let entry = easingCache.get(track)
	if (!entry || entry.version !== version || entry.easings.length !== track.length - 1) {
		entry = {version, easings: track.slice(0, -1).map(keyframe => easingFunction(keyframe.ease))}
		easingCache.set(track, entry)
	}
	return sampleTrack(track, entry.easings, time, layer.values[prop])
}

/** The height of the tab over the stage: the composition is fitted below it. */
const TAB = 32

/** @param {HTMLElement} stage @param {HTMLElement} comp */
function fit(stage, comp) {
	// A small stage (a phone) gives the space around the composition to the composition.
	const around = stage.clientWidth < 520 ? 16 : 40
	compScale = clamp(
		Math.min((stage.clientWidth - around) / COMP.width, (stage.clientHeight - around - TAB) / COMP.height),
		0.2,
		2,
	)
	if (comp) comp.style.transform = `scale(${compScale})`
}

/**
 * The fingers on the stage, by pointer. One drags a layer, as a mouse does; a
 * second one beside it scales and turns the selected layer: the two are pinched
 * together or apart, and turned about each other.
 * @type {Map<number, PointerEvent>}
 */
const fingers = new Map()
/** Whether two fingers took over: the drag of the first one moves nothing more. */
let pinching = false

const onFingerMove = event => {
	if (fingers.has(event.pointerId)) fingers.set(event.pointerId, event)
}
const onFingerUp = event => {
	fingers.delete(event.pointerId)
	if (fingers.size) return
	removeEventListener('pointermove', onFingerMove)
	removeEventListener('pointerup', onFingerUp)
	removeEventListener('pointercancel', onFingerUp)
}

/** How far apart the two fingers are, and the angle of the line between them, in degrees. */
function span() {
	const [a, b] = [...fingers.values()]
	const x = b.clientX - a.clientX
	const y = b.clientY - a.clientY
	return {length: Math.max(Math.hypot(x, y), 1), angle: (Math.atan2(y, x) * 180) / Math.PI}
}

/** A finger is down on the stage. @param {PointerEvent} event */
function touchStage(event) {
	if (event.pointerType !== 'touch') return
	if (!fingers.size) {
		pinching = false
		addEventListener('pointermove', onFingerMove)
		addEventListener('pointerup', onFingerUp)
		addEventListener('pointercancel', onFingerUp)
	}
	fingers.set(event.pointerId, event)
	if (fingers.size !== 2) return

	const index = ui.layer
	if (!player.doc.layers[index] || locked()) return
	pinching = true
	const from = span()
	const scale = player.valueOf(index, 'scale')
	const rotation = player.valueOf(index, 'rotation')
	// The angle is followed from frame to frame, so that a turn past half a circle goes on.
	let last = from.angle
	let turned = 0

	drag(event, () => {
		if (fingers.size < 2) return
		const now = span()
		turned += ((now.angle - last + 540) % 360) - 180
		last = now.angle
		setDoc(draft => {
			setValue(draft, index, 'scale', +clamp((scale * now.length) / from.length, 0.05, 50).toFixed(2))
			setValue(draft, index, 'rotation', Math.round(rotation + turned))
		})
		commit()
	})
}

/** Dragging a layer sets its position at the playhead. */
function grab(event, index) {
	// A second finger does not pick another layer: with the first it scales and turns (touchStage).
	if (event.pointerType === 'touch' && fingers.size) return
	select(index)
	const startX = event.clientX
	const startY = event.clientY
	const x = player.valueOf(index, 'x')
	const y = player.valueOf(index, 'y')
	// Selecting works while it plays; moving does not.
	if (locked()) return

	drag(event, moved => {
		if (pinching) return
		setDoc(draft => {
			setValue(draft, index, 'x', Math.round(x + (moved.clientX - startX) / compScale))
			setValue(draft, index, 'y', Math.round(y + (moved.clientY - startY) / compScale))
		})
		commit()
	})
}

function shapeStyle(layer, order) {
	const text = layer.shape === 'text'
	const scene = layer.shape === 'three'
	const anchor = layer.align === 'left' ? '0' : layer.align === 'right' ? '-100%' : '-50%'
	return (
		`left:0;top:0;z-index:${order};` +
		(text ? `color:${layer.color};font-size:${layer.height}px;` : '') +
		(text ? '' : `width:${layer.width}px;height:${layer.height}px;`) +
		(text ? '' : scene ? 'background:#000;' : `background:${layer.color};`) +
		(text || scene
			? ''
			: layer.shape === 'circle'
				? 'border-radius:50%;'
				: `border-radius:${layer.radius ?? RADIUS}px;`)
	)
}

const stageCss = `
.stage {
	position: absolute;
	inset: 0;
	overflow: hidden;
	/* Fingers here move, scale and turn layers: the page stays where it is. */
	touch-action: none;
}
.stage > .tabs {
	position: absolute;
	left: 0;
	right: 0;
	top: 0;
	z-index: 1;
}
#comp {
	contain: layout paint style;
	position: absolute;
	left: 50%;
	top: 50%;
	width: 640px;
	height: 360px;
	margin: -164px 0 0 -320px;
	background: #0e0f12;
	box-shadow: var(--shadow-3);
	overflow: hidden;
}
.shape-layer {
	position: absolute;
	left: 0;
	top: 0;
	cursor: move;
	will-change: transform, opacity;
	touch-action: none;
	user-select: none;
	white-space: nowrap;
	font-family: var(--default-font-family);
	font-weight: 700;
	line-height: 1;
	letter-spacing: 0;
	&.selected {
		outline: 1px dashed #fff;
		outline-offset: 3px;
	}
	&[data-error]::after {
		content: 'This scene stopped: ' attr(data-error);
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		padding: var(--space-5);
		background: rgb(0 0 0 / 0.8);
		color: var(--red-9);
		font: 12px / 1.5 var(--code-font-family);
		white-space: pre-wrap;
		text-align: center;
	}
}
.scene3d {
	display: block;
	width: 100%;
	height: 100%;
	pointer-events: none;
}
#path {
	position: absolute;
	inset: 0;
	pointer-events: none;
	overflow: visible;
	polyline {
		fill: none;
		stroke: #fff;
		stroke-opacity: 0.55;
		stroke-dasharray: 3 4;
	}
	rect {
		fill: var(--key);
	}
}
:host([data-playing]) .shape-layer {
	cursor: not-allowed;
}
`

export class TimelineStage extends Base {
	connectedCallback() {
		this.unsubscribeStore = subscribe(() => this.update())
		this.unframeTransform = player.onFrame(() => {
			const count = player.doc.layers.length
			for (let i = 0; i < count; i++) {
				const element = shapes[i]
				if (!element?.isConnected) continue
				let last = written.get(element)
				if (!last) written.set(element, (last = {transform: '', opacity: NaN}))

				// A 3D scene is not turned or scaled as a picture: those two move its camera.
				const layer = player.doc.layers[i]
				const flat = layer.shape !== 'three'
				const anchor = layer.align === 'left' ? '0' : layer.align === 'right' ? '-100%' : '-50%'
				const transform =
					`translate3d(${round(player.valueOf(i, 'x'))}px, ${round(player.valueOf(i, 'y'))}px, 0) translate(${anchor}, -50%)` +
					(flat
						? ` rotate(${round(player.valueOf(i, 'rotation'))}deg) scale(${round(player.valueOf(i, 'scale'))})`
						: '')
				if (transform !== last.transform) element.style.transform = last.transform = transform

				const opacity = round(clamp(player.valueOf(i, 'opacity'), 0, 1))
				if (opacity !== last.opacity) element.style.opacity = String((last.opacity = opacity))
			}
		})
		this.unframeScenes = player.onFrame(time => {
			for (const [canvas, scene] of scenes) {
				const layer = player.doc.layers[scene.layer]
				// A canvas that left the page takes its WebGL context with it.
				if (!canvas.isConnected || layer?.shape !== 'three') {
					if (!canvas.isConnected) {
						try {
							scene.view?.dispose?.()
						} catch (error) {
							console.error(error)
						}
						scenes.delete(canvas)
					}
					continue
				}
				if (scene.failed || !scene.view) continue
				const value = prop => round(player.valueOf(scene.layer, prop))
				try {
					scene.view.draw({
						time,
						duration: player.doc.duration,
						playing: player.playing,
						width: layer.width,
						height: layer.height,
						x: value('x'),
						y: value('y'),
						scale: value('scale'),
						rotation: value('rotation'),
						opacity: value('opacity'),
					})
					if (!scene.drawn) {
						scene.drawn = true
						canvas.dataset.drawn = ''
					}
				} catch (error) {
					fail(canvas, scene, error)
				}
			}
		})
		this.resizeObserver = new ResizeObserver(() => {
			const comp = /** @type {HTMLElement | null} */ (this.shadowRoot?.querySelector('#comp'))
			if (comp) fit(this, comp)
		})
		this.resizeObserver.observe(this)
		queueMicrotask(() => this.syncDom())
	}

	disconnectedCallback() {
		this.unsubscribeStore?.()
		this.unframeTransform?.()
		this.unframeScenes?.()
		this.resizeObserver?.disconnect()
	}

	update() {
		super.update()
		this.syncDom()
	}

	/** Collects layer elements and (re)mounts three.js scenes after each render. */
	syncDom() {
		const root = this.shadowRoot
		if (!root) return
		const elements = root.querySelectorAll('.shape-layer')
		shapes.length = doc.layers.length
		elements.forEach(element => {
			const el = /** @type {HTMLElement} */ (element)
			const index = Number(el.dataset.layer)
			shapes[index] = el
			// A new `style` attribute takes the transform and the opacity with it: the next frame writes them again.
			const style = shapeStyle(doc.layers[index], doc.layers.length - index)
			if (rendered.get(el) !== style) written.delete(el)
			rendered.set(el, style)
		})
		const comp = /** @type {HTMLElement | null} */ (root.querySelector('#comp'))
		if (comp) fit(this, comp)
		// A new canvas for every change of the scene's code: a WebGL context cannot be reused.
		elements.forEach(element => {
			const el = /** @type {HTMLElement} */ (element)
			const index = Number(el.dataset.layer)
			const layer = doc.layers[index]
			const code = layer?.shape === 'three' && layer.scene ? JSON.stringify(layer.scene) : ''
			let canvas = /** @type {HTMLCanvasElement | null} */ (element.querySelector('canvas.scene3d'))
			if (!code) {
				if (canvas) {
					scenes.delete(canvas)
					canvas.remove()
				}
				return
			}
			if (!canvas || canvas.dataset.code !== code) {
				if (canvas) scenes.delete(canvas)
				canvas = document.createElement('canvas')
				canvas.className = 'scene3d'
				canvas.dataset.code = code
				element.append(canvas)
				mountScene(canvas, index, JSON.parse(code))
			}
		})
	}

	template() {
		/** Motion path of the selected layer, with a dot per position keyframe. */
		/** @type {{points: string, dots: number[][]} | null} */
		let path = null
		if (ui.showPath) {
			const index = ui.layer
			const layer = doc.layers[index]
			if (layer && (layer.tracks.x.length >= 2 || layer.tracks.y.length >= 2)) {
				const times = [...layer.tracks.x, ...layer.tracks.y].map(keyframe => keyframe.t)
				const from = Math.min(...times)
				const to = Math.max(...times)
				const at = time => [sampleOf(layer, 'x', time), sampleOf(layer, 'y', time)]
				const points = []
				for (let i = 0; i <= 120; i++)
					points.push(
						at(from + ((to - from) * i) / 120)
							.map(round)
							.join(','),
					)
				path = {points: points.join(' '), dots: [...new Set(times)].map(at)}
			}
		}
		return html`
			<style>
				${controlsCss}
				:host {
					display: block;
					position: relative;
					overflow: hidden;
					grid-row: 2;
					grid-column: 2;
					min-height: 0;
					background: var(--color-panel-solid);
					border-radius: var(--radius-4);
					box-shadow: 0 0 0 1px var(--gray-a5);
				}
				${stageCss}
			</style>
			<div
				class="stage"
				.onpointerdown=${event => {
					// A press on the empty stage, outside every layer, selects nothing: unless it is the second finger of two.
					const second = event.pointerType === 'touch' && fingers.size > 0
					if (!second && !event.target.closest('.shape-layer')) select(-1)
					touchStage(event)
				}}
			>
				<header class="tabs">
					<span class="tab">Composition <small>${COMP.width} × ${COMP.height}</small></span>
				</header>
				<div id="comp">
					${doc.layers.map(
						(layer, index) => html`
							<div
								class=${'shape-layer' + (ui.layer === index ? ' selected' : '')}
								data-layer=${index}
								style=${shapeStyle(layer, doc.layers.length - index)}
								.onpointerdown=${event => grab(event, index)}
							>
								${layer.shape === 'text' ? layer.text : ''}
							</div>
						`,
					)}
					${
						path
							? svg`
						<svg id="path">
							<polyline points=${path.points} />
							${path.dots.map(dot => svg`<rect x=${dot[0] - 2.5} y=${dot[1] - 2.5} width="5" height="5" />`)}
						</svg>
					  `
							: ''
					}
				</div>
			</div>
		`
	}
}

customElements.define('timeline-stage', TimelineStage)
