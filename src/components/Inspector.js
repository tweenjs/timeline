import {curvePresets, easingFunction, easingNames, fitCurveNodes} from '../model/curveTools.js'
import {embedView} from '../embed.js'
import {CUBE} from '../model/scenes.js'
import {RADIUS, SHAPES, presetEase} from '../model/types.js'
import {
	SNAP,
	STEPS,
	change,
	clamp,
	doc,
	editValue,
	getDoc,
	moveKeyframe,
	record,
	removeSelectedKeyframe,
	round,
	selectedKeyframe,
	setCurve,
	subscribe,
	sync,
	toggleKeyframe,
	ui,
} from '../state.js'
import {Base} from '../lib/nimble/Base.js'
import {html} from '../lib/nimble/html.js'
import {controlsCss} from '../lib/controls.css.js'
import './CurveEditor.js'

/** @type {Record<string, string[]>} */
const families = {}
for (const name of easingNames) (families[name.split('.')[0]] ??= []).push(name)

/** @param {(layer: import('../model/types.js').Layer) => void} edit */
function editLayer(edit) {
	const index = ui.layer
	change(draft => edit(draft.layers[index]))
}

const size = value => Math.max(1, +value || 1)

/** @param {{layer: import('../model/types.js').Layer}} props */
function layerFields(props) {
	const layer = props.layer
	return html`
		<section>
			<h3>Layer</h3>
			<div class="fields">
				<label>Name</label>
				<input
					class="wide"
					data-layer-field="name"
					.value=${layer.name}
					.onchange=${event => editLayer(l => (l.name = event.currentTarget.value))}
				/>
				<label>Shape</label>
				<select
					data-layer-field="shape"
					.onchange=${event =>
						editLayer(l => {
							l.shape = event.currentTarget.value
							// A three.js layer starts as a cube: its code is in the code panel.
							if (l.shape === 'three') l.scene ??= {imports: [...CUBE.imports], source: CUBE.source}
							else delete l.scene
						})}
				>
					${SHAPES.map(shape => html`<option value=${shape} .selected=${shape === layer.shape}>${shape}</option>`)}
				</select>
				<label>Color</label>
				<input
					type="color"
					data-layer-field="color"
					.value=${layer.color}
					.onchange=${event => editLayer(l => (l.color = event.currentTarget.value))}
				/>
				${
					layer.shape === 'text'
						? html`
								<label>Text</label>
								<input
									data-layer-field="text"
									.value=${layer.text}
									.onchange=${event => editLayer(l => (l.text = event.currentTarget.value))}
								/>
								<label>Size</label>
								<input
									type="number"
									min="1"
									data-layer-field="height"
									.value=${layer.height}
									.onchange=${event => editLayer(l => (l.height = size(event.currentTarget.value)))}
								/>
								<label>Align</label>
								<select
									data-layer-field="align"
									.value=${layer.align ?? 'center'}
									.onchange=${event =>
										editLayer(l => {
											const align = event.currentTarget.value
											if (align === 'left' || align === 'right') l.align = align
											else delete l.align
										})}
								>
									<option value="left">Left</option>
									<option value="center">Center</option>
									<option value="right">Right</option>
								</select>
							`
						: html`
								<label>Width</label>
								<input
									type="number"
									min="1"
									data-layer-field="width"
									.value=${layer.width}
									.onchange=${event => editLayer(l => (l.width = size(event.currentTarget.value)))}
								/>
								<label>Height</label>
								<input
									type="number"
									min="1"
									data-layer-field="height"
									.value=${layer.height}
									.onchange=${event => editLayer(l => (l.height = size(event.currentTarget.value)))}
								/>
								${
									layer.shape === 'rect'
										? html`
												<label>Radius</label>
												<input
													type="number"
													min="0"
													data-layer-field="radius"
													.value=${layer.radius ?? RADIUS}
													.onchange=${event =>
														editLayer(l => {
															const radius = Math.max(0, Number(event.currentTarget.value) || 0)
															if (radius === RADIUS) delete l.radius
															else l.radius = radius
														})}
												/>
											`
										: ''
								}
							`
				}
			</div>
			${
				layer.shape === 'three'
					? html`
							<p class="hint">
								A 3D scene, drawn with three.js by this layer's own code: the function given as <b>scene</b> in the code
								panel. Edit it there. The scene gets the layer's <b>rotation</b> and <b>scale</b> with every frame, to
								use as it likes, and the playhead.
							</p>
						`
					: ''
			}
		</section>
	`
}

