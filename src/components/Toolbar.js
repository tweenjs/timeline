import {THEMES} from '../theme.js'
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
					${ICONS.prev()} Prev
				</button>
				<button
					id="play"
					aria-pressed=${ui.playing ? 'true' : 'false'}
					title="Play (Space)"
					.onclick=${() => actions.play()}
				>
					${ICONS.play()} Play
				</button>
				<button id="pause" ?disabled=${!ui.playing} title="Pause (Space)" .onclick=${() => actions.pause()}>
					${ICONS.pause()} Pause
				</button>
				<button id="stop" title="Stop: pause at the start" .onclick=${() => actions.stop()}>
					${ICONS.stop()} Stop
				</button>
				<button id="next" title="Next keyframe, or the end (Page Down)" .onclick=${() => actions.next()}>
					${ICONS.next()} Forward
				</button>
				<button id="restart" title="Restart: play from the start" .onclick=${() => actions.restart()}>
					${ICONS.restart()} Restart
				</button>
			</div>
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

export class TimelineToolbar extends Base {
	connectedCallback() {
		this.unsubscribeStore = subscribe(() => this.update())
	}

	disconnectedCallback() {
		this.unsubscribeStore?.()
	}

	template() {
		return html`
			<style>
				${controlsCss}
				:host {
					grid-row: 1;
					grid-column: 1 / -1;
					display: flex;
					align-items: center;
					gap: var(--space-2);
					white-space: nowrap;
				}
				${barCss}
			</style>
			<span class="side"></span>
			<div class="buttons">
				<button id="undo" title="Undo (Ctrl+Z)" ?disabled=${!ui.canUndo} .onclick=${undo}>Undo</button>
				<button id="redo" title="Redo (Ctrl+Shift+Z)" ?disabled=${!ui.canRedo} .onclick=${redo}>Redo</button>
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
		`
	}
}

customElements.define('timeline-toolbar', TimelineToolbar)
