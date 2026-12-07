import {getPanel, onForm, setPanel} from '../form.js'
import {Base} from '../lib/nimble/Base.js'
import {html} from '../lib/nimble/html.js'
import {controlsCss} from '../lib/controls.css.js'

/** Drawn, as the playback symbols are (Toolbar.js): static templates, one per tab. */
const ICONS = {
	timeline: () =>
		html`<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
			<path
				d="M3 6h14M3 10h14M3 14h14"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
				opacity="0.45"
			/>
			<path
				d="M6 3.8 8.2 6 6 8.2 3.8 6zM12 7.8l2.2 2.2-2.2 2.2L9.8 10zM8 11.8l2.2 2.2L8 16.2 5.8 14z"
				fill="currentColor"
			/>
		</svg>`,
	properties: () =>
		html`<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
			<path d="M3 6h5M12 6h5M3 14h9M16 14h1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
			<circle cx="10" cy="6" r="2" fill="none" stroke="currentColor" stroke-width="1.5" />
			<circle cx="14" cy="14" r="2" fill="none" stroke="currentColor" stroke-width="1.5" />
		</svg>`,
	code: () =>
		html`<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
			<path
				d="M7 6 3 10l4 4M13 6l4 4-4 4M11.5 4.5l-3 11"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		</svg>`,
}

/** @type {Array<{panel: import('../form.js').Panel, label: string}>} */
const TABS = [
	{panel: 'timeline', label: 'Timeline'},
	{panel: 'properties', label: 'Properties'},
	{panel: 'code', label: 'Code'},
]

/**
 * The tabs of a tablet and a phone (form.js): they pick the panel that is
 * shown. A phone has them along the bottom, under its thumb; a tablet, whose
 * timeline is always there, has two of them over the panel beside the stage.
 */
export class TimelineTabs extends Base {
	static observedAttributes = ['data-form']

	connectedCallback() {
		this.unsubscribe = onForm(() => this.update())
	}

	disconnectedCallback() {
		this.unsubscribe?.()
	}

	attributeChangedCallback() {
		if (this.shadowRoot?.firstChild) this.update()
	}

	template() {
		const tablet = this.getAttribute('data-form') === 'tablet'
		const current = tablet && getPanel() === 'timeline' ? 'properties' : getPanel()
		return html`
			<style>
				${controlsCss} :host {
					align-items: stretch;
					gap: var(--space-1);
					padding: var(--space-1);
					background: var(--color-panel-solid);
					border-radius: var(--radius-4);
					box-shadow: 0 0 0 1px var(--gray-a5);
					user-select: none;
				}
				button {
					flex: 1 1 0;
					min-width: 0;
					height: auto;
					gap: var(--space-2);
					background: none;
					border-radius: var(--radius-3);
					font-size: var(--font-size-1);
					line-height: var(--line-height-1);
				}
				button[aria-selected='true'] {
					background: var(--accent-a3);
					color: var(--accent-a11);
				}
				svg {
					flex: none;
				}
				:host([data-form='tablet']) [data-panel='timeline'] {
					display: none;
				}
				/* Along the bottom of a phone, whose screen has round corners: the bar is as round. */
				:host([data-form='phone']) {
					border-radius: 22px;
				}
				:host([data-form='phone']) button {
					border-radius: 18px;
				}
				/* Under a thumb: the symbol over its name. */
				:host([data-form='phone']) button {
					flex-direction: column;
					gap: 1px;
					font-size: 11px;
				}
			</style>
			<nav role="tablist" aria-label="Panels" style="display:contents">
				${TABS.map(
					tab => html`
						<button
							role="tab"
							data-panel=${tab.panel}
							aria-selected=${current === tab.panel ? 'true' : 'false'}
							.onclick=${() => setPanel(tab.panel)}
						>
							${ICONS[tab.panel]()} ${tab.label}
						</button>
					`,
				)}
			</nav>
		`
	}
}

customElements.define('timeline-tabs', TimelineTabs)
