import {BASIC_SHAPES} from '../model/types.js'
import {
	STEPS,
	addKeyframe,
	addLayer,
	clamp,
	doc,
	drag,
	editValue,
	foldLayer,
	locked,
	moveKeyframe,
	player,
	removeLayer,
	round,
	select,
	setZoom,
	subscribe,
	sync,
	toggleKeyframe,
	ui,
} from '../state.js'
import {Base} from '../lib/nimble/Base.js'
import {html} from '../lib/nimble/html.js'
import {controlsCss} from '../lib/controls.css.js'

/** @typedef {import('../model/types.js').Layer} Layer */
/** @typedef {import('../model/types.js').Prop} Prop */

/** Value fields and keyframe toggles of the visible property rows: they follow the playhead. */
const liveRows = new Set()

/** Panel metrics, measured when they change rather than on every frame. */
let panelWidth = 0
let labelWidth = 250
let lastX = NaN

/** @param {MouseEvent} event @param {HTMLElement} ruler */
function laneTime(event, ruler) {
	return clamp(snapOf((event.clientX - ruler.getBoundingClientRect().left) / ui.zoom), 0, player.doc.duration)
}

const snapOf = time => Math.round(time / 10) * 10

/** The zoom of the timeline, in pixels per millisecond: what the Zoom slider allows. */
const ZOOM = {min: 0.05, max: 1}

/**
 * A finger has no double-click everywhere (iOS has none): two taps on the same
 * spot of a lane, soon after one another, add a keyframe as a double-click does.
 */
let lastTap = {time: 0, x: 0, y: 0, lane: /** @type {EventTarget | null} */ (null)}
/** When a tap last added a keyframe: a browser that also sends a double-click for it is not heard twice. */
let tapAdded = 0

/** @param {PointerEvent} event @param {number} layer @param {Prop} prop */
function tapLane(event, layer, prop) {
	if (event.pointerType === 'mouse' || event.target !== event.currentTarget) return
	const lane = /** @type {HTMLElement} */ (event.currentTarget)
	const double =
		lastTap.lane === lane &&
		event.timeStamp - lastTap.time < 400 &&
		Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) < 24
	lastTap = {time: double ? 0 : event.timeStamp, x: event.clientX, y: event.clientY, lane}
	if (!double) return
	tapAdded = event.timeStamp
	addKeyframe(layer, prop, laneTime(event, lane))
}

/** @param {PointerEvent} event @param {number} layer @param {Prop} prop @param {number} index */
function grabKeyframe(event, layer, prop, index) {
	select(layer, prop, index)
	const startX = event.clientX
	const startTime = player.doc.layers[layer].tracks[prop][index].t
	if (locked()) return

	drag(event, moved => {
		const time = clamp(snapOf(startTime + (moved.clientX - startX) / ui.zoom), 0, player.doc.duration)
		// The keyframe may have changed places with its neighbour: the selection follows it.
		moveKeyframe(layer, prop, ui.key, time)
	})
}

/** @param {Layer} layer @param {number} index @param {Prop} prop */
function propRow(layer, index, prop) {
	const active = ui.layer === index && ui.prop === prop
	const track = layer.tracks[prop]
	return html`
		<div
			class=${'row prop' + (active ? ' selected' : '')}
			data-layer=${index}
			data-prop=${prop}
			.onclick=${event => {
				// A click on a row selects its layer and property.
				if (!event.target.closest('input, button, .keyframe')) select(index, prop)
			}}
		>
			<div class="label">
				<span>${prop}</span>
				<input
					type="number"
					inputmode="decimal"
					step=${STEPS[prop]}
					aria-label=${`${layer.name} ${prop}`}
					?disabled=${ui.playing}
					.onchange=${event => {
						const value = parseFloat(event.currentTarget.value)
						if (Number.isNaN(value)) sync()
						else editValue(index, prop, value)
					}}
				/>
				<button
					class=${'key-toggle' + (track.length > 0 ? ' has' : '')}
					data-toggle="${index}:${prop}"
					?disabled=${ui.playing}
					title="Add or remove a keyframe at the playhead"
					.onclick=${() => toggleKeyframe(index, prop)}
				>
					◆
				</button>
			</div>
			<div
				class="lane"
				title="Double-click to add a keyframe"
				.ondblclick=${event => {
					if (event.target !== event.currentTarget || event.timeStamp - tapAdded < 600) return
					addKeyframe(index, prop, laneTime(event, event.currentTarget))
				}}
				.onpointerup=${event => tapLane(event, index, prop)}
			>
				${track.map((keyframe, i) =>
					track[i + 1]
						? html`<i
								class=${'segment' + (active && ui.key === i ? ' selected' : '')}
								style=${`left:${keyframe.t * ui.zoom}px;width:${(track[i + 1].t - keyframe.t) * ui.zoom}px`}
							></i>`
						: '',
				)}
				${track.map(
					(keyframe, i) => html`
						<i
							class=${'keyframe' + (active && ui.key === i ? ' selected' : '')}
							data-key=${i}
							title=${keyframe.t + 'ms'}
							style=${`left:${keyframe.t * ui.zoom}px`}
							.onpointerdown=${event => grabKeyframe(event, index, prop, i)}
						></i>
					`,
				)}
			</div>
		</div>
	`
}

