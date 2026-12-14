import {THEMES} from '../theme.js'
import {install, installState, onInstall} from '../pwa.js'
import {menus} from './MenuBar.js'
import {
	actions,
	doc,
	player,
	redo,
	setDuration,
	setLoop,
	setTheme,
	setZoom,
	subscribe,
	toggleCode,
	togglePath,
	ui,
	undo,
} from '../state.js'
import {Base} from '../lib/nimble/Base.js'
import {html} from '../lib/nimble/html.js'
import {controlsCss} from '../lib/controls.css.js'

const seconds = time => (time / 1000).toFixed(2) + 's'

/**
 * Drawn, not typed: the media symbols are missing from many fonts. Each glyph is
 * a static template: the path data is never bound, as the placeholder the
 * template engine puts in an attribute first is not valid path data.
 */
const ICONS = {
	prev: () =>
		html`<svg class="icon-glyph" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
			<path d="M2 2h2v8H2z M11 2v8L5 6z" fill="currentColor" />
		</svg>`,
	play: () =>
		html`<svg class="icon-glyph" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
			<path d="M3 1.5v9l8-4.5z" fill="currentColor" />
		</svg>`,
	pause: () =>
		html`<svg class="icon-glyph" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
			<path d="M2.5 2h2.5v8H2.5z M7 2h2.5v8H7z" fill="currentColor" />
		</svg>`,
	stop: () =>
		html`<svg class="icon-glyph" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
			<path d="M2.5 2.5h7v7h-7z" fill="currentColor" />
		</svg>`,
	next: () =>
		html`<svg class="icon-glyph" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
			<path d="M8 2h2v8H2z M1 2v8l6-4z" fill="currentColor" />
		</svg>`,
	restart: () =>
		html`<svg class="icon-glyph" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
			<path d="M6 1.5a4.5 4.5 0 1 0 4.5 4.5H9A3 3 0 1 1 6 3v1.8L9 2.4 6 0z" fill="currentColor" />
		</svg>`,
	undo: () =>
		html`<svg class="icon-glyph" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
			<path
				d="M6 3 2.5 6.5 6 10M3 6.5h6.5a3.5 3.5 0 0 1 0 7H7"
				fill="none"
				stroke="currentColor"
				stroke-width="1.6"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		</svg>`,
	redo: () =>
		html`<svg class="icon-glyph" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
			<path
				d="M10 3l3.5 3.5L10 10M13 6.5H6.5a3.5 3.5 0 0 0 0 7H9"
				fill="none"
				stroke="currentColor"
				stroke-width="1.6"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		</svg>`,
	menu: () =>
		html`<svg class="icon-glyph" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
			<path d="M2.5 4h11M2.5 8h11M2.5 12h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
		</svg>`,
}

const barCss = `
.side {
	flex: 1 1 0;
	display: flex;
	align-items: center;
	justify-content: flex-end;
	gap: var(--space-2);
	min-width: 0;
	&.start {
		justify-content: flex-start;
	}
}
.buttons {
	display: flex;
	gap: var(--space-1);
}
label {
	display: flex;
	align-items: center;
	gap: var(--space-2);
}
`

/** Playback controls, centred above the timeline. */
export class TimelineTransport extends Base {
	connectedCallback() {
		this.unsubscribeStore = subscribe(() => this.update())
		// The time readout follows the playhead without being state: see player.js.
		this.unslow = player.onSlow(() => {
			const element = this.shadowRoot?.querySelector('#time')
			if (!element) return
			const text = seconds(player.time) + ' / ' + seconds(player.doc.duration)
			if (element.textContent !== text) element.textContent = text
		})
	}

	disconnectedCallback() {
		this.unsubscribeStore?.()
		this.unslow?.()
	}