/** @param {(keyframe: import('../model/types.js').Keyframe) => void} edit */
function editKeyframe(edit) {
	const {layer, prop, key} = ui
	if (prop) change(draft => edit(draft.layers[layer].tracks[prop][key]))
}

/** @param {HTMLInputElement} input */
function setTime(input) {
	const keyframe = selectedKeyframe()
	const {layer, prop, key} = ui
	if (!keyframe || !prop) return

	const time = clamp(Math.round(parseFloat(input.value)), 0, getDoc().duration)
	// Two keyframes of a property cannot share a time.
	const free = !Number.isNaN(time) && !getDoc().layers[layer].tracks[prop].some(other => other.t === time)
	if (free) record(() => moveKeyframe(layer, prop, key, time))
	// A time that is taken (or not a number) is refused: show the time it kept.
	else input.value = String(keyframe.t)
}

/** @param {string} value */
function setEasing(value) {
	const keyframe = selectedKeyframe()
	if (!keyframe) return
	if (value !== 'curve') return editKeyframe(edited => (edited.ease = presetEase(value)))
	// Switching to a custom curve keeps the shape: the current easing is traced.
	if (keyframe.ease.type === 'curve') return
	const nodes = fitCurveNodes(easingFunction(keyframe.ease))
	editKeyframe(edited => (edited.ease = {type: 'curve', nodes}))
}

function keyframeFields() {
	/** The selected keyframe, from the document snapshot: the curve is drawn from all of it. */
	const keyframe = (ui.prop && getDoc().layers[ui.layer]?.tracks[ui.prop][ui.key]) || undefined
	const isLast = !!ui.prop && ui.key === (getDoc().layers[ui.layer]?.tracks[ui.prop].length ?? 0) - 1
	const custom = keyframe?.ease.type === 'curve'
	const ease = keyframe?.ease
	const presetName = ease?.type === 'preset' ? ease.name : ''

	if (!keyframe) {
		return html`
			<section>
				<h3>Keyframe</h3>
				<p class="hint">
					Click ◆ next to a property to add a keyframe at the playhead, then select a keyframe to shape the motion that
					follows it with the curve tool.
				</p>
			</section>
		`
	}
	const selected = keyframe
	return html`
		<section>
			<h3>Keyframe · ${doc.layers[ui.layer]?.name} ${ui.prop}</h3>
			<div class="fields">
				<label>Time</label>
				<input
					type="number"
					min="0"
					step=${SNAP}
					inputmode="numeric"
					data-key-field="t"
					.value=${selected.t}
					.onchange=${event => setTime(event.currentTarget)}
				/>
				<label>Value</label>
				<input
					type="number"
					step=${ui.prop ? STEPS[ui.prop] : 1}
					inputmode="decimal"
					data-key-field="v"
					.value=${round(selected.v)}
					.onchange=${event => {
						const value = parseFloat(event.currentTarget.value)
						if (Number.isNaN(value)) sync()
						else editKeyframe(edited => (edited.v = value))
					}}
				/>
				<label>Easing</label>
				<select class="wide" id="easing" ?disabled=${isLast} .onchange=${event => setEasing(event.currentTarget.value)}>
					<option value="curve" .selected=${custom}>Custom curve</option>
					${Object.entries(families).map(
						([family, names]) => html`
							<optgroup label=${family}>
								${names.map(name => html`<option value=${name} .selected=${presetName === name}>${name}</option>`)}
							</optgroup>
						`,
					)}
				</select>
			</div>
			<div class="chips">
				<button id="remove-keyframe" title="Delete this keyframe" .onclick=${() => removeSelectedKeyframe()}>
					Delete keyframe
				</button>
			</div>
			${
				!isLast
					? html`
							<timeline-curve .keyframe=${selected}></timeline-curve>
							<div class="chips">
								${Object.keys(curvePresets).map(name => html`<button data-curve=${name} .onclick=${() => editKeyframe(edited => setCurve(edited, curvePresets[name]()))}>${name}</button>`)}
							</div>
							<p class="hint">
								${
									custom
										? 'Drag points and handles. Double-click the graph to add a point, double-click a point to remove it. Hold Alt to bend one handle only.'
										: html`Pick <b>Custom curve</b> (or a shape above) to draw this easing by hand.`
								}
							</p>
						`
					: html`
							<p class="hint">
								This is the last keyframe of the property. Easing shapes the motion towards the next keyframe, so add
								one after it.
							</p>
						`
			}
		</section>
	`
}

