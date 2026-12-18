import {VERSION} from '@tweenjs/tween.js'
import {embedded, embedQuery} from './embed.js'
import {html} from './lib/nimble/html.js'
import {generateCode, normalizeDoc, parseCode, syntaxProblem} from './model/compiler.js'
import {PACK_NAME, readPack, slug, writePack} from './model/pack.js'
import {TEMPLATES, templateOf} from './model/templates.js'
import {decodeCode, decodeDoc, shareUrl} from './model/share.js'
import {demo} from './model/demo.js'
import {COMP, PROPS, createLayer, keyframeTimes, presetEase} from './model/types.js'
import {Player} from './player.js'
import {loadTemplate} from './templates.js'
import {saveTheme, storedTheme} from './theme.js'

/**
 * Editor state and every action on it. Plain objects, no framework.
 *
 * - `doc` is the document. Edits mutate it through `setDoc`/`change`/`record`,
 *   then `commit()` takes it as the new plain snapshot, recompiles, saves and
 *   redraws (by notifying subscribers: every custom element re-renders).
 * - `current` is the same object as `doc`.
 * - `player` owns the playhead. Nothing that changes on every frame is
 *   state (see player.js): frame listeners write to the DOM directly.
 *
 * @typedef {import('./model/types.js').Doc} Doc
 * @typedef {import('./model/types.js').Keyframe} Keyframe
 * @typedef {import('./model/types.js').Prop} Prop
 * @typedef {import('./model/types.js').Shape} Shape
 * @typedef {import('./model/easingCurve.js').CurveNode} CurveNode
 * @typedef {import('./model/compiler.js').Parsed} Parsed
 */

export const STORAGE_KEY = 'tweenjs-timeline-editor-v1'
export const SNAP = 10 // ms
/** @type {Record<string, number>} */
export const STEPS = {x: 1, y: 1, scale: 0.05, rotation: 1, opacity: 0.05}

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
export const snap = time => Math.round(time / SNAP) * SNAP
export const round = value => +value.toFixed(3)

/** Rerender subscribers: custom elements call `this.update()` from these. */
const listeners = new Set()
/** @param {() => void} listener */
export function subscribe(listener) {
	listeners.add(listener)
	return () => listeners.delete(listener)
}
function notify() {
	for (const listener of [...listeners]) listener()
}

/** @returns {Doc | null} */
function load() {
	// An embedded editor starts from the demo, not from the user's saved timeline.
	if (embedded) return null
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		return raw ? normalizeDoc(JSON.parse(raw)) : null
	} catch {
		return null
	}
}

/** Whether an embedded editor is given its timeline (embed.js): it does not show the demo while it waits for it. */
const given = embedded && (embedQuery.has('template') || embedQuery.has('code'))

/** The document as a plain object. Replaced, never mutated... except it is: see change(). */
let current = load() ?? (given ? {duration: 4000, layers: []} : demo())

export const doc = current
/** @param {(draft: Doc) => void} mutate */
export function setDoc(mutate) {
	mutate(doc)
	notify()
}
export const getDoc = () => current

/** @typedef {{kind: '' | 'warn' | 'error', text: string}} Status */

export const ui = {
	/**
	 * Selection. No layer (-1) to begin with, so the stage shows only the animation.
	 * `prop` and `key` are unset (null / -1) when only a layer is selected.
	 */
	layer: -1,
	/** @type {Prop | null} */
	prop: null,
	key: -1,
	/** Pixels per millisecond in the timeline panel. */
	zoom: 0.2,
	playing: false,
	loop: true,
	showCode: true,
	/** Whether the stage draws the path the selected layer travels. */
	showPath: true,
	/** 'system' follows the operating system. */
	theme: storedTheme(),
	canUndo: false,
	canRedo: false,
	/** @type {Status} */
	status: {kind: '', text: 'In sync'},
	toast: '',
	toastShown: false,
}
/** @param {(state: typeof ui) => void} mutate */
export function setUi(mutate) {
	mutate(ui)
	notify()
}

export const player = new Player()
player.onState(playing => {
	setUi(state => {
		state.playing = playing
	})
})

/** Applies pending state to the DOM, then lets the frame listeners draw on it. */
export function sync() {
	player.emit(true)
}

// ---------------------------------------------------------------------------
// Editing
// ---------------------------------------------------------------------------

/**
 * A state to go back to. A step that replaced the whole timeline (a template, a
 * shared link, Create) has `whole`: the code as it was written then, or null
 * when the panel did not hold the code of that timeline.
 * @typedef {{json: string, whole?: {code: string | null}}} Step
 */

/** @type {Step[]} */
const undoStack = []
/** @type {Step[]} */
const redoStack = []
let dragging = false
let unsaved = false

/** The timeline as it is now, to come back to after another one replaced it. @returns {Step} */
const wholeStep = () => ({
	json: JSON.stringify(current),
	whole: {code: codeInSync ? (codeElement?.value ?? null) : null},
})

/** @param {Step} [before] */
function remember(before = {json: JSON.stringify(current)}) {
	undoStack.push(before)
	if (undoStack.length > 200) undoStack.shift()
	redoStack.length = 0
}

function save() {
	unsaved = false
	if (embedded) return
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(current))
	} catch {
		// Storage can be unavailable (private mode). The editor still works.
	}
}

