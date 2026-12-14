import {actions} from '../state.js'
import {Base} from '../lib/nimble/Base.js'
import {html} from '../lib/nimble/html.js'
import {controlsCss} from '../lib/controls.css.js'
import {TEMPLATES} from '../model/templates.js'

/** @typedef {{action: string, label: string, hint?: string, note?: string, disabled?: boolean}} Action */
/** @typedef {Action | {href: string, label: string, hint?: string} | {heading: string} | {submenu: string, sheet?: Action, items: Item[]} | 'separator'} Item */

/** The menus. A tablet and a phone have no menu bar: the toolbar lists them in a sheet. @type {Array<{title: string, items: Item[]}>} */
export const menus = [
	{
		title: 'File',
		items: [
			{action: 'create', label: 'Create', hint: 'Empty timeline'},
			{action: 'open', label: 'Open…', hint: 'JS timeline · Ctrl+O'},
			{action: 'save', label: 'Save', hint: 'JS timeline · Ctrl+S'},
			'separator',
			{
				// Their code is not in the editor's script: one is read when it is chosen (src/templates.js).
				submenu: 'Premade templates',
				sheet: {action: 'premade', label: 'Premade templates…'},
				items: [
					...TEMPLATES.map(template => ({
						action: 'premade:' + template.slug,
						label: template.name,
						note: template.description,
					})),
					'separator',
					// The docs play each of them, with a button that opens it here.
					{href: 'docs/index.html#/ref-templates', label: 'See them play…', hint: 'Docs'},
				],
			},
			{action: 'templates', label: 'Import templates…', hint: '.tar.gz pack'},
			{action: 'template-export', label: 'Export template…', hint: '.tar.gz pack'},
			'separator',
			{action: 'share', label: 'Share…', hint: 'Link'},
		],
	},
	{
		title: 'Edit',
		items: [
			{action: 'scale', label: 'Scale…', hint: 'Stretch time'},
			'separator',
			{heading: 'Layers'},
			{action: 'layer-new', label: 'New layer'},
			{action: 'layer-top', label: 'Bring to top', hint: 'Ctrl+Shift+]'},
			{action: 'layer-forward', label: 'Bring forward', hint: 'Ctrl+]'},
			{action: 'layer-backward', label: 'Send backward', hint: 'Ctrl+['},
			{action: 'layer-bottom', label: 'Send to bottom', hint: 'Ctrl+Shift+['},
		],
	},
	{
		title: 'Media',
		items: [
			{action: 'play', label: 'Play', hint: 'Space'},
			{action: 'pause', label: 'Pause', hint: 'Space'},
			{action: 'stop', label: 'Stop', hint: 'Pause at start'},
			{action: 'restart', label: 'Restart', hint: 'Play from start'},
		],
	},
	{
		title: 'Format',
		items: [
			{action: 'format', label: 'Format code'},
			{action: 'check', label: 'Check code'},
		],
	},
	{
		title: 'Help',
		items: [
			{action: 'about', label: 'About'},
			{href: 'docs/index.html', label: 'Docs', hint: 'How to use'},
			{href: 'docs/index.html#/ref-templates', label: 'Templates', hint: 'See them play'},
		],
	},
]

/**
 * Menus are native and styled by CSS: each is a `popover`
 * that its title opens and an item closes (`popovertarget`), with Escape and
 * a click outside closing it too. There is no state here and no event handling
 * beyond running the action.
 * @param {Item} item @param {string} root
 */
function menuItem(item, root) {
	if (item === 'separator') return html`<hr />`
	if ('heading' in item) return html`<h4>${item.heading}</h4>`
	if ('submenu' in item) {
		return html`
			<div class="submenu">
				<button role="menuitem" aria-haspopup="true" data-submenu=${item.submenu}>
					${item.submenu} <small>▸</small>
				</button>
				<div class="menu-items" role="menu">${item.items.map(inner => menuItem(inner, root))}</div>
			</div>
		`
	}
	if ('href' in item) {
		// Only buttons can close a popover declaratively: a link closes it by hand.
		return html`
			<a
				role="menuitem"
				href=${item.href}
				target="_blank"
				rel="noopener"
				.onclick=${event => {
					const host = event.currentTarget instanceof HTMLElement ? event.currentTarget.closest('[popover]') : null
					if (host instanceof HTMLElement) host.hidePopover()
				}}
			>
				${item.label} <small>${item.hint ?? ''}</small>
			</a>
		`
	}
	return html`
		<button
			role="menuitem"
			class=${item.note ? 'detailed' : ''}
			data-action=${item.action}
			?disabled=${item.disabled ? true : false}
			title=${item.disabled ? 'Not available yet' : ''}
			popovertarget=${root}
			popovertargetaction="hide"
			.onclick=${() => void actions[item.action]()}
		>
			<span> ${item.label} ${item.note ? html`<em>${item.note}</em>` : ''} </span>
			<small>${item.hint ?? ''}</small>
		</button>
	`
}

export class TimelineMenu extends Base {
	connectedCallback() {
		this.addEventListener('pointerover', this.onPointerOver)
		// Moving from one title to the next may not fire pointerover while a menu is open.
		this.addEventListener('pointermove', this.onPointerOver)
		this.addEventListener('pointerleave', this.onPointerLeave)
	}

	disconnectedCallback() {
		this.removeEventListener('pointerover', this.onPointerOver)
		this.removeEventListener('pointermove', this.onPointerOver)
		this.removeEventListener('pointerleave', this.onPointerLeave)
	}