	template() {
		return html`
			<style>
				${controlsCss} :host {
					grid-row: 3;
					grid-column: 1 / -1;
					display: flex;
					align-items: center;
					gap: var(--space-2);
					white-space: nowrap;
					align-self: start;
					height: calc(var(--space-8) + var(--gap));
					padding: 0 var(--space-2) var(--gap);
					background: var(--color-panel-solid);
					border-radius: var(--radius-4) var(--radius-4) 0 0;
					z-index: 1;
					clip-path: inset(-1px -1px 0 -1px);
				}
				${barCss} .tab {
					margin-right: var(--space-2);
				}
				.tab::before {
					bottom: 0;
				}
				.buttons button {
					min-width: 86px;
				}
				label {
					font-size: var(--font-size-1);
				}
				#duration {
					width: 72px;
				}
				#time {
					contain: layout paint style;
					width: 128px;
					color: var(--accent-a11);
					font: var(--font-size-1) var(--code-font-family);
					font-variant-numeric: tabular-nums;
					text-align: right;
				}
				.spring {
					display: none;
				}
				/*
				 * A tablet and a phone (form.js): the symbols alone, as large as a finger,
				 * and one button that plays or pauses.
				 */
				:host([data-form]) :is(.tab, .text, #play[aria-pressed='true'], #pause:disabled) {
					display: none;
				}
				:host([data-form]) .buttons button {
					min-width: 0;
					width: var(--space-7);
					height: var(--space-7);
					border-radius: var(--radius-3);
				}
				:host([data-form]) .icon-glyph {
					width: 14px;
					height: 14px;
				}
				:host([data-form]) :is(#play, #pause) {
					background: var(--accent-9);
					color: var(--accent-contrast);
				}
				/* Two fingers zoom the timeline, as Ctrl and the wheel do: the slider gives its place up. */
				:host([data-form]) label:has(#zoom) {
					display: none;
				}
				:host([data-form]) #loop {
					height: var(--space-7);
					padding: 0 var(--space-3);
				}
				/* A phone: the time, the buttons, Loop. The duration is in the menu; two fingers zoom the timeline. */
				:host([data-form^='phone']) {
					padding-inline: var(--space-2);
				}
				:host([data-form^='phone']) :is(.side.start, label, #stop, #restart) {
					display: none;
				}
				:host([data-form^='phone']) .side {
					display: contents;
				}
				:host([data-form^='phone']) #time {
					order: 0;
					flex: 1 1 0;
					width: auto;
					min-width: 0;
					text-align: left;
				}
				:host([data-form^='phone']) .buttons {
					order: 1;
				}
				:host([data-form^='phone']) .spring {
					display: block;
					order: 2;
					flex: 1 1 0;
				}
				:host([data-form^='phone']) #loop {
					order: 3;
				}
				/* Under the curve tool on its own (embed.js): the time is shown whole. */
				:host([data-embed='curve']) #time {
					flex: none;
				}
			</style>
			<span class="side start">
				<span class="tab">Timeline</span>
				<label>
					Duration
					<input
						id="duration"
						?disabled=${ui.playing}
						type="number"
						min="100"
						step="100"
						.value=${doc.duration}
						.onchange=${event => {
							// A duration cannot end before the last keyframe: show what was applied.
							event.currentTarget.value = String(setDuration(+event.currentTarget.value))
						}}
					/>
					ms
				</label>
			</span>
			<div class="buttons">
				<button id="prev" title="Previous keyframe, or the start (Page Up)" .onclick=${() => actions.prev()}>
					${ICONS.prev()} <span class="text">Prev</span>
				</button>
				<button
					id="play"
					aria-pressed=${ui.playing ? 'true' : 'false'}
					title="Play (Space)"
					.onclick=${() => actions.play()}
				>
					${ICONS.play()} <span class="text">Play</span>
				</button>
				<button id="pause" ?disabled=${!ui.playing} title="Pause (Space)" .onclick=${() => actions.pause()}>
					${ICONS.pause()} <span class="text">Pause</span>
				</button>
				<button id="stop" title="Stop: pause at the start" .onclick=${() => actions.stop()}>
					${ICONS.stop()} <span class="text">Stop</span>
				</button>
				<button id="next" title="Next keyframe, or the end (Page Down)" .onclick=${() => actions.next()}>
					${ICONS.next()} <span class="text">Forward</span>
				</button>
				<button id="restart" title="Restart: play from the start" .onclick=${() => actions.restart()}>
					${ICONS.restart()} <span class="text">Restart</span>
				</button>
			</div>
			<span class="spring"></span>
			<span class="side">
				<button
					id="loop"
					aria-pressed=${ui.loop ? 'true' : 'false'}
					title="Loop playback"
					.onclick=${() => setLoop(!ui.loop)}
				>
					Loop
				</button>
				<span id="time">0.00s / 0.00s</span>
				<label>
					Zoom
					<input
						id="zoom"
						type="range"
						min="0.05"
						max="1"
						step="0.01"
						.value=${ui.zoom}
						.oninput=${event => setZoom(+event.currentTarget.value)}
					/>
				</label>
			</span>
		`
	}
}