/** Bumped by every change of the document, which is edited in place: caches of what is derived from it check it. */
let docVersion = 0
export const getDocVersion = () => docVersion

/** Call after the store changed: recompiles, saves and redraws. */
export function commit({fromCode = false} = {}) {
	docVersion++
	const next = current

	const layer = next.layers[ui.layer]
	setUi(state => {
		if (!layer) {
			// Nothing selected (-1) stays that way; a selected layer that is gone moves to the last one.
			if (state.layer !== -1) state.layer = Math.max(0, next.layers.length - 1)
			state.prop = null
			state.key = -1
		} else if (state.prop && !layer.tracks[state.prop][state.key]) state.key = -1
		state.canUndo = undoStack.length > 0
		state.canRedo = redoStack.length > 0
	})

	player.setDoc(next)

	// Writing code and storage on every pointer move would cost frames: a drag
	// writes them once, when it ends.
	if (!fromCode) {
		if (dragging) codeStale = true
		else writeCode()
	}
	if (dragging) unsaved = true
	else save()
	notify()
}

/**
 * While the timeline plays nothing is moved or changed: look, scrub and pause,
 * then edit. Says so, and returns whether the edit is refused.
 */
export function locked() {
	if (!player.playing) return false
	toast('Pause to edit: nothing can be moved or changed while it plays.')
	return true
}

/** @param {(draft: Doc) => unknown} mutate */
export function change(mutate) {
	if (locked()) return
	remember()
	setDoc(draft => {
		mutate(draft)
	})
	commit()
}

/** @param {Keyframe} keyframe @param {CurveNode[]} nodes */
export function setCurve(keyframe, nodes) {
	docVersion++
	const ease = keyframe.ease
	if (ease.type !== 'curve') keyframe.ease = {type: 'curve', nodes}
	else if (ease.nodes.length !== nodes.length) ease.nodes = nodes
	// Same points, moved: write the numbers, so only what reads them redraws.
	else nodes.forEach((node, i) => Object.assign(ease.nodes[i], node))
}

/** @param {() => void} edit */
export function record(edit) {
	if (locked()) return
	remember()
	edit()
	commit()
}

/** @param {Doc} next */
function setDocument(next) {
	setDoc(draft => {
		draft.duration = next.duration
		draft.layers = next.layers
	})
}

/** No layer is selected: another timeline has other layers. */
function deselect() {
	setUi(state => {
		state.layer = -1
		state.prop = null
		state.key = -1
	})
}

/** @param {Step[]} from @param {Step[]} to */
function restore(from, to) {
	const step = from.pop()
	if (!step) return
	to.push(step.whole ? wholeStep() : {json: JSON.stringify(current)})
	if (step.whole) deselect()
	setDocument(JSON.parse(step.json))
	commit()
	if (!step.whole) return
	// Another timeline is back, as when one is opened: its own code, and it waits at 0s.
	if (step.whole.code !== null) writeCode(step.whole.code)
	rest()
}

export const undo = () => restore(undoStack, redoStack)
export const redo = () => restore(redoStack, undoStack)

/**
 * Replaces the timeline with one that came from outside the editor, as one undo
 * step. `code` is what the code panel shows for it, if it came as code.
 * @param {Doc} next @param {string} [code]
 */
export function replaceDoc(next, code) {
	remember(wholeStep())
	deselect()
	setDocument(next)
	commit()
	if (code !== undefined) writeCode(code)
	player.seek(0)
}

/** @param {number} layer @param {Prop | null} [prop] @param {number} [key] */
export function select(layer, prop = null, key = -1) {
	if (layer === ui.layer && prop === ui.prop && key === ui.key) return
	setUi(state => {
		state.layer = layer
		state.prop = prop
		state.key = key
	})
	sync()
}

/** @param {Keyframe[]} track @param {number} time @param {number} value */
function insertKeyframe(track, time, value) {
	track.push({t: time, v: value, ease: presetEase()})
	track.sort((a, b) => a.t - b.t)
	return track.findIndex(keyframe => keyframe.t === time)
}

/**
 * Sets a property at the playhead. An animated property gets (or updates) a
 * keyframe there; a static one just changes its value. Returns the keyframe's
 * index, or -1.
 */
export function setValue(draft, layerIndex, prop, value) {
	const layer = draft.layers[layerIndex]
	const track = layer.tracks[prop]
	if (!track.length) {
		layer.values[prop] = value
		return -1
	}
	const index = player.keyframeAt(track)
	if (index === -1) return insertKeyframe(track, Math.round(player.time), value)
	track[index].v = value
	return index
}

export function editValue(layerIndex, prop, value) {
	let key = -1
	change(draft => {
		key = setValue(draft, layerIndex, prop, value)
	})
	select(layerIndex, prop, key)
}

export function toggleKeyframe(layerIndex, prop) {
	const value = player.valueOf(layerIndex, prop)
	let key = -1
	change(draft => {
		const layer = draft.layers[layerIndex]
		const track = layer.tracks[prop]
		const index = player.keyframeAt(track)
		if (index === -1) key = insertKeyframe(track, Math.round(player.time), value)
		else {
			track.splice(index, 1)
			if (!track.length) layer.values[prop] = value
		}
	})
	select(layerIndex, prop, key)
}