const timelineCss = `
.row {
	display: flex;
	height: var(--row);
	box-shadow: inset 0 -1px 0 0 var(--gray-a4);
	.label {
		position: sticky;
		left: 0;
		z-index: 3;
		flex: 0 0 var(--label);
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding: 0 var(--space-2);
		background: var(--color-panel-solid);
		box-shadow:
			inset -1px 0 0 0 var(--gray-a5),
			inset 0 -1px 0 0 var(--gray-a4);
	}
	.lane {
		position: relative;
		flex: 1;
		margin-left: var(--pad);
		background: repeating-linear-gradient(90deg, var(--gray-a3) 0 1px, transparent 1px var(--grid, 100px));
	}
}
.row.ruler {
	position: sticky;
	top: 0;
	z-index: 5;
	height: var(--space-6);
	background: var(--color-panel-solid);
	box-shadow: inset 0 -1px 0 0 var(--gray-a5);
	.label {
		z-index: 6;
		gap: var(--space-1);
		box-shadow:
			inset -1px 0 0 0 var(--gray-a5),
			inset 0 -1px 0 0 var(--gray-a5);
	}
	.lane {
		background: none;
		cursor: ew-resize;
		touch-action: none;
	}
}
.tick {
	position: absolute;
	top: 0;
	bottom: 0;
	padding: 9px 0 0 var(--space-1);
	border-left: 1px solid var(--gray-a5);
	color: var(--gray-a10);
	font-size: 11px;
	pointer-events: none;
}
.row.layer {
	.label {
		background: color-mix(in srgb, var(--gray-3) 60%, var(--color-panel-solid));
		font-weight: var(--font-weight-medium);
	}
	.lane {
		background: var(--gray-a2);
	}
	.name {
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	&.selected .label {
		background: color-mix(in srgb, var(--accent-4) 70%, var(--color-panel-solid));
		box-shadow:
			inset 2px 0 0 0 var(--accent-9),
			inset -1px 0 0 0 var(--gray-a5),
			inset 0 -1px 0 0 var(--gray-a4);
	}
}
.swatch {
	flex: none;
	width: 12px;
	height: 12px;
	border-radius: var(--radius-1);
	box-shadow: inset 0 0 0 1px var(--black-a3);
}
.icon {
	width: var(--space-4);
	height: var(--space-4);
	padding: 0;
	background: none;
	color: var(--gray-a10);
	&:hover {
		background: var(--gray-a3);
		color: var(--gray-12);
	}
}
.row.prop {
	.label {
		padding-left: 34px;
		span {
			flex: 1;
			color: var(--gray-a11);
		}
	}
	&.selected .label span {
		color: var(--gray-12);
	}
	input {
		width: 76px;
		height: 20px;
		padding: 0 var(--space-1);
		background: none;
		box-shadow: none;
		color: var(--accent-a11);
		font-size: var(--font-size-1);
		text-align: right;
		&:hover {
			box-shadow: inset 0 0 0 1px var(--gray-a7);
		}
		&:focus-visible {
			background: var(--color-surface);
			color: var(--gray-12);
		}
	}
}
.key-toggle {
	width: var(--space-4);
	height: var(--space-4);
	padding: 0;
	background: none;
	color: var(--gray-a6);
	font-size: 13px;
	&.has {
		color: var(--gray-a10);
	}
	&.on {
		color: var(--key);
	}
	&:hover {
		background: var(--gray-a3);
	}
}
.bar {
	position: absolute;
	left: 0;
	top: 6px;
	bottom: 6px;
	border-radius: var(--radius-1);
	opacity: 0.75;
	box-shadow: inset 0 0 0 1px var(--black-a3);
}
.segment {
	position: absolute;
	top: calc(50% - 2px);
	height: 4px;
	background: var(--gray-a6);
	pointer-events: none;
	&.selected {
		background: var(--amber-a8);
	}
}
.keyframe {
	position: absolute;
	top: calc(50% - 5px);
	width: 10px;
	height: 10px;
	margin-left: -5px;
	transform: rotate(45deg);
	border-radius: 1.5px;
	background: var(--gray-11);
	box-shadow: 0 0 0 1.5px var(--color-panel-solid);
	cursor: ew-resize;
	touch-action: none;
	&:hover {
		background: var(--gray-12);
	}
	&.selected {
		background: var(--key);
	}
}
.mark {
	position: absolute;
	top: calc(50% - 2.5px);
	width: 5px;
	height: 5px;
	margin-left: -2.5px;
	transform: rotate(45deg);
	background: var(--gray-12);
	opacity: 0.55;
	pointer-events: none;
}
#playhead {
	position: absolute;
	top: 0;
	bottom: 0;
	left: calc(var(--label) + var(--pad));
	width: 1px;
	z-index: 2;
	background: var(--head);
	box-shadow: 0 0 0 0.5px var(--head);
	will-change: transform;
	pointer-events: none;
}
#ruler-head {
	position: absolute;
	left: 0;
	bottom: 0;
	margin-left: -6px;
	border: 6px solid transparent;
	border-top: 9px solid var(--head);
	border-bottom: 0;
	will-change: transform;
	pointer-events: none;
}
button {
	gap: var(--space-1);
	height: var(--space-5);
	padding: 0 var(--space-2);
	border-radius: var(--radius-1);
	font-size: var(--font-size-1);
	line-height: var(--line-height-1);
	letter-spacing: var(--letter-spacing-1);
}
:host([data-playing]) .keyframe,
:host([data-playing]) .row.prop .lane {
	cursor: not-allowed;
}
/* A finger is wider than a keyframe: it is hit from further away. */
@media (pointer: coarse) {
	.keyframe::before {
		content: '';
		position: absolute;
		inset: -12px;
		border-radius: 50%;
	}
}
/*
 * A tablet and a phone (form.js): rows as high as a finger (--row), and what
 * is pressed in them as large. Two fingers zoom; two taps on a lane add a keyframe.
 */
:host([data-form]) .row.ruler {
	height: var(--space-7);
}
/* The names keep to their width, however long a name is. */
:host([data-form]) .row .label {
	min-width: 0;
	overflow: hidden;
}
:host([data-form]) .row.prop .label span {
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
}
:host([data-form]) .tick {
	padding-top: 13px;
}
:host([data-form]) .keyframe {
	top: calc(50% - 7px);
	width: 14px;
	height: 14px;
	margin-left: -7px;
	border-radius: 2px;
}
:host([data-form]) .mark {
	top: calc(50% - 3.5px);
	width: 7px;
	height: 7px;
	margin-left: -3.5px;
}
:host([data-form]) :is(.icon, .key-toggle) {
	width: var(--space-6);
	height: var(--space-6);
	font-size: 15px;
}
:host([data-form]) .row.ruler button {
	height: var(--space-6);
}
:host([data-form]) .row.prop input {
	height: var(--space-6);
	font-size: var(--font-size-2);
}
:host([data-form^='phone']) .row.prop .label {
	padding-left: var(--space-3);
	gap: var(--space-1);
}
:host([data-form^='phone']) .row.prop input {
	width: 64px;
}
:host([data-form^='phone']) .row.ruler .label {
	padding: 0 var(--space-1);
}
:host([data-form^='phone']) .row.ruler button {
	flex: 1 1 auto;
	min-width: 0;
	padding: 0 var(--space-1);
}
`

