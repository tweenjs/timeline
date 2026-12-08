import {easingFunction, insertNode} from '../model/curveTools.js'
import {normalizeNodes} from '../model/easingCurve.js'
import {clamp, commit, drag, getDoc, locked, player, record, round, setCurve, setDoc, subscribe, ui} from '../state.js'
import {Base} from '../lib/nimble/Base.js'
import {html, svg} from '../lib/nimble/html.js'
import {controlsCss} from '../lib/controls.css.js'

/** The curve tool plots progress 0..1 on x and eased value -0.5..1.5 on y. */
const PLOT = {left: 20, width: 220, bottom: 160, unit: 100, viewWidth: 260, viewHeight: 220, min: -0.5, max: 1.5}

const plotX = x => PLOT.left + x * PLOT.width
const plotY = y => PLOT.bottom - y * PLOT.unit

/** @typedef {import('../model/easingCurve.js').CurveNode} CurveNode */
/** @typedef {import('../model/types.js').Keyframe} Keyframe */

/**
 * Edits the easing of the selected keyframe by hand. The keyframe is passed
 * as a property from the inspector; a new object re-renders the graph.
 */
export class TimelineCurve extends Base {
	/** @type {Keyframe | null} */
	_keyframe = null

	/** @param {Keyframe | null} value */
	set keyframe(value) {
		if (value !== this._keyframe) {
			this._keyframe = value
			this.update()
		}
	}
	get keyframe() {
		return this._keyframe
	}

	connectedCallback() {
		this.unsubscribeStore = subscribe(() => this.update())
		this.unframe = player.onFrame(time => this.placeDot(time))
		// The first graph is in the page a microtask later (see Base): its dot is placed then.
		queueMicrotask(() => this.placeDot(player.time))
	}

	/** A graph that was drawn again has a new dot: it goes where the playhead is. */
	update() {
		super.update()
		this.placeDot(player.time)
	}

	/** Moves the dot to the playhead, or hides it outside of the segment. @param {number} time */
	placeDot(time) {
		const dot = /** @type {SVGCircleElement | null} */ (this.shadowRoot?.querySelector('#curve-dot'))
		if (!dot?.isConnected || !ui.prop) return
		const track = player.doc.layers[ui.layer]?.tracks[ui.prop]
		const from = track?.[ui.key]
		const to = track?.[ui.key + 1]
		const inside = !!from && !!to && time >= from.t && time <= to.t
		dot.style.display = inside ? '' : 'none'
		if (!inside) return
		const x = (time - from.t) / (to.t - from.t)
		const y = clamp(player.easingOf(from)?.(x) ?? x, PLOT.min, PLOT.max)
		dot.setAttribute('transform', `translate(${round(plotX(x))} ${round(plotY(y))})`)
	}

	disconnectedCallback() {
		this.unsubscribeStore?.()
		this.unframe?.()
	}

	/** Pointer position in curve units. */
	locate(pointer) {
		const svgEl = /** @type {SVGSVGElement | null} */ (this.shadowRoot?.querySelector('#curve'))
		if (!svgEl) return {x: 0, y: 0}
		const box = svgEl.getBoundingClientRect()
		const scale = PLOT.viewWidth / box.width
		return {
			x: ((pointer.clientX - box.left) * scale - PLOT.left) / PLOT.width,
			y: clamp((PLOT.bottom - (pointer.clientY - box.top) * scale) / PLOT.unit, PLOT.min, PLOT.max),
		}
	}

	lastDown = {time: -Infinity, target: ''}