customElements.define('timeline-transport', TimelineTransport)

/**
 * The menus as a list, for the sheet of a tablet and a phone: what the menu
 * bar holds, under the title of each menu.
 * @param {(action: string) => void} run
 */
function sheetMenus(run) {
	return menus.map(
		menu => html`
			<h4>${menu.title}</h4>
			${menu.items.map(listed => {
				// A submenu is one item here: the action that lists what it holds.
				const item = typeof listed === 'object' && 'submenu' in listed ? (listed.sheet ?? 'separator') : listed
				if (item === 'separator' || 'heading' in item) return ''
				if ('href' in item) {
					return html`<a href=${item.href} target="_blank" rel="noopener">${item.label}</a>`
				}
				return html`<button data-sheet-action=${item.action} .onclick=${() => run(item.action)}>${item.label}</button>`
			})}
		`,
	)
}

export class TimelineToolbar extends Base {
	connectedCallback() {
		this.unsubscribeStore = subscribe(() => this.update())
		this.uninstall = onInstall(() => this.update())
	}

	disconnectedCallback() {
		this.unsubscribeStore?.()
		this.uninstall?.()
	}

	/** @returns {HTMLDialogElement | null} */
	get sheet() {
		return this.shadowRoot?.querySelector('#sheet') ?? null
	}

	/** Closes the sheet, then acts: an action may open a dialog of its own. @param {() => unknown} act */
	choose(act) {
		this.sheet?.close()
		void act()
	}

