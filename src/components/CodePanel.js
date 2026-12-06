import {attachHighlight} from '../highlight/mirror.js'
import {codeTyped, getCode, registerCode, subscribe, ui} from '../state.js'
import {Base} from '../lib/nimble/Base.js'
import {html} from '../lib/nimble/html.js'
import {controlsCss} from '../lib/controls.css.js'

/** The timeline as code. The text lives in the textarea, not in state: the editor writes it after an edit, and reads it back as it is typed. */
export class TimelineCode extends Base {
	copyLabel = 'Copy'
	copyTimer = 0
	/** @type {() => void} */
	detachHighlight = () => {}
	stopped = false

	connectedCallback() {
		this.unsubscribeStore = subscribe(() => this.update())
		// The textarea exists once the first template has rendered (see Base).
		queueMicrotask(() => {
			if (this.stopped || !this.shadowRoot) return
			const area = /** @type {HTMLTextAreaElement | null} */ (this.shadowRoot.querySelector('#code'))
			if (!area) return
			registerCode(area)
			this.detachHighlight = attachHighlight(area)
			this.syncTabHandler(area)
		})
	}

	disconnectedCallback() {
		this.stopped = true
		this.unsubscribeStore?.()
		window.clearTimeout(this.copyTimer)
		this.detachHighlight()
	}

	/** Tab indents in the code instead of leaving it. */
	syncTabHandler(area) {
		area.addEventListener('keydown', event => {
			if (event.key !== 'Tab') return
			event.preventDefault()
			area.setRangeText('\t', area.selectionStart, area.selectionEnd, 'end')
			codeTyped()
		})
	}

	copy = async () => {
		try {
			await navigator.clipboard.writeText(getCode())
			this.copyLabel = 'Copied'
		} catch {
			const area = /** @type {HTMLTextAreaElement | null} */ (this.shadowRoot?.querySelector('#code'))
			area?.select()
			this.copyLabel = 'Press Ctrl+C'
		}
		this.update()
		window.clearTimeout(this.copyTimer)
		this.copyTimer = window.setTimeout(() => {
			this.copyLabel = 'Copy'
			this.update()
		}, 1500)
	}

	template() {
		return html`
			<style>
				${controlsCss} :host {
					display: flex;
					flex-direction: column;
					grid-row: 2;
					grid-column: 3;
					min-height: 0;
					overflow: hidden;
					background: var(--color-panel-solid);
					border-radius: var(--radius-4);
					box-shadow: 0 0 0 1px var(--gray-a5);
					will-change: transform;
				}
				.tabs {
					flex: none;
				}
				#code-head {
					display: flex;
					align-items: center;
					height: var(--space-6);
					padding: 0 var(--space-2);
					box-shadow: inset 0 -1px 0 0 var(--gray-a5);
					font-size: var(--font-size-1);
					line-height: var(--line-height-1);
					white-space: nowrap;
					user-select: none;
					flex: none;
					gap: var(--space-2);
				}
				#code-head strong {
					position: relative;
					align-self: stretch;
					display: flex;
					align-items: center;
					gap: var(--space-2);
					padding: 0 var(--space-2);
					color: var(--gray-12);
					font-weight: var(--font-weight-medium);
					letter-spacing: var(--tab-active-letter-spacing);
					&::before {
						content: '';
						position: absolute;
						left: 0;
						right: 0;
						bottom: 0;
						height: 2px;
						background: var(--accent-9);
					}
					small {
						color: var(--gray-a10);
						font-size: inherit;
						font-weight: var(--font-weight-regular);
					}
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
				#code-status {
					--tone: var(--green-a11);
					--tint: var(--green-a3);
					min-width: 0;
					margin-right: auto;
					padding: 2px 6px;
					border-radius: var(--radius-1);
					background: var(--tint);
					color: var(--tone);
					font-weight: var(--font-weight-medium);
					overflow: hidden;
					text-overflow: ellipsis;
					white-space: nowrap;
					&.warn {
						--tone: var(--amber-a11);
						--tint: var(--amber-a3);
					}
					&.error {
						--tone: var(--red-a11);
						--tint: var(--red-a3);
					}
				}
				#code-box {
					position: relative;
					flex: 1;
					min-height: 0;
					display: flex;
					overflow: hidden;
				}
				#code-box > #code,
				#code-mirror {
					font: 12px / 1.5 var(--code-font-family);
					font-kerning: none;
					font-variant-ligatures: none;
					letter-spacing: 0;
					tab-size: 2;
					white-space: pre;
					text-align: left;
					padding: var(--space-3);
				}
				#code {
					position: relative;
					flex: 1;
					width: 100%;
					min-width: 0;
					min-height: 0;
					height: auto;
					resize: none;
					background: none;
					border-radius: 0;
					box-shadow: none;
					font: 12px / 1.5 var(--code-font-family);
					letter-spacing: 0;
					tab-size: 2;
					white-space: pre;
					&:focus-visible {
						outline: 0;
					}
				}
				#code-mirror {
					position: absolute;
					inset: 0;
					margin: 0;
					overflow: hidden;
					padding-right: calc(var(--space-3) + 16px);
					padding-bottom: calc(var(--space-3) + 16px);
					color: var(--gray-12);
					pointer-events: none;
					user-select: none;
				}
				#code-box.highlighted > #code {
					color: transparent;
					caret-color: var(--gray-12);
					&::selection {
						background: var(--accent-a5);
						color: transparent;
					}
				}
				::highlight(code-kw) {
					color: var(--purple-11);
				}
				::highlight(code-str) {
					color: var(--green-11);
				}
				::highlight(code-esc) {
					color: var(--cyan-11);
				}
				::highlight(code-num),
				::highlight(code-atom) {
					color: var(--orange-11);
				}
				::highlight(code-com) {
					color: var(--gray-a10);
				}
				::highlight(code-prop) {
					color: var(--cyan-11);
				}
				::highlight(code-def),
				::highlight(code-fn) {
					color: var(--indigo-11);
				}
				::highlight(code-type) {
					color: var(--amber-11);
				}
				::highlight(code-op) {
					color: var(--gray-a11);
				}
				::highlight(code-punct) {
					color: var(--gray-a11);
				}
			</style>
			<div id="code-head">
				<strong>Code</strong>
				<span id="code-status" class=${ui.status.kind} title=${ui.status.text}>${ui.status.text}</span>
				<button id="copy" .onclick=${this.copy}>${this.copyLabel}</button>
			</div>
			<div id="code-box">
				<textarea id="code" spellcheck="false" wrap="off" aria-label="Timeline code" .oninput=${codeTyped}></textarea>
			</div>
		`
	}
}

customElements.define('timeline-code', TimelineCode)