	onPointerDown = event => {
		const nodes = selectedNodes()
		if (!nodes || locked()) return

		const data = event.target.dataset
		const kind = data.kind ?? ''
		const index = Number(data.index)

		// Double clicks are detected here: the first click may already have changed the graph.
		const target = kind + (kind ? index : '')
		const double = event.timeStamp - this.lastDown.time < 350 && this.lastDown.target === target
		this.lastDown = {time: double ? -Infinity : event.timeStamp, target}

		if (double) {
			event.preventDefault()
			if (kind === 'node' && index > 0 && index < nodes.length - 1) {
				nodes.splice(index, 1)
				record(() => writeNodes(nodes))
			} else if (!kind) {
				insertNode(nodes, this.locate(event).x)
				record(() => writeNodes(nodes))
			}
			return
		}

		if (!kind) return
		const fixed = index === 0 || index === nodes.length - 1

		drag(event, moved => {
			const edited = selectedNodes()
			const node = edited?.[index]
			if (!edited || !node) return
			const point = this.locate(moved)

			if (kind === 'node') {
				if (fixed) return
				node.x = point.x
				node.y = point.y
			} else {
				const [ownX, ownY, otherX, otherY] = kind === 'in' ? ['ix', 'iy', 'ox', 'oy'] : ['ox', 'oy', 'ix', 'iy']
				const direction = kind === 'in' ? -1 : 1
				const dx = Math.max(0, (point.x - node.x) * direction) * direction
				const dy = point.y - node.y
				node[ownX] = dx
				node[ownY] = dy

				// Keep the point smooth: the opposite handle stays in line (Alt breaks it).
				const length = Math.hypot(dx, dy)
				const reach = Math.hypot(node[otherX], node[otherY])
				if (!moved.altKey && !fixed && length > 0 && reach > 0) {
					node[otherX] = (-dx / length) * reach
					node[otherY] = (-dy / length) * reach
				}
			}

			writeNodes(edited)
			commit()
		})
	}