export class TimelineTimeline extends Base {
	connectedCallback() {
		this.unsubscribeStore = subscribe(() => this.update())
		this.unframe = player.onFrame(time => {
			const root = this.shadowRoot
			if (!root) return
			const playhead = /** @type {HTMLElement | null} */ (root.querySelector('#playhead'))
			const rulerHead = /** @type {HTMLElement | null} */ (root.querySelector('#ruler-head'))
			if (!playhead || !rulerHead) return
			const x = Math.round(time * ui.zoom)
			if (x !== lastX) {
				lastX = x
				playhead.style.transform = rulerHead.style.transform = `translate3d(${x}px, 0, 0)`
			}
			// Keep the playhead in view.
			const panel = /** @type {HTMLElement} */ (this)
			if (player.playing && (x < panel.scrollLeft || x > panel.scrollLeft + panelWidth - labelWidth - 20)) {
				panel.scrollLeft = x - 40
			}
		})
		this.unslow = player.onSlow(() => {
			for (const row of liveRows) {
				if (!row.input.isConnected) {
					liveRows.delete(row)
					continue
				}
				const layer = player.doc.layers[row.layer]
				if (!layer) continue

				if (row.input !== row.input.getRootNode().activeElement) {
					const text = String(+player.valueOf(row.layer, row.prop).toFixed(2))
					if (row.input.value !== text) row.input.value = text
				}
				const on = player.keyframeAt(layer.tracks[row.prop]) !== -1
				if (on !== row.on) row.toggle.classList.toggle('on', (row.on = on))
			}
		})
		this.resizeObserver = new ResizeObserver(() => {
			const root = this.shadowRoot
			if (!root || !(root.host instanceof HTMLElement)) return
			panelWidth = root.host.clientWidth
			labelWidth = /** @type {HTMLElement | null} */ (root.querySelector('.row .label'))?.offsetWidth ?? labelWidth
		})
		this.resizeObserver.observe(this)
		this.addEventListener('touchstart', this.onTouch, {passive: false})
		this.addEventListener('touchmove', this.onTouch, {passive: false})
		this.addEventListener('touchend', this.onTouchEnd)
		this.addEventListener('touchcancel', this.onTouchEnd)
		this.addEventListener('wheel', this.onWheel, {passive: false})
		queueMicrotask(() => this.syncRows())
	}