	template() {
		const installing = installState()
		return html`
			<style>
				${controlsCss} :host {
					grid-row: 1;
					grid-column: 1 / -1;
					display: flex;
					align-items: center;
					gap: var(--space-2);
					white-space: nowrap;
				}
				${barCss} #more,
				.icon-glyph {
					display: none;
				}
				/* A tablet and a phone (form.js): the menu bar is a button, and the tabs show the code. */
				:host([data-form]) #more {
					display: inline-flex;
				}
				:host([data-form]) .icon-glyph {
					display: block;
				}
				:host([data-form]) #toggle-code {
					display: none;
				}
				:host([data-form]) .side.start {
					flex: 0 0 auto;
				}
				:host([data-form]) .buttons {
					margin-right: auto;
				}
				:host([data-form]) :is(button, select) {
					height: var(--space-6);
					border-radius: var(--radius-3);
				}
				:host([data-form]) :is(.side, .buttons) > button {
					height: 36px;
					padding-inline: var(--space-3);
				}
				:host([data-form]) #theme {
					height: 36px;
				}
				/* A phone has room for the symbols; the rest is in the sheet. */
				:host([data-form^='phone']) :is(#reset, #theme, .text) {
					display: none;
				}
				:host([data-form^='phone']) :is(#more, #undo, #redo) {
					width: 36px;
					padding: 0;
				}

				/* The sheet: the menus, from the bottom of the window. */
				#sheet {
					inset: auto 0 0;
					width: min(480px, 100vw);
					max-width: none;
					max-height: min(86dvh, 720px);
					margin: 0 auto;
					padding: var(--space-2) var(--space-3) max(var(--space-3), env(safe-area-inset-bottom));
					border: 0;
					border-radius: var(--radius-5) var(--radius-5) 0 0;
					background: var(--color-panel-solid);
					box-shadow: var(--shadow-5);
					color: var(--gray-12);
					overflow: auto;
					overscroll-behavior: contain;
					white-space: normal;
					translate: 0 100%;
					transition:
						translate 0.22s cubic-bezier(0.16, 1, 0.3, 1),
						display 0.22s allow-discrete,
						overlay 0.22s allow-discrete;
					&[open] {
						translate: 0 0;
						@starting-style {
							translate: 0 100%;
						}
					}
					&::backdrop {
						background: rgb(0 0 0 / 0.45);
					}
				}
				.grip {
					width: 36px;
					height: 4px;
					margin: 0 auto var(--space-2);
					border-radius: var(--radius-full);
					background: var(--gray-a6);
				}
				.grid {
					display: grid;
					grid-template-columns: repeat(2, minmax(0, 1fr));
					gap: var(--space-2);
				}
				#sheet h4 {
					grid-column: 1 / -1;
					margin: var(--space-2) 0 0;
					color: var(--gray-a10);
					font: inherit;
					font-size: var(--font-size-1);
				}
				#sheet :is(button, a, select, input) {
					height: 44px;
					border-radius: var(--radius-3);
				}
				#sheet :is(button, a) {
					display: flex;
					align-items: center;
					justify-content: flex-start;
					padding: 0 var(--space-3);
					background: var(--gray-a3);
					color: var(--gray-12);
					font-weight: var(--font-weight-regular);
					text-decoration: none;
				}
				#sheet :is(button, a):active {
					background: var(--gray-a5);
				}
				#sheet button.solid {
					justify-content: center;
					background: var(--accent-9);
					color: var(--accent-contrast);
					font-weight: var(--font-weight-medium);
				}
				#sheet .wide {
					grid-column: 1 / -1;
				}
				#sheet label {
					display: grid;
					gap: var(--space-1);
					font-size: var(--font-size-1);
				}
				#sheet :is(select, input) {
					width: 100%;
				}
				#sheet p {
					grid-column: 1 / -1;
					margin: 0;
					color: var(--gray-a11);
					font-size: var(--font-size-1);
					line-height: var(--line-height-1);
				}
				@media (prefers-reduced-motion: reduce) {
					#sheet {
						transition: none;
					}
				}
			</style>
			<span class="side start">
				<button
					id="more"
					aria-label="Menu"
					aria-haspopup="dialog"
					title="Menu"
					.onclick=${() => this.sheet?.showModal()}
				>
					${ICONS.menu()}
				</button>
			</span>
			<div class="buttons">
				<button id="undo" title="Undo (Ctrl+Z)" aria-label="Undo" ?disabled=${!ui.canUndo} .onclick=${undo}>
					${ICONS.undo()} <span class="text">Undo</span>
				</button>
				<button id="redo" title="Redo (Ctrl+Shift+Z)" aria-label="Redo" ?disabled=${!ui.canRedo} .onclick=${redo}>
					${ICONS.redo()} <span class="text">Redo</span>
				</button>
				<button id="reset" title="Replace the timeline with the demo" .onclick=${() => actions.demo()}>
					Reset demo
				</button>
			</div>
			<span class="side">
				<select
					id="theme"
					aria-label="Theme"
					title="System follows your device."
					.onchange=${event => setTheme(event.currentTarget.value)}
				>
					${THEMES.map(theme => html`<option value=${theme} .selected=${theme === ui.theme}>${theme[0].toUpperCase() + theme.slice(1)}</option>`)}
				</select>
				<button
					id="toggle-path"
					aria-pressed=${ui.showPath ? 'true' : 'false'}
					title="Show the path the selected layer travels: a dashed line, with a square at each keyframe"
					.onclick=${togglePath}
				>
					Path
				</button>
				<button
					id="toggle-code"
					aria-pressed=${ui.showCode ? 'true' : 'false'}
					title="Show or hide the code panel"
					.onclick=${toggleCode}
				>
					Code
				</button>
			</span>
			<dialog
				id="sheet"
				aria-label="Menu"
				.onclick=${event => {
					// A press outside the sheet, on its backdrop, closes it.
					if (event.target === event.currentTarget) event.currentTarget.close()
				}}
			>
				<div class="grip"></div>
				<div class="grid">
					${
						installing === 'prompt'
							? html`<button id="install" class="solid wide" .onclick=${() => this.choose(install)}>
									Install as an app
								</button>`
							: installing === 'ios'
								? html`<p id="install-hint">
										To install the editor as an app: tap <b>Share</b>, then <b>Add to Home Screen</b>.
									</p>`
								: ''
					}
					${sheetMenus(action => this.choose(actions[action]))}
					<h4>Timeline</h4>
					<label>
						Duration, ms
						<input
							id="sheet-duration"
							type="number"
							inputmode="numeric"
							min="100"
							step="100"
							?disabled=${ui.playing}
							.value=${doc.duration}
							.onchange=${event => {
								event.currentTarget.value = String(setDuration(+event.currentTarget.value))
							}}
						/>
					</label>
					<label>
						Theme
						<select id="sheet-theme" .onchange=${event => setTheme(event.currentTarget.value)}>
							${THEMES.map(theme => html`<option value=${theme} .selected=${theme === ui.theme}>${theme[0].toUpperCase() + theme.slice(1)}</option>`)}
						</select>
					</label>
					<button class="wide" data-sheet-action="demo" .onclick=${() => this.choose(actions.demo)}>Reset demo</button>
				</div>
			</dialog>
		`
	}
}

customElements.define('timeline-toolbar', TimelineToolbar)