const inspectorCss = `
.tabs {
	position: sticky;
	top: 0;
	z-index: 2;
	background: var(--color-panel-solid);
}
section,
.hint,
fieldset > section {
	margin: var(--space-3);
}
section + section {
	padding-top: var(--space-3);
	border-top: 1px solid var(--gray-a5);
}
h3 {
	margin: 0 0 var(--space-2);
	font-size: var(--font-size-2);
	font-weight: var(--font-weight-bold);
}
input:not([type='color']),
select {
	height: var(--space-5);
	padding-inline: calc(var(--space-1) * 1.5);
	font-size: var(--font-size-1);
	letter-spacing: var(--letter-spacing-1);
}
select {
	padding-right: var(--space-4);
	background-position:
		right 10px center,
		right 6px center;
}
input[type='color'] {
	width: 100%;
	height: var(--space-5);
}
.fields {
	display: grid;
	grid-template-columns: 48px minmax(0, 1fr) 44px minmax(0, 1fr);
	gap: var(--space-2);
	align-items: center;
	font-size: var(--font-size-1);
	.wide {
		grid-column: 2 / -1;
	}
}
.hint {
	margin: var(--space-2) 0 0;
	color: var(--gray-a11);
	font-size: var(--font-size-1);
	line-height: var(--line-height-1);
	b {
		color: var(--gray-12);
		font-weight: var(--font-weight-medium);
	}
}
.chips {
	display: flex;
	flex-wrap: wrap;
	gap: var(--space-1);
	margin-top: var(--space-2);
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
/* A tablet and a phone (form.js): fields and buttons as high as a finger. */
:host([data-form]) :is(input:not([type='color']), select, button, input[type='color']) {
	height: 36px;
	font-size: var(--font-size-2);
}
:host([data-form]) button {
	padding: 0 var(--space-3);
	border-radius: var(--radius-2);
}
:host([data-form]) .fields {
	grid-template-columns: 56px minmax(0, 1fr) 52px minmax(0, 1fr);
}
/* The tabs name the panel on a phone: its own heading is not repeated. */
:host([data-form^='phone']) > .tabs {
	display: none;
}
`

/** The curve tool on its own in another page (embed.js): the keyframe fields without the layer's. */
const curveOnly = embedView === 'curve'

export class TimelineInspector extends Base {
	connectedCallback() {
		this.unsubscribeStore = subscribe(() => this.update())
	}

	disconnectedCallback() {
		this.unsubscribeStore?.()
	}

	template() {
		const layer = doc.layers[ui.layer]
		return html`
			<style>
				${controlsCss}
				:host {
					display: flex;
					flex-direction: column;
					grid-row: 2;
					grid-column: 1;
					min-height: 0;
					overflow: auto;
					background: var(--color-panel-solid);
					border-radius: var(--radius-4);
					box-shadow: 0 0 0 1px var(--gray-a5);
				}
				${inspectorCss}
			</style>
			${curveOnly ? '' : html`<header class="tabs"><span class="tab">Properties</span></header>`}
			${
				layer
					? html`
							<fieldset class="lock" ?disabled=${ui.playing}>
								${curveOnly ? '' : layerFields({layer})} ${keyframeFields()}
							</fieldset>
						`
					: html`<p class="hint">
							${doc.layers.length ? 'Nothing is selected. Click a layer to select it.' : 'Add a layer to start animating.'}
						</p>`
			}
		`
	}
}

customElements.define('timeline-inspector', TimelineInspector)