	/**
	 * Zooms to a scale, keeping the time under a point of the window where it is:
	 * the timeline grows and shrinks around the fingers, or the pointer.
	 * @param {number} zoom @param {number} clientX
	 */
	zoomAt(zoom, clientX) {
		const next = clamp(zoom, ZOOM.min, ZOOM.max)
		if (next === ui.zoom) return
		// Where the lanes begin, in the window: after the names, which do not scroll.
		const origin = this.getBoundingClientRect().left + labelWidth + this.lanePad()
		const panel = /** @type {HTMLElement} */ (this)
		const time = (clientX - origin + panel.scrollLeft) / ui.zoom
		setZoom(next)
		panel.scrollLeft = Math.max(0, time * next - (clientX - origin))
	}

	/** The space before 0s (--pad). */
	lanePad() {
		return parseFloat(getComputedStyle(this).getPropertyValue('--pad')) || 0
	}

	/** Two fingers on the timeline: how far apart they were, and the zoom then. @type {{span: number, zoom: number} | null} */
	pinch = null

	/** @param {TouchEvent} event */
	onTouch = event => {
		if (event.touches.length !== 2) {
			this.pinch = null
			return
		}
		const [a, b] = event.touches
		const span = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY)
		// Two fingers zoom the timeline, not the page.
		if (event.cancelable) event.preventDefault()
		if (!this.pinch) {
			this.pinch = {span: Math.max(span, 1), zoom: ui.zoom}
			return
		}
		this.zoomAt((this.pinch.zoom * span) / this.pinch.span, (a.clientX + b.clientX) / 2)
	}

	/** @param {TouchEvent} event */
	onTouchEnd = event => {
		if (event.touches.length < 2) this.pinch = null
	}

	/** A pinch on a trackpad arrives as a wheel with Ctrl held, as does Ctrl and the wheel itself. @param {WheelEvent} event */
	onWheel = event => {
		if (!event.ctrlKey && !event.metaKey) return
		event.preventDefault()
		this.zoomAt(ui.zoom * Math.exp(-event.deltaY / 200), event.clientX)
	}

	disconnectedCallback() {
		this.unsubscribeStore?.()
		this.unframe?.()
		this.unslow?.()
		this.resizeObserver?.disconnect()
		this.removeEventListener('touchstart', this.onTouch)
		this.removeEventListener('touchmove', this.onTouch)
		this.removeEventListener('touchend', this.onTouchEnd)
		this.removeEventListener('touchcancel', this.onTouchEnd)
		this.removeEventListener('wheel', this.onWheel)
	}

	update() {
		super.update()
		this.syncRows()
	}

	/** Collects the live value fields and key toggles after each render. */
	syncRows() {
		const root = this.shadowRoot
		if (!root) return
		liveRows.clear()
		for (const el of root.querySelectorAll('.row.prop')) {
			const row = /** @type {HTMLElement} */ (el)
			const layer = Number(row.dataset.layer)
			const prop = row.dataset.prop
			const input = /** @type {HTMLInputElement | null} */ (row.querySelector('input'))
			const toggle = row.querySelector('[data-toggle]')
			if (input && toggle) liveRows.add({input, toggle, layer, prop, on: false})
		}
	}

	template() {
		const step = [100, 200, 500, 1000, 2000, 5000, 10000, 30000, 60000].find(ms => ms * ui.zoom >= 60) ?? 60000
		const ticks = []
		for (let time = 0; time <= doc.duration; time += step) ticks.push(time)
		return html`
			<style>
				${controlsCss}
				:host {
					display: block;
					position: relative;
					grid-row: 4;
					grid-column: 1 / -1;
					min-height: 0;
					overflow: auto;
					overscroll-behavior: contain;
					/* One finger scrolls; two zoom the timeline (onTouch), and never the page. */
					touch-action: pan-x pan-y;
					font-size: var(--font-size-1);
					line-height: var(--line-height-1);
					letter-spacing: var(--letter-spacing-1);
					background: var(--color-panel-solid);
					border-radius: 0 0 var(--radius-4) var(--radius-4);
					clip-path: inset(0 -1px -1px -1px);
				}
				#rows {
					position: relative;
					min-width: 100%;
					min-height: 100%;
				}
				${timelineCss}
			</style>
			<div
				id="rows"
				style=${`width:calc(var(--label) + var(--pad) + ${doc.duration * ui.zoom + 60}px);--grid:${step * ui.zoom}px`}
			>
				<div class="row ruler">
					<div class="label">
						${BASIC_SHAPES.map(
							shape =>
								html`<button data-add=${shape} title=${`Add a ${shape} layer`} .onclick=${() => addLayer(shape)}>
									+ ${shape}
								</button>`,
						)}
					</div>
					<div
						class="lane"
						id="ruler"
						.onpointerdown=${event => {
							const ruler = event.currentTarget
							player.seek(laneTime(event, ruler))
							drag(event, moved => player.seek(laneTime(moved, ruler)))
						}}
					>
						${ticks.map(
							time => html`<div class="tick" style=${`left:${time * ui.zoom}px`}>${round(time / 1000)}s</div>`,
						)}
						<i id="ruler-head"></i>
					</div>
				</div>
				${doc.layers.map((layer, index) => layerRows(layer, index))}
				<div id="playhead"></div>
			</div>
		`
	}
}