	template() {
		const keyframe = this._keyframe
		const easing = keyframe ? easingFunction(keyframe.ease) : x => x
		const list = []
		for (let i = 0; i <= 160; i++) {
			const x = i / 160
			list.push(round(plotX(x)) + ',' + round(plotY(clamp(easing(x), PLOT.min - 0.1, PLOT.max + 0.1))))
		}
		const nodes = keyframe && keyframe.ease.type === 'curve' ? keyframe.ease.nodes : []
		return html`
			<style>
				${controlsCss} :host {
					display: block;
				}
				#curve {
					display: block;
					width: 100%;
					margin-top: var(--space-3);
					border-radius: var(--radius-3);
					background: var(--color-surface);
					box-shadow: inset 0 0 0 1px var(--gray-a6);
					touch-action: none;
					user-select: none;
					.unit {
						fill: var(--gray-a2);
						stroke: var(--gray-a6);
					}
					.grid {
						stroke: var(--gray-a6);
						stroke-dasharray: 2 3;
					}
					.shape {
						fill: none;
						stroke: var(--accent-9);
						stroke-width: 2;
					}
					.arm {
						stroke: var(--gray-9);
					}
					.handle {
						fill: var(--color-panel-solid);
						stroke: var(--gray-12);
						cursor: grab;
					}
					.node {
						fill: var(--key);
						stroke: var(--color-panel-solid);
						cursor: grab;
						&.fixed {
							fill: var(--gray-9);
							cursor: default;
						}
					}
					.dot {
						fill: var(--gray-12);
						pointer-events: none;
					}
					text {
						fill: var(--gray-a10);
						font-size: 9px;
						pointer-events: none;
					}
					/* What a finger presses: wider than the point or the handle drawn over it. Not there for a mouse. */
					.hit {
						fill: transparent;
						pointer-events: none;
					}
				}
				@media (pointer: coarse) {
					#curve .hit {
						pointer-events: auto;
					}
				}
				:host([data-playing]) #curve .node,
				:host([data-playing]) #curve .handle,
				:host([data-playing]) #curve .shape {
					cursor: not-allowed;
				}
			</style>
			${svg`
				<svg id="curve" viewBox="0 0 ${PLOT.viewWidth} ${PLOT.viewHeight}" .onpointerdown=${this.onPointerDown}>
					<rect class="unit" x=${PLOT.left} y=${plotY(1)} width=${PLOT.width} height=${PLOT.unit} />
					${[0.25, 0.5, 0.75].map(
						value => svg`<line class="grid" x1=${plotX(value)} y1=${plotY(1)} x2=${plotX(value)} y2=${plotY(0)} />`,
					)}
					<line class="grid" x1=${PLOT.left} y1=${plotY(0.5)} x2=${PLOT.left + PLOT.width} y2=${plotY(0.5)} />
					<text x=${PLOT.left} y=${plotY(0) + 12}>0</text>
					<text x=${PLOT.left + PLOT.width} y=${plotY(0) + 12} text-anchor="end">progress 1</text>
					<text x=${PLOT.left - 4} y=${plotY(1) + 3} text-anchor="end">1</text>
					<polyline class="shape" points=${list.join(' ')} />
					${nodes.map(
						(node, index) => svg`
						${
							index > 0
								? svg`<line
									class="arm"
									x1=${plotX(node.x)}
									y1=${plotY(node.y)}
									x2=${plotX(node.x + node.ix)}
									y2=${plotY(node.y + node.iy)}
							  />`
								: ''
						}
						${
							index > 0
								? svg`<circle
									class="handle"
									data-kind="in"
									data-index=${index}
									cx=${plotX(node.x + node.ix)}
									cy=${plotY(node.y + node.iy)}
									r="4"
							  />`
								: ''
						}
						${
							index < nodes.length - 1
								? svg`<line
									class="arm"
									x1=${plotX(node.x)}
								y1=${plotY(node.y)}
								x2=${plotX(node.x + node.ox)}
								y2=${plotY(node.y + node.oy)}
							  />`
								: ''
						}
						${
							index < nodes.length - 1
								? svg`<circle
									class="handle"
									data-kind="out"
									data-index=${index}
									cx=${plotX(node.x + node.ox)}
									cy=${plotY(node.y + node.oy)}
									r="4"
							  />`
								: ''
						}
					`,
					)}
					${nodes.map(
						(node, index) => svg`
						${index > 0 ? svg`<circle class="hit" data-kind="in" data-index=${index} cx=${plotX(node.x + node.ix)} cy=${plotY(node.y + node.iy)} r="11" />` : ''}
						${index < nodes.length - 1 ? svg`<circle class="hit" data-kind="out" data-index=${index} cx=${plotX(node.x + node.ox)} cy=${plotY(node.y + node.oy)} r="11" />` : ''}
					`,
					)}
					${nodes.map(
						(node, index) => svg`
						<circle
							class="hit"
							data-kind="node"
							data-index=${index}
							cx=${plotX(node.x)}
							cy=${plotY(node.y)}
							r="11"
						/>
					`,
					)}
					${nodes.map(
						(node, index) => svg`
						<rect
							class=${'node' + (index === 0 || index === nodes.length - 1 ? ' fixed' : '')}
							data-kind="node"
							data-index=${index}
							x=${plotX(node.x) - 4.5}
							y=${plotY(node.y) - 4.5}
							width="9"
							height="9"
						/>
					`,
					)}
					<circle class="dot" id="curve-dot" r="3.5" />
				</svg>
			`}
		`
	}
}

/** The nodes of the selected keyframe's curve, as a copy to edit. */
function selectedNodes() {
	const ease = ui.prop && getDoc().layers[ui.layer]?.tracks[ui.prop][ui.key]?.ease
	return ease && ease.type === 'curve' ? structuredClone(ease.nodes) : null
}

/** @param {CurveNode[]} nodes */
function writeNodes(nodes) {
	const {layer, prop, key} = ui
	if (!prop) return
	normalizeNodes(nodes)
	setDoc(draft => {
		setCurve(draft.layers[layer].tracks[prop][key], nodes)
	})
}

customElements.define('timeline-curve', TimelineCurve)
