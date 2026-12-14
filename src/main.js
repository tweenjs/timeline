import './components/MenuBar.js'
import './components/Toolbar.js'
import './components/Dialog.js'
import './components/CodePanel.js'
import './components/Inspector.js'
import './components/Stage.js'
import './components/TimelinePanel.js'
import './components/CurveEditor.js'
import './components/Tabs.js'
import './layout.js'
import './pwa.js'
import {embedView} from './embed.js'
import {getForm, getPanel, onForm} from './form.js'
import {onKeyDown, openSharedLink, start, subscribe, ui} from './state.js'

const root = /** @type {HTMLElement | null} */ (document.getElementById('root'))
if (!root) throw new Error('Missing #root')
root.innerHTML = `
<div id="app">
	<timeline-menu id="menu"></timeline-menu>
	<timeline-toolbar id="bar"></timeline-toolbar>
	<timeline-inspector id="inspector" class="panel"></timeline-inspector>
	<timeline-stage id="stage"></timeline-stage>
	<timeline-code id="code-panel" class="panel"></timeline-code>
	<timeline-transport id="transport"></timeline-transport>
	<timeline-timeline id="timeline" class="panel"></timeline-timeline>
	<timeline-tabs id="tabs"></timeline-tabs>
	<timeline-divider class="divider divider-left" side="left"></timeline-divider>
	<timeline-divider class="divider divider-right" side="right"></timeline-divider>
	<timeline-divider class="divider divider-bottom" side="bottom"></timeline-divider>
</div>
<timeline-dialog id="dialog-host"></timeline-dialog>
`

const app = /** @type {HTMLElement | null} */ (root.querySelector('#app'))
const stage = root.querySelector('#stage')
const timeline = root.querySelector('#timeline')
const inspector = root.querySelector('#inspector')
const code = root.querySelector('#code-panel')
const curveHosts = () => inspector?.shadowRoot?.querySelectorAll('timeline-curve') ?? []

/** Mirror state the global stylesheet needs onto light-DOM hosts. */
function mirror() {
	if (!(app instanceof HTMLElement)) return
	if (ui.playing) app.dataset.playing = ''
	else delete app.dataset.playing
	for (const host of [stage, timeline, inspector, code]) {
		if (!(host instanceof HTMLElement)) continue
		if (ui.playing) host.dataset.playing = ''
		else delete host.dataset.playing
	}
	for (const curve of curveHosts()) {
		if (!(curve instanceof Element)) continue
		if (ui.playing) curve.setAttribute('data-playing', '')
		else curve.removeAttribute('data-playing')
	}
	if (ui.showCode) delete app.dataset.codeHidden
	else app.dataset.codeHidden = ''
}
subscribe(mirror)

/** The form of the window (form.js), on every part of it: their own styles follow it. */
function mirrorForm() {
	if (!(app instanceof HTMLElement)) return
	const form = getForm()
	// A tablet has no Timeline tab: its timeline is always there.
	const panel = form === 'tablet' && getPanel() === 'timeline' ? 'properties' : getPanel()
	app.dataset.panel = panel
	for (const host of app.children) {
		if (form) host.setAttribute('data-form', form)
		else host.removeAttribute('data-form')
	}
	// The curve tool on its own (embed.js) is as narrow as a phone, and so is the stage of
	// live code and of a player: their transport takes that form.
	if (embedView === 'curve' || embedView === 'live' || embedView === 'player') {
		const transport = app.querySelector('#transport')
		transport?.setAttribute('data-form', 'phone')
		transport?.setAttribute('data-embed', embedView)
	}
}
onForm(mirrorForm)
mirrorForm()

addEventListener('keydown', onKeyDown)
addEventListener('hashchange', () => void openSharedLink())

mirror()
// The first render happens in a microtask (see Base): start once it is done.
setTimeout(start, 0)
