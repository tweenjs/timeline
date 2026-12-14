import {getDialog, registerDialog, subscribe, ui} from '../state.js'
import {Base} from '../lib/nimble/Base.js'
import {html} from '../lib/nimble/html.js'
import {controlsCss} from '../lib/controls.css.js'

/** The one modal dialog, and the toast. What they show is decided in state.js. */
export class TimelineDialog extends Base {
	connectedCallback() {
		this.unsubscribeStore = subscribe(() => this.update())
		// The dialog exists once the first template has rendered (see Base).
		queueMicrotask(() => {
			const element = /** @type {HTMLDialogElement | null} */ (this.shadowRoot?.querySelector('#dialog'))
			if (element) registerDialog(element)
		})
	}

	disconnectedCallback() {
		this.unsubscribeStore?.()
	}

	template() {
		const spec = getDialog()
		return html`
			<style>
				${controlsCss} dialog {
					width: min(450px, calc(100vw - var(--space-6)));
					max-width: none;
					max-height: calc(100vh - var(--space-8));
					padding: var(--space-5);
					border: 0;
					border-radius: var(--radius-5);
					background: var(--color-panel-solid);
					box-shadow: var(--shadow-6);
					color: var(--gray-12);
					opacity: 0;
					scale: 0.96;
					translate: 0 4px;
					transition:
						opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1),
						scale 0.2s cubic-bezier(0.16, 1, 0.3, 1),
						translate 0.2s cubic-bezier(0.16, 1, 0.3, 1),
						display 0.2s allow-discrete,
						overlay 0.2s allow-discrete;
					&[open] {
						opacity: 1;
						scale: 1;
						translate: 0;
						@starting-style {
							opacity: 0;
							scale: 0.96;
							translate: 0 4px;
						}
					}
					&.wide {
						width: min(760px, calc(100vw - var(--space-6)));
					}
					&::backdrop {
						background: var(--color-overlay);
						transition:
							background 0.2s,
							display 0.2s allow-discrete,
							overlay 0.2s allow-discrete;
					}
					&[open]::backdrop {
						@starting-style {
							background: transparent;
						}
					}
					h2 {
						margin: 0 0 var(--space-3);
						font-size: var(--font-size-5);
						font-weight: var(--font-weight-bold);
						line-height: var(--line-height-5);
						letter-spacing: var(--letter-spacing-5);
					}
					p {
						margin: 0 0 var(--space-3);
						color: var(--gray-a11);
						b {
							font-weight: var(--font-weight-medium);
							color: var(--gray-12);
						}
					}
					a {
						color: var(--accent-a11);
						text-decoration-color: var(--accent-a5);
						text-underline-offset: 0.15em;
					}
					label {
						display: flex;
						align-items: center;
						gap: var(--space-2);
						margin: 0 0 var(--space-3);
					}
					input {
						flex: 1;
						&[type='number'] {
							flex: 0 0 100px;
						}
					}
					code {
						padding: 0.1em 0.3em;
						border-radius: var(--radius-1);
						background: var(--accent-a3);
						color: var(--accent-a11);
						font: 0.9em var(--code-font-family);
					}
					pre,
					textarea {
						display: block;
						margin: 0 0 var(--space-3);
						padding: var(--space-3);
						border-radius: var(--radius-3);
						background: var(--gray-a2);
						box-shadow: inset 0 0 0 1px var(--gray-a5);
						font: 12px / 1.5 var(--code-font-family);
						letter-spacing: 0;
						tab-size: 2;
					}
					pre {
						white-space: pre-wrap;
						overflow-wrap: anywhere;
						&.scroll {
							max-height: 46vh;
							overflow: auto;
							white-space: pre;
						}
						&.error {
							background: var(--red-a3);
							box-shadow: none;
							color: var(--red-a11);
						}
						&.warn {
							background: var(--amber-a3);
							box-shadow: none;
							color: var(--amber-a11);
						}
					}
					textarea {
						width: 100%;
						height: min(320px, 40vh);
						resize: vertical;
						white-space: pre;
					}
				}
				.checks {
					display: grid;
					gap: var(--space-1);
					margin: 0 0 var(--space-3);
					padding: 0;
					list-style: none;
					li {
						display: grid;
						grid-template-columns: 24px 80px minmax(0, 1fr);
						align-items: baseline;
						padding: var(--space-2) var(--space-3);
						border-radius: var(--radius-2);
						background: var(--gray-a2);
						&::before {
							content: '·';
							color: var(--gray-a9);
						}
						&[data-ok='true']::before {
							content: '✓';
							color: var(--green-a11);
						}
						&[data-ok='false'] {
							background: var(--red-a3);
							&::before {
								content: '✕';
								color: var(--red-a11);
							}
							span {
								color: var(--red-a11);
							}
						}
						span {
							overflow-wrap: anywhere;
							color: var(--gray-a11);
						}
					}
				}
				.templates {
					display: grid;
					grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
					gap: var(--space-3);
					max-height: 56vh;
					margin: 0 0 var(--space-3);
					padding: 2px;
					overflow: auto;
				}
				button.template {
					display: grid;
					/* One column as wide as the button, also for a template with no picture to stretch it. */
					grid-template-columns: minmax(0, 1fr);
					align-content: start;
					gap: var(--space-1);
					height: auto;
					padding: var(--space-2);
					border-radius: var(--radius-3);
					text-align: left;
					white-space: normal;
					img {
						width: 100%;
						aspect-ratio: 16 / 9;
						border-radius: var(--radius-2);
						background: var(--gray-a3);
						object-fit: cover;
					}
					b {
						font-weight: var(--font-weight-medium);
					}
					span {
						color: var(--gray-a11);
						font-size: var(--font-size-1);
						line-height: var(--line-height-1);
					}
				}
				.dialog-actions {
					display: flex;
					justify-content: flex-end;
					gap: var(--space-3);
					margin-top: var(--space-4);
				}
				.dialog-tools {
					display: flex;
					gap: var(--space-2);
				}
				#toast {
					position: fixed;
					left: 50%;
					bottom: calc(var(--bottom, 300px) + var(--space-8) + var(--space-4));
					z-index: 30;
					translate: -50% 0;
					padding: var(--space-1) var(--space-3);
					border-radius: var(--radius-2);
					background: var(--gray-12);
					color: var(--gray-1);
					font-size: var(--font-size-1);
					line-height: var(--line-height-2);
					pointer-events: none;
					opacity: 0;
					transition: opacity 0.2s;
					&.show {
						opacity: 1;
					}
				}
				@media (prefers-reduced-motion: reduce) {
					:is(#toast, dialog, dialog::backdrop) {
						transition: none;
					}
				}
			</style>
			<dialog id="dialog" class=${spec?.wide ? 'wide' : ''}>
				${
					spec
						? html`
								<form method="dialog">
									<h2>${spec.title}</h2>
									${spec.body()}
									<div class="dialog-actions">
										${
											spec.confirm
												? html`
														<button value="cancel" formnovalidate>Cancel</button>
														<button value="ok" class="solid">${spec.confirm}</button>
													`
												: html`<button value="ok" class="solid">Close</button>`
										}
									</div>
								</form>
							`
						: ''
				}
			</dialog>
			<div id="toast" role="status" class=${ui.toastShown ? 'show' : ''}>${ui.toast}</div>
		`
	}
}

customElements.define('timeline-dialog', TimelineDialog)