	/** The menus that are open: only the ones this bar opens. */
	openMenus() {
		const bar = this.shadowRoot?.querySelector('#menu')
		return bar ? bar.querySelectorAll(':scope > .menu > .menu-items:popover-open') : []
	}

	/**
	 * Once a menu has been opened by a click, the pointer moves between them: over
	 * another title that one opens in its place (a popover closes the others), and
	 * out of the bar and the menus they all close. Nothing opens by hover alone.
	 */
	onPointerOver = event => {
		// The event is retargeted to this host: the real target is first on the path.
		const target = event.composedPath()[0]
		const title = target instanceof Element ? target.closest('.menu-title') : null
		if (!title || !this.openMenus().length) return
		const menu = title.nextElementSibling
		if (menu instanceof HTMLElement && !menu.matches(':popover-open')) menu.showPopover()
	}

	onPointerLeave = () => {
		for (const menu of this.openMenus()) if (menu instanceof HTMLElement) menu.hidePopover()
	}

	template() {
		return html`
			<style>
				${controlsCss} :host {
					grid-row: 1;
					grid-column: 1 / -1;
					display: flex;
					align-items: center;
					white-space: nowrap;
					justify-self: start;
					z-index: 1;
				}
				#menu {
					display: flex;
					align-items: center;
					gap: 2px;
				}
				.menu {
					anchor-scope: --menu;
				}
				.menu-title {
					anchor-name: --menu;
					padding: 0 var(--space-2);
					background: none;
					color: var(--gray-12);
					font-weight: var(--font-weight-regular);
					&:hover,
					.menu:has(> :popover-open) > & {
						background: var(--gray-a3);
					}
				}
				:is(.menu, .submenu) > .menu-items {
					min-width: 220px;
					padding: var(--space-2);
					border: 0;
					border-radius: var(--radius-4);
					background: var(--color-panel-solid);
					box-shadow: var(--shadow-5);
					color: var(--gray-12);
				}
				.menu > .menu-items {
					position-anchor: --menu;
					inset: auto;
					top: anchor(bottom);
					left: anchor(left);
					margin: var(--space-1) 0 0;
					overflow: visible;
					transform-origin: top left;
					opacity: 0;
					scale: 0.96;
					transition:
						opacity 0.12s cubic-bezier(0.16, 1, 0.3, 1),
						scale 0.12s cubic-bezier(0.16, 1, 0.3, 1),
						display 0.12s allow-discrete,
						overlay 0.12s allow-discrete;
					&::before {
						content: '';
						position: absolute;
						inset: calc(var(--space-1) * -1 - 1px) 0 auto;
						height: calc(var(--space-1) + 1px);
					}
					&:popover-open {
						opacity: 1;
						scale: 1;
						@starting-style {
							opacity: 0;
							scale: 0.96;
						}
					}
				}
				.submenu {
					position: relative;
					> .menu-items {
						display: none;
						position: absolute;
						left: calc(100% + var(--space-1));
						top: calc(var(--space-2) * -1);
						min-width: 270px;
						z-index: 1;
					}
					&::after {
						content: '';
						position: absolute;
						left: 100%;
						top: 0;
						width: var(--space-3);
						height: 100%;
					}
					&:hover > .menu-items,
					&:focus-within > .menu-items {
						display: block;
					}
					&:hover > button,
					&:focus-within > button {
						background: var(--gray-a3);
					}
				}
				.menu-items :is(button, a) {
					display: flex;
					align-items: center;
					justify-content: space-between;
					gap: var(--space-4);
					width: 100%;
					height: auto;
					min-height: var(--space-6);
					padding: 0 var(--space-3);
					border-radius: var(--radius-2);
					background: none;
					color: inherit;
					font-weight: var(--font-weight-regular);
					text-align: left;
					text-decoration: none;
					cursor: default;
					&:hover:not(:disabled),
					&:focus-visible {
						background: var(--accent-9);
						color: var(--accent-contrast);
						outline: 0;
						small,
						em {
							color: inherit;
						}
					}
					&:disabled {
						background: none;
						color: var(--gray-a8);
						small {
							color: inherit;
						}
					}
					&.detailed {
						padding-block: var(--space-1);
						span {
							display: flex;
							flex-direction: column;
						}
					}
				}
				.menu-items small,
				.menu-items em {
					color: var(--gray-a11);
					font-size: var(--font-size-1);
					font-style: normal;
					line-height: var(--line-height-1);
					white-space: nowrap;
				}
				.menu-items hr {
					height: 1px;
					margin: var(--space-2) var(--space-3);
					border: 0;
					background: var(--gray-a6);
				}
				.menu-items h4 {
					display: flex;
					align-items: center;
					height: var(--space-6);
					margin: 0;
					padding: 0 var(--space-3);
					color: var(--gray-a10);
					font: inherit;
					font-size: var(--font-size-1);
				}
				@media (prefers-reduced-motion: reduce) {
					:is(.menu > .menu-items) {
						transition: none;
					}
				}
			</style>
			<nav id="menu" aria-label="Main menu">
				${menus.map(
					(menu, index) => html`
						<div class="menu">
							<button class="menu-title" popovertarget=${'menu-' + index}>${menu.title}</button>
							<div id=${'menu-' + index} class="menu-items" role="menu" popover>
								${menu.items.map(item => menuItem(item, 'menu-' + index))}
							</div>
						</div>
					`,
				)}
			</nav>
		`
	}
}

customElements.define('timeline-menu', TimelineMenu)