export function addKeyframe(layerIndex, prop, time) {
	if (current.layers[layerIndex].tracks[prop].some(keyframe => keyframe.t === time)) return
	const value = player.sample(layerIndex, prop, time)
	let key = -1
	change(draft => {
		key = insertKeyframe(draft.layers[layerIndex].tracks[prop], time, value)
	})
	select(layerIndex, prop, key)
}

/** @returns {Keyframe | null} */
export function selectedKeyframe() {
	return (ui.prop && current.layers[ui.layer]?.tracks[ui.prop][ui.key]) || null
}

export function removeSelectedKeyframe() {
	const keyframe = selectedKeyframe()
	const {layer, prop, key} = ui
	if (!keyframe || !prop) return
	change(draft => {
		const track = draft.layers[layer].tracks[prop]
		track.splice(key, 1)
		if (!track.length) draft.layers[layer].values[prop] = keyframe.v
	})
	select(layer, prop, -1)
}

/** Moves a keyframe in time. Two keyframes of a property cannot share a time. Returns whether it moved. */
export function moveKeyframe(layerIndex, prop, from, time) {
	const track = current.layers[layerIndex].tracks[prop]
	if (track[from].t === time || track.some(other => other.t === time)) return false
	setDoc(draft => {
		const moved = draft.layers[layerIndex].tracks[prop]
		moved[from].t = time
		moved.sort((a, b) => a.t - b.t)
	})
	setUi(state => {
		state.key = [...track.map(keyframe => keyframe.t).filter((_, i) => i !== from), time]
			.sort((a, b) => a - b)
			.indexOf(time)
	})
	commit()
	return true
}

/** @param {Shape} [shape] */
export function addLayer(shape = 'rect') {
	change(draft => {
		const count = draft.layers.filter(layer => layer.shape === shape).length
		const name = shape[0].toUpperCase() + shape.slice(1) + ' ' + (count + 1)
		const layer = createLayer(draft.layers.length, {name, shape, values: {x: COMP.width / 2, y: COMP.height / 2}})
		if (shape === 'text') layer.height = 40
		draft.layers.unshift(layer)
	})
	setUi(state => {
		state.layer = 0
		state.prop = null
		state.key = -1
	})
	sync()
}

export function removeLayer(index) {
	change(draft => {
		draft.layers.splice(index, 1)
	})
}

export function foldLayer(index) {
	setDoc(draft => {
		draft.layers[index].closed = !draft.layers[index].closed
	})
	// Folding is editor state: it is saved, but it is neither code nor an undo step.
	commit({fromCode: true})
}

/** @typedef {'top' | 'bottom' | 'forward' | 'backward'} LayerMove */

/** Restacks the selected layer. The first layer is drawn on top. */
export function moveLayer(move) {
	const from = ui.layer
	const count = current.layers.length
	if (!current.layers[from]) return toast('Select a layer first.')

	const to = {top: 0, bottom: count - 1, forward: from - 1, backward: from + 1}[move]
	if (to < 0 || to >= count || to === from) {
		return toast(`${current.layers[from].name} is already at the ${to <= from ? 'top' : 'bottom'}.`)
	}
	setUi(state => {
		state.layer = to
	})
	change(draft => {
		const [layer] = draft.layers.splice(from, 1)
		draft.layers.splice(to, 0, layer)
	})
}

export function setDuration(value) {
	const duration = Math.max(100, Math.round(value) || 0, ...keyframeTimes(current))
	if (duration !== current.duration) {
		change(draft => {
			draft.duration = duration
		})
	}
	return duration
}

/** Stretches or squeezes the whole timeline in time. */
export function scaleTime(factor) {
	if (factor === 1) return
	const time = Math.round(player.time * factor)
	change(draft => {
		for (const layer of draft.layers) {
			for (const prop of PROPS) {
				let previous = -1
				for (const keyframe of layer.tracks[prop]) {
					// Squeezed keyframes may round to the same time: keep them apart.
					keyframe.t = Math.max(previous + 1, Math.round(keyframe.t * factor))
					previous = keyframe.t
				}
			}
		}
		draft.duration = Math.max(100, Math.round(draft.duration * factor), ...keyframeTimes(draft))
	})
	player.seek(time)
}

/**
 * Runs a pointer drag. Pointer events arrive faster than frames on many
 * devices: `move` runs once per frame, with the latest event. It may edit the
 * document freely (calling `commit()` to show it): the whole drag becomes one
 * undo step.
 */
export function drag(event, move) {
	event.preventDefault()
	if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
	const before = JSON.stringify(current)
	let latest = null
	let request = 0
	dragging = true

	const run = () => {
		request = 0
		if (!latest) return
		const pointer = latest
		latest = null
		move(pointer)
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
		dragging = false

		if (JSON.stringify(current) !== before) remember({json: before})
		if (codeStale) writeCode()
		if (unsaved) save()
		setUi(state => {
			state.canUndo = undoStack.length > 0
			state.canRedo = redoStack.length > 0
		})
		sync()
	}
	addEventListener('pointermove', onMove)
	addEventListener('pointerup', end)
	addEventListener('pointercancel', end)
}

// ---------------------------------------------------------------------------
// Transport and view
// ---------------------------------------------------------------------------

