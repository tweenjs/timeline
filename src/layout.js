/**
 * The sizes of the panels around the stage: the left one (Properties), the
 * right one (Code) and the bottom one (Timeline). Each is dragged by the
 * divider between it and the stage, and the sizes are remembered.
 *
 * The sizes are CSS variables on the page, which the global stylesheet builds
 * the grid from: dragging a divider writes one variable per frame.
 */
import {embedded} from './embed.js'
import {Base} from './lib/nimble/Base.js'
import {html} from './lib/nimble/html.js'

/** @typedef {'left' | 'right' | 'bottom'} Side */

export const LAYOUT_KEY = 'tweenjs-timeline-editor-layout'
const DEFAULTS = {left: 290, right: 430, bottom: 300}
const SMALLEST = {left: 200, right: 240, bottom: 120}
/** What must be left for the stage, across and down. */
const STAGE = {width: 260, height: 160}
/** The menu, the toolbar and the playback bar: about this much height is not a panel. */
const BARS = 136
/** The space around and between the three columns: two gaps and two paddings of 8px. */
const GAPS = 32

const sizes = {...DEFAULTS}

/** The largest a panel may be now, given the window and the panel across from it. */
function largest(side) {
	if (side === 'bottom') return Math.max(SMALLEST.bottom, innerHeight - BARS - STAGE.height)
	const other = side === 'left' ? sizes.right : sizes.left
	return Math.max(SMALLEST[side], innerWidth - other - STAGE.width - GAPS)
}

function show() {
	for (const side of Object.keys(sizes)) {
		document.documentElement.style.setProperty('--' + side, Math.min(sizes[side], largest(side)) + 'px')
	}
}

function save() {
	if (embedded) return
	try {
		localStorage.setItem(LAYOUT_KEY, JSON.stringify(sizes))
	} catch {
		// Private browsing: the sizes last for this visit.
	}
}

export function panelSize(side) {
	return sizes[side]
}

export function setPanelSize(side, size, remember = true) {
	sizes[side] = Math.round(Math.min(Math.max(size, SMALLEST[side]), largest(side)))
	show()
	if (remember) save()
}

try {
	const stored = JSON.parse((!embedded && localStorage.getItem(LAYOUT_KEY)) || '{}')
	for (const side of Object.keys(sizes)) {
		const size = stored[side]
		if (typeof size === 'number' && Number.isFinite(size)) sizes[side] = Math.max(SMALLEST[side], size)
	}
} catch {
	// Nothing stored, or not what this version stores: the defaults.
}
show()
// A smaller window squeezes the panels; the sizes that were chosen come back when it grows.
addEventListener('resize', show)

const LABELS = {
	left: 'Resize the Properties panel',
	right: 'Resize the Code panel',
	bottom: 'Resize the Timeline panel',
}

/**
 * The divider between a panel and the stage. Drag it, or use the arrow keys;
 * double-click for the usual size. The host carries grid placement (global
 * stylesheet); the handle visuals live in the shadow root.
 */
export class TimelineDivider extends Base {
	/** @type {'left' | 'right' | 'bottom'} */
	side = 'left'

	connectedCallback() {
		this.side = /** @type {'left' | 'right' | 'bottom'} */ (this.getAttribute('side'))
		const side = this.side
		this.setAttribute('role', 'separator')
		this.setAttribute('tabindex', '0')
		this.setAttribute('aria-orientation', side === 'bottom' ? 'horizontal' : 'vertical')
		this.setAttribute('aria-label', LABELS[side])
		this.setAttribute('aria-valuenow', String(sizes[side]))
		this.setAttribute('aria-valuemin', String(SMALLEST[side]))
		this.setAttribute('title', 'Drag to resize. Double-click for the usual size.')
		this.addEventListener('pointerdown', this.onPointerDown)
		this.addEventListener('keydown', this.onKeyDown)
		this.addEventListener('dblclick', this.onDblClick)
	}

	disconnectedCallback() {
		this.removeEventListener('pointerdown', this.onPointerDown)
		this.removeEventListener('keydown', this.onKeyDown)
		this.removeEventListener('dblclick', this.onDblClick)
	}

	template() {
		return html`
			<style>
				.handle {
					position: absolute;
					inset: 0;
					touch-action: none;
				}
				.handle::after {
					content: '';
					position: absolute;
					inset: 3px;
					border-radius: var(--radius-full);
					transition: background 0.1s;
				}
				.handle:hover::after,
				:host(.dragging) .handle::after,
				:host(:focus-visible) .handle::after {
					background: var(--accent-9);
				}
				@media (prefers-reduced-motion: reduce) {
					.handle::after {
						transition: none;
					}
				}
				:host(:focus-visible) {
					outline: 0;
				}
			</style>
			<div class="handle" tabindex="-1"></div>
		`
	}

	onPointerDown = event => {
		const side = this.side
		if (event.button !== 0) return
		event.preventDefault()
		const grow = (from, to) =>
			side === 'left'
				? to.clientX - from.clientX
				: side === 'right'
					? from.clientX - to.clientX
					: from.clientY - to.clientY
		const start = Math.min(sizes[side], largest(side))
		let latest = null
		let request = 0

		// Pointer events arrive faster than frames: one resize per frame, with the latest.
		const run = () => {
			request = 0
			if (!latest) return
			const pointer = latest
			latest = null
			setPanelSize(side, start + grow(event, pointer), false)
		}
		const onMove = moved => {
			latest = moved
			request ||= requestAnimationFrame(run)
		}
		const end = () => {
			removeEventListener('pointermove', onMove)
			removeEventListener('pointerup', end)
			removeEventListener('pointercancel', end)
			cancelAnimationFrame(request)
			run()
			this.classList.remove('dragging')
			document.documentElement.classList.remove('resizing-' + (side === 'bottom' ? 'rows' : 'columns'))
			this.setAttribute('aria-valuenow', String(sizes[side]))
			save()
		}
		this.classList.add('dragging')
		// The cursor keeps its shape wherever the pointer goes, and nothing is selected on the way.
		document.documentElement.classList.add('resizing-' + (side === 'bottom' ? 'rows' : 'columns'))
		addEventListener('pointermove', onMove)
		addEventListener('pointerup', end)
		addEventListener('pointercancel', end)
	}

	onKeyDown = event => {
		const side = this.side
		const larger = side === 'left' ? 'ArrowRight' : side === 'right' ? 'ArrowLeft' : 'ArrowUp'
		const smaller = side === 'left' ? 'ArrowLeft' : side === 'right' ? 'ArrowRight' : 'ArrowDown'
		if (event.key !== larger && event.key !== smaller) return
		event.preventDefault()
		event.stopPropagation()
		setPanelSize(side, sizes[side] + (event.key === larger ? 16 : -16))
		this.setAttribute('aria-valuenow', String(sizes[side]))
	}

	onDblClick = () => {
		const side = this.side
		setPanelSize(side, DEFAULTS[side])
		this.setAttribute('aria-valuenow', String(sizes[side]))
	}
}

customElements.define('timeline-divider', TimelineDivider)