/** @param {Layer} layer @param {number} index */
function layerRows(layer, index) {
	const marks = [
		...new Set(
			['x', 'y', 'scale', 'rotation', 'opacity'].flatMap(prop => layer.tracks[prop].map(keyframe => keyframe.t)),
		),
	]
	return html`
		<div
			class=${'row layer' + (ui.layer === index ? ' selected' : '')}
			data-layer=${index}
			.onclick=${event => {
				if (!event.target.closest('button')) select(index)
			}}
		>
			<div class="label">
				<button class="icon" data-fold title="Show or hide properties" .onclick=${() => foldLayer(index)}>
					${layer.closed ? '▸' : '▾'}
				</button>
				<i class="swatch" style=${`background:${layer.color}`}></i>
				<span class="name">${layer.name}</span>
				<button class="icon" data-remove title="Delete layer" .onclick=${() => removeLayer(index)}>✕</button>
			</div>
			<div class="lane">
				<div class="bar" style=${`width:${doc.duration * ui.zoom}px;background:${layer.color}`}></div>
				${marks.map(time => html`<i class="mark" style=${`left:${time * ui.zoom}px`}></i>`)}
			</div>
		</div>
		${!layer.closed ? /** @type {const} */ (['x', 'y', 'scale', 'rotation', 'opacity']).map(prop => propRow(layer, index, prop)) : ''}
	`
}

customElements.define('timeline-timeline', TimelineTimeline)