export function setLoop(loop) {
	player.loop = loop
	setUi(state => {
		state.loop = loop
	})
}

export function setZoom(zoom) {
	setUi(state => {
		state.zoom = zoom
	})
	sync()
}

/** @param {import('./theme.js').Theme} theme */
export function setTheme(theme) {
	saveTheme(theme)
	setUi(state => {
		state.theme = theme
	})
}

export function togglePath() {
	setUi(state => {
		state.showPath = !state.showPath
	})
}

export function toggleCode() {
	setUi(state => {
		state.showCode = !state.showCode
	})
	sync()
}

// ---------------------------------------------------------------------------
// Code panel: timeline <-> code
// ---------------------------------------------------------------------------

/** @type {HTMLTextAreaElement | undefined} */
let codeElement
let codeTimer = 0
let codeStale = false
/** Whether the code panel holds the code of the timeline: not while it is typed in, nor when it is broken. */
let codeInSync = false

/** @param {HTMLTextAreaElement} element */
export function registerCode(element) {
	codeElement = element
}

export const getCode = () => codeElement?.value ?? generateCode(current)

/** @param {Status['kind']} kind @param {string} text */
function setStatus(kind, text) {
	setUi(state => {
		state.status.kind = kind
		state.status.text = text
	})
}

/** Timeline -> code, after every edit made in the editor. @param {string} [code] The code it came as, if it did. */
export function writeCode(code = generateCode(current)) {
	clearTimeout(codeTimer)
	codeStale = false
	codeInSync = true
	if (codeElement) codeElement.value = code
	setStatus('', 'In sync')
	tellParent()
}

/** Folded layers are editor state, not part of the code. */
function keepFolds(next) {
	next.layers.forEach((layer, i) => {
		if (current.layers[i]?.closed) layer.closed = true
	})
}

/**
 * Code -> timeline, as the code is typed. Broken code leaves the timeline as it
 * was. Returns whether the code compiled.
 */
export function readCode() {
	clearTimeout(codeTimer)
	/** @type {Parsed} */
	let result
	try {
		result = parseCode(getCode())
	} catch (error) {
		codeInSync = false
		setStatus('error', error.message)
		return false
	}
	keepFolds(result.doc)

	// Compare what the code means, not how it is written.
	if (generateCode(result.doc) !== generateCode(current)) {
		remember()
		setDocument(result.doc)
		commit({fromCode: true})
	}
	codeInSync = true
	if (result.warnings.length) setStatus('warn', result.warnings.join(' '))
	else setStatus('', 'In sync')
	tellParent()
	return true
}

export function codeTyped() {
	clearTimeout(codeTimer)
	codeInSync = false
	setStatus('warn', 'Editing…')
	codeTimer = window.setTimeout(readCode, 350)
}

// ---------------------------------------------------------------------------
// Toast and dialog
// ---------------------------------------------------------------------------

let toastTimer = 0

/** Set while an embedded editor is being set up: what it does then is not news. */
let quiet = false

export function toast(message) {
	if (quiet) return
	clearTimeout(toastTimer)
	setUi(state => {
		state.toast = message
		state.toastShown = true
	})
	toastTimer = window.setTimeout(() => {
		setUi(state => {
			state.toastShown = false
		})
	}, 2600)
}

/**
 * A modal dialog. With `confirm` (a button label), the dialog gets a Cancel
 * button and `onConfirm` runs with the form's fields when it is accepted.
 * A button of the body with a `value` of its own closes the dialog too, and
 * `onReturn` runs with that value.
 * @typedef {{title: string, body: () => unknown, confirm?: string, onConfirm?: (fields: FormData) => void, onReturn?: (value: string) => void, wide?: boolean}} DialogSpec
 */

/** @type {DialogSpec | null} */
let dialogSpec = null
export const getDialog = () => dialogSpec
/** @type {HTMLDialogElement | undefined} */
let dialogElement

/** @param {HTMLDialogElement} element */
export function registerDialog(element) {
	dialogElement = element
	element.addEventListener('close', () => {
		const spec = dialogSpec
		const accepted = element.returnValue === 'ok'
		const form = element.querySelector('form')
		const fields = form ? new FormData(form) : new FormData()
		dialogSpec = null
		notify()
		if (accepted) spec?.onConfirm?.(fields)
		else if (element.returnValue && element.returnValue !== 'cancel') spec?.onReturn?.(element.returnValue)
	})
}

export const dialogOpen = () => !!dialogElement?.open

/** @param {DialogSpec} spec */
export function openDialog(spec) {
	dialogSpec = spec
	notify()
	if (!dialogElement) return
	dialogElement.returnValue = ''
	if (!dialogElement.open) dialogElement.showModal()
}

export function closeDialog() {
	dialogElement?.close()
}

/** @param {string} title @param {() => unknown} body */
const message = (title, body) => openDialog({title, body})

