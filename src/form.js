/**
 * The form of the window: the desktop one (no name), a tablet or a phone.
 *
 *   tablet       the stage beside one panel (Properties or Code), the timeline below
 *   phone        the stage, the playback bar, one panel, and the tabs that pick it
 *   phone-wide   a phone on its side: the stage on the left, one panel on the right
 *
 * The form is the `data-form` attribute of the page, which the global
 * stylesheet lays the window out by; main.js copies it to every panel, whose
 * own styles follow it (`:host([data-form])`). The menu bar is hidden in all
 * three: its actions are in the sheet the toolbar's menu button opens.
 *
 * The editor inside another page (embed.js) keeps the desktop form: there it
 * shows the part that was asked for, at the size of its frame.
 */
import {embedded} from './embed.js'

/** @typedef {'' | 'tablet' | 'phone' | 'phone-wide'} Form */
/** @typedef {'timeline' | 'properties' | 'code'} Panel */

const touch = matchMedia('(hover: none) and (pointer: coarse)')

/** @returns {Form} */
function measure() {
	if (embedded) return ''
	const width = innerWidth
	const height = innerHeight
	if (width <= 1024 && height <= 500 && width > height) return 'phone-wide'
	if (width <= 700) return 'phone'
	// A large tablet is still a tablet: fingers need the larger controls.
	if (width <= 1024 || touch.matches) return 'tablet'
	return ''
}

// iOS zooms the page when a field with small text is typed in, and the window is laid out to fit:
// the page is kept at its size there. (Elsewhere this would take away the zoom of the page itself.)
if (
	/iPad|iPhone|iPod/.test(navigator.userAgent) ||
	(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
) {
	const viewport = document.querySelector('meta[name="viewport"]')
	viewport?.setAttribute('content', viewport.getAttribute('content') + ', maximum-scale=1')
}

/** @type {Form} */
let form = measure()
/** The panel a phone shows; a tablet shows the timeline always, and Properties or Code beside the stage. @type {Panel} */
let panel = 'timeline'
const listeners = new Set()

const show = () => {
	if (form) document.documentElement.dataset.form = form
	else delete document.documentElement.dataset.form
}
show()

function check() {
	const next = measure()
	if (next === form) return
	form = next
	show()
	for (const listener of listeners) listener()
}
addEventListener('resize', check)
touch.addEventListener('change', check)

export const getForm = () => form
export const getPanel = () => panel

/** @param {Panel} next */
export function setPanel(next) {
	if (next === panel) return
	panel = next
	for (const listener of listeners) listener()
}

/** Calls back when the form or the panel changes. @param {() => void} listener */
export function onForm(listener) {
	listeners.add(listener)
	return () => listeners.delete(listener)
}