/** @param {string} name @param {BlobPart} data @param {string} [type] */
function download(name, data, type = 'text/javascript') {
	const link = document.createElement('a')
	link.href = URL.createObjectURL(new Blob([data], {type}))
	link.download = name
	link.click()
	setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

/** @param {string} text @returns {Promise<boolean>} */
async function copy(text) {
	try {
		await navigator.clipboard.writeText(text)
		return true
	} catch {
		return false
	}
}

const CODE_FILES = '.js,.mjs,.ts,text/javascript'
// Some browsers match only the last extension of a name, so `.gz` is listed too.
const PACK_FILES = '.tar.gz,.tgz,.gz,application/gzip'

/** @param {string} accept @returns {Promise<File | undefined>} */
function pickFile(accept) {
	return new Promise(resolve => {
		const input = document.createElement('input')
		input.type = 'file'
		input.accept = accept
		input.onchange = () => resolve(input.files?.[0])
		input.click()
	})
}

/**
 * The templates pack that was imported last, kept while the page is open:
 * File > Import templates shows it again. Its pictures are object URLs.
 * @type {{name: string, templates: Array<import('./model/pack.js').PackTemplate & {url: string}>} | null}
 */
let pack = null

/** The picture of a template that has none: one transparent pixel. */
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

/** Reads a templates pack and lists what it holds. Nothing in it is run until a template is chosen. */
async function importPack(file) {
	let read
	try {
		read = await readPack(new Uint8Array(await file.arrayBuffer()))
	} catch (error) {
		return message(
			'This templates pack cannot be read',
			() => html`
				<p><b>${file.name}</b>: ${error.message}</p>
				<p>
					A templates pack is a <code>.tar.gz</code> file that holds the templates and their pictures. To open the code
					of one timeline, use File › Open.
				</p>
			`,
		)
	}
	for (const template of pack?.templates ?? []) if (template.url) URL.revokeObjectURL(template.url)
	pack = {
		name: read.name,
		templates: read.templates.map(template => ({
			...template,
			url: template.image
				? URL.createObjectURL(new Blob([/** @type {BlobPart} */ (template.image.bytes)], {type: template.image.type}))
				: '',
		})),
	}
	showPack()
}

/** The templates of the pack, to choose one from. */
function showPack() {
	const shown = pack
	if (!shown) return
	openDialog({
		title: shown.name,
		wide: true,
		body: () => html`
			<p>
				Choose a template. It replaces your timeline (Undo brings it back). A template is code, and opening one
				<b>runs it in this page</b>: only use packs from someone you trust.
			</p>
			<div class="templates">
				${shown.templates.map(
					(template, index) => html`
						<button class="template" value=${'template:' + index} title=${'Open ' + template.name}>
							<img src=${template.url || BLANK} alt="" />
							<b>${template.name}</b>
							<span>${template.description}</span>
						</button>
					`,
				)}
			</div>
			<div class="dialog-tools">
				<button value="import">Import another pack…</button>
			</div>
		`,
		onReturn(value) {
			if (value === 'import') return void pickPack()
			const template = shown.templates[Number(value.split(':')[1])]
			if (template) openCode(template.code, `${template.name}: Space plays, Undo brings back your timeline.`)
		},
	})
}

async function pickPack() {
	const file = await pickFile(PACK_FILES)
	if (file) await importPack(file)
}

/**
 * Opens a premade template (model/templates.js). Its code is not in the
 * editor's script: it is read now, the first time the template is chosen.
 * @param {import('./model/templates.js').Template} template
 */
async function openTemplate(template) {
	let code
	try {
		code = await loadTemplate(template)
	} catch (error) {
		return message(
			'This template cannot be read',
			() => html`
				<p><b>${template.name}</b>: ${error.message}</p>
				<p>
					A premade template is a file beside the editor, read when it is chosen: the first time, that needs the
					network.
				</p>
			`,
		)
	}
	openCode(code, `${template.name}: Space plays, Undo brings back your timeline.`)
}

/** The premade templates, to choose one from: where there is no menu bar with its submenu. */
function showTemplates() {
	openDialog({
		title: 'Premade templates',
		wide: true,
		body: () => html`
			<p>
				Choose a template. It replaces your timeline (Undo brings it back).
				<a href="docs/index.html#/ref-templates" target="_blank" rel="noopener">See them play in the docs.</a>
			</p>
			<div class="templates">
				${TEMPLATES.map(
					template => html`
						<button class="template" value=${template.slug} title=${'Open ' + template.name}>
							<b>${template.name}</b>
							<span>${template.description}</span>
						</button>
					`,
				)}
			</div>
		`,
		onReturn(value) {
			const template = templateOf(value)
			if (template) void openTemplate(template)
		},
	})
}

/** @typedef {{part: string, ok: boolean | null, detail: string}} Check */

/**
 * A link that cannot be opened: what is wrong, and in which part. The link
 * itself (is it base64 of text?), the code (does it run?), the timeline (can
 * what it builds be shown?): the first part that fails is marked, the ones
 * after it were not reached.
 * @param {Check[]} checks @param {string} [code]
 */
function brokenLink(checks, code) {
	openDialog({
		title: 'This link is broken',
		wide: true,
		body: () => html`
			<p>The shared timeline could not be opened. This is how far it got:</p>
			<ul class="checks">
				${checks.map(
					check => html`
						<li data-ok=${String(check.ok)}>
							<b>${check.part}</b>
							<span>${check.detail}</span>
						</li>
					`,
				)}
			</ul>
			${code !== undefined ? html` <pre id="broken-code" class="scroll">${code}</pre> ` : ''}
		`,
	})
}

/**
 * Shows the timeline that code was read as, paused at 0s, and the code as it
 * was written. The timeline that is already there is not a new undo step.
 * @param {Parsed} parsed @param {string} code
 */
function showParsed(parsed, code) {
	if (generateCode(parsed.doc) === generateCode(current)) writeCode(code)
	else replaceDoc(parsed.doc, code)
	if (parsed.warnings.length) setStatus('warn', parsed.warnings.join(' '))
	rest()
}

/** Runs code that was accepted, and opens it: or says which part of the link is broken. */
function openCode(code, opened) {
	const link = {part: 'Link', ok: true, detail: `Holds ${code.length.toLocaleString('en')} characters of code.`}
	/** @type {Parsed} */
	let parsed
	try {
		parsed = parseCode(code)
	} catch (error) {
		const reason = error.message
		// An error of the editor's own is about what the code builds; any other is the code failing to run.
		const own = error.constructor === Error
		return brokenLink(
			[
				link,
				{part: 'Code', ok: own, detail: own ? 'Runs.' : reason},
				{part: 'Timeline', ok: own ? false : null, detail: own ? reason : 'Not reached.'},
			],
			code,
		)
	}
	showParsed(parsed, code)
	toast(opened)
}

/**
 * Opens the timeline of a shared link, if the page was opened with one: the
 * fragment is the code, in base64. The code would be run, so it is shown first
 * and opened only when that is accepted.
 */
export async function openSharedLink() {
	const fragment = location.hash.slice(1)
	if (!fragment) return
	history.replaceState(null, '', location.pathname + location.search)
	const old = fragment.match(/^t=(.+)$/)?.[1]
	let code
	try {
		// A link from before links held code: the document, as data.
		if (old) {
			replaceDoc(await decodeDoc(old))
			rest()
			return toast('Opened the shared timeline. Undo brings back yours.')
		}
		code = decodeCode(fragment)
	} catch (error) {
		return brokenLink([
			{
				part: 'Link',
				ok: false,
				detail: `${error.message} (${fragment.length.toLocaleString('en')} characters after the #.)`,
			},
			{part: 'Code', ok: null, detail: 'Not reached.'},
			{part: 'Timeline', ok: null, detail: 'Not reached.'},
		])
	}

	// Code that cannot even be read is refused before anyone is asked to run it.
	const problem = syntaxProblem(code)
	if (problem !== undefined) {
		return brokenLink(
			[
				{part: 'Link', ok: true, detail: `Holds ${code.length.toLocaleString('en')} characters of code.`},
				{part: 'Code', ok: false, detail: problem},
				{part: 'Timeline', ok: null, detail: 'Not reached.'},
			],
			code,
		)
	}

	openDialog({
		title: 'Open shared timeline',
		wide: true,
		confirm: 'Open',
		body: () => html`
			<p>
				This link holds the code below. Opening it <b>runs it in this page</b> and replaces your timeline (Undo brings
				it back). Only open code from someone you trust.
			</p>
			<pre id="shared-code" class="scroll">${code}</pre>
		`,
		onConfirm: () => openCode(code, 'Opened the shared timeline. Undo brings back yours.'),
	})
}

/** @param {Doc} checked @returns {string} */
function summary(checked) {
	const keyframes = keyframeTimes(checked).length
	return `${checked.layers.length} layers, ${keyframes} keyframes, ${checked.duration}ms.`
}

/** The times the transport steps between: the keyframes of the selected layer, or of all of them. */
function stops() {
	const layers = current.layers[ui.layer] ? [current.layers[ui.layer]] : current.layers
	return layers.flatMap(layer => Object.values(layer.tracks).flatMap(track => track.map(keyframe => keyframe.t)))
}

/** A timeline of the user's own, new or opened: it waits at 0s, however it was playing before. */
function rest() {
	userPlays = false
	player.pause()
	player.seek(0)
}

/** Whether the user chose to play, and has not paused since. */
let userPlays = false

/** @type {Record<string, () => unknown>} */
export const actions = {
	create() {
		replaceDoc({duration: 4000, layers: []})
		rest()
		toast('New empty timeline. Add a layer from Edit › New layer.')
	},

	async open() {
		const file = await pickFile(CODE_FILES + ',' + PACK_FILES)
		if (!file) return
		// A templates pack is not code: it is listed, and one of its templates is opened.
		if (PACK_NAME.test(file.name)) return importPack(file)
		if (!codeElement) return
		const code = await file.text()
		/** @type {Parsed} */
		let parsed
		try {
			parsed = parseCode(code)
		} catch {
			// Code that does not compile is in the panel all the same, to be mended there, with the reason.
			codeElement.value = code
			readCode()
			return actions.check()
		}
		showParsed(parsed, code)
		toast('Opened ' + file.name)
	},

	save: () => download('timeline.js', getCode()),

	/** Premade templates, as a list: the menu bar has them as a submenu (`premade:<name>`, below). */
	premade: showTemplates,

	/** Import templates: the pack that is loaded, or a file to load one from. */
	templates: () => (pack ? showPack() : pickPack()),

	/** Export template: the timeline as a pack of one template, the kind of file Import templates reads. */
	'template-export'() {
		openDialog({
			title: 'Export template',
			confirm: 'Export',
			body: () => html`
				<p>
					Saves this timeline as a templates pack: a <code>.tar.gz</code> file with its code, which File › Import
					templates reads.
				</p>
				<label>Name <input name="name" value="My template" maxlength="80" required /></label>
				<label>About <input name="description" maxlength="200" placeholder="A line about it (optional)" /></label>
			`,
			async onConfirm(fields) {
				const name = String(fields.get('name')).trim() || 'My template'
				const description = String(fields.get('description') ?? '').trim()
				const data = await writePack({name, templates: [{name, description, code: getCode(), image: null}]})
				download(slug(name) + '.tar.gz', /** @type {BlobPart} */ (data), 'application/gzip')
				toast(`Exported ${slug(name)}.tar.gz`)
			},
		})
	},

	async share() {
		// The code as it is written, if it compiles; else the code of the timeline that is shown.
		const url = shareUrl(codeElement && !codeStale && readCode() ? codeElement.value : generateCode(current))

		if (navigator.share) {
			try {
				return await navigator.share({title: 'tween.js timeline', url})
			} catch (error) {
				if (error.name === 'AbortError') return // the share sheet was dismissed
			}
		}

		// No share sheet (most desktop browsers): copy the link, or show it.
		if (await copy(url)) return toast('Link copied to the clipboard.')
		message(
			'Share',
			() => html`
				<p>Copy this link to share the timeline:</p>
				<label>
					<input readonly value=${url} />
				</label>
			`,
		)
		dialogElement?.querySelector('input')?.select()
	},

	scale() {
		openDialog({
			title: 'Scale',
			confirm: 'Scale',
			body: () => html`
				<p>Stretch or squeeze the whole timeline in time. Keyframes keep their values and easings.</p>
				<label>
					Scale <input name="percent" type="number" min="1" max="10000" step="any" value="100" required /> %
				</label>
				<p>The timeline is ${current.duration}ms long: 50% plays it twice as fast, 200% half as fast.</p>
			`,
			onConfirm: fields => scaleTime(clamp(Number(fields.get('percent')) || 100, 1, 10000) / 100),
		})
	},

	'layer-new': () => addLayer('rect'),
	'layer-top': () => moveLayer('top'),
	'layer-forward': () => moveLayer('forward'),
	'layer-backward': () => moveLayer('backward'),
	'layer-bottom': () => moveLayer('bottom'),

	/** To the keyframe before the playhead: of the selected layer, or of any layer. Else the start. */
	prev: () => player.seek(Math.max(0, ...stops().filter(time => time < player.time - 0.5))),
	/** To the keyframe after the playhead, else the end. */
	next: () => player.seek(Math.min(current.duration, ...stops().filter(time => time > player.time + 0.5))),
	play() {
		userPlays = true
		player.play()
	},
	pause() {
		userPlays = false
		player.pause()
	},
	stop() {
		userPlays = false
		player.pause()
		player.seek(0)
	},
	restart() {
		userPlays = true
		player.pause()
		player.seek(0)
		player.play()
	},

	/** Rewrites the code in the editor's own style. */
	format() {
		if (!readCode()) return actions.check()
		writeCode()
		toast('Code formatted.')
	},

	/** Compiles the code and reports what it found, without changing the timeline. */
	check() {
		try {
			const {doc: checked, warnings} = parseCode(getCode())
			message(
				'Check code',
				() => html`
					<p>${warnings.length ? 'The code compiles, with notes:' : 'No problems found.'} ${summary(checked)}</p>
					${warnings.map(warning => html` <pre class="warn">${warning}</pre> `)}
				`,
			)
		} catch (error) {
			message(
				'Check code',
				() => html`
					<p>The code does not compile. The timeline keeps its last working state until this is fixed.</p>
					<pre class="error">${error.message}</pre>
				`,
			)
		}
	},

	demo() {
		replaceDoc(demo())
		// It plays if the user was playing.
		player.pause()
		player.seek(0)
		if (userPlays) player.play()
	},

	about() {
		message(
			'About',
			() => html`
				<p>
					A small keyframe editor built on
					<a href="https://github.com/tweenjs/tween.js" target="_blank" rel="noopener">tween.js</a>
					${VERSION}: every timeline here is a <code>Timeline</code> of <code>Tween</code>s, and the code panel is that
					timeline as a module you can paste into your own project.
				</p>
				<p>
					Timelines are saved in this browser only. A shared link carries the code itself, in base64 after the #:
					nothing is uploaded.
				</p>
				<p>
					<a href="docs/index.html" target="_blank" rel="noopener">How to use the editor</a>
				</p>
			`,
		)
	},
}

for (const template of TEMPLATES) actions['premade:' + template.slug] = () => openTemplate(template)

// ---------------------------------------------------------------------------
// Keyboard
// ---------------------------------------------------------------------------

/** @param {KeyboardEvent} event */
export function onKeyDown(event) {
	if (dialogOpen()) return
	const inField = event.composedPath().some(el => el instanceof HTMLElement && el.matches?.('input, textarea, select'))
	if (inField) {
		// File shortcuts also work while typing code.
		const mod = event.ctrlKey || event.metaKey
		const shortcut = mod && {s: 'save', o: 'open'}[event.key.toLowerCase()]
		if (shortcut) {
			event.preventDefault()
			return actions[shortcut]()
		}
		return
	}
	const target = event.target
	// Space on a focused button would also press it (buttons may live in shadow roots).
	const onButton = event.composedPath().some(el => el instanceof HTMLButtonElement)
	if (onButton && target instanceof HTMLElement) target.blur()

	const mod = event.ctrlKey || event.metaKey
	const key = event.key.toLowerCase()
	const step = SNAP * (event.shiftKey ? 10 : 1)

	if (mod && key === 'z') event.shiftKey ? redo() : undo()
	else if (mod && key === 'y') redo()
	else if (mod && key === ']') moveLayer(event.shiftKey ? 'top' : 'forward')
	else if (mod && key === '[') moveLayer(event.shiftKey ? 'bottom' : 'backward')
	else if (mod) return
	else if (key === ' ') player.playing ? actions.pause() : actions.play()
	else if (key === 'delete' || key === 'backspace') removeSelectedKeyframe()
	else if (key === 'pageup') actions.prev()
	else if (key === 'pagedown') actions.next()
	else if (key === 'home') player.seek(0)
	else if (key === 'end') player.seek(current.duration)
	else if (key === 'arrowleft') player.seek(snap(player.time) - step)
	else if (key === 'arrowright') player.seek(snap(player.time) + step)
	else return

	event.preventDefault()
}

/**
 * The code an embedded editor is given by the page it is in (`code=parent`, see
 * embed.js): it asks for it, and takes the answer only from that page, and only
 * when that page is of the editor's own site. Any other page could otherwise
 * run code here, next to what the user has saved. A page opened as a file has
 * no origin to compare (its messages say "null"): an editor that is a file can
 * only be put in a page that is a file too, not in one of the web.
 * @returns {Promise<string | null>}
 */
function codeFromParent() {
	if (parent === window) return Promise.resolve(null)
	const origin = location.protocol === 'file:' ? 'null' : location.origin
	return new Promise(resolve => {
		/** @param {MessageEvent} event */
		const onMessage = event => {
			const data = event.data
			if (event.source !== parent || event.origin !== origin) return
			if (!data || data.type !== 'timeline-code' || typeof data.code !== 'string') return
			removeEventListener('message', onMessage)
			resolve(data.code)
		}
		addEventListener('message', onMessage)
		parent.postMessage({type: 'timeline-ready'}, '*')
	})
}

/** Set once an embedded editor has the timeline it was given: its code is news from then on. */
let telling = false

/**
 * An embedded editor that was given its timeline says what its code is now,
 * each time it is code that works, to the page it is in: the docs keep what the
 * reader made of an example (public/docs/widgets.js). This editor keeps
 * nothing itself. Only a page of the editor's own site is told.
 */
function tellParent() {
	if (!telling || !codeElement || codeStale) return
	parent.postMessage(
		{type: 'timeline-changed', code: codeElement.value},
		location.protocol === 'file:' ? '*' : location.origin,
	)
}

/** What the address of an embedded editor asks for: see embed.js. */
async function applyEmbed() {
	const query = embedQuery
	quiet = true

	// Its timeline first: the rest is about that timeline.
	const template = templateOf(query.get('template'))
	if (template) await openTemplate(template)
	else if (query.get('code') === 'parent') {
		const code = await codeFromParent()
		if (code !== null) openCode(code, '')
	}
	if (given) {
		// The example is where this editor starts: there is nothing before it to undo to.
		undoStack.length = 0
		setUi(state => {
			state.canUndo = false
		})
		// And what the page around it counts changes from.
		telling = parent !== window
		tellParent()
	}

	const layer = current.layers.findIndex(item => item.name === query.get('select'))
	if (layer !== -1) {
		const prop = /** @type {Prop | null} */ (query.get('prop'))
		select(layer, prop && PROPS.includes(prop) ? prop : null, prop ? Number(query.get('key') ?? 0) : -1)
	}
	const seek = query.get('seek')
	if (seek !== null) player.seek(Number(seek) || 0)
	if (query.has('play')) actions.play()
	for (const name of query.get('do')?.split(',') ?? []) actions[name]?.()
	quiet = false

	// The menus are drawn by now: open the one that is asked for.
	const title = query.get('menu')
	if (title) {
		requestAnimationFrame(() => {
			const menu = document.querySelector('timeline-menu')
			const open = [...(menu?.shadowRoot?.querySelectorAll('.menu-title') ?? [])].find(
				item => item.textContent === title,
			)
			;/** @type {HTMLElement | null} */ (open?.nextElementSibling)?.showPopover?.()
		})
	}
}

/** Shows the document that was loaded. Call once, after the first render. */
export function start() {
	player.loop = ui.loop
	commit()
	if (embedded) void applyEmbed()
	else void openLinkedTemplate()
	void openSharedLink()
}

/**
 * `?template=<name>` in the address of the editor opens that premade template,
 * as choosing it in File › Premade templates does: the docs link to them so.
 * The address is then the editor's again, so that a reload keeps what is there.
 */
async function openLinkedTemplate() {
	const query = new URLSearchParams(location.search)
	const template = templateOf(query.get('template'))
	if (!template) return
	query.delete('template')
	const rest = query.toString()
	try {
		history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash)
	} catch {
		// A page opened as a file may not rewrite its address: the template opens all the same.
	}
	await openTemplate(template)
}
