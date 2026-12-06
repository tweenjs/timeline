/**
 * Vendored from nimble-html (MIT):
 * https://github.com/lume/nimble-html/blob/main/examples/custom-elements/Base.js
 * Local modifications: import path adjusted to ./html.js wrapper (see src/lib/nimble/).
 */
import {html} from './html.js'

/**
 * A simple base class for custom elements that makes it simple to write custom
 * elements with declarative templates using the `html` template tag function.
 */
export class Base extends HTMLElement {
	constructor() {
		super()

		this.attachShadow({mode: 'open'})

		// This is in a microtask so subclass data os available when template() is called.
		// Alternatively run template() in connectedCallback.
		queueMicrotask(() => this.shadowRoot?.append(...this.template()(this)))
	}

	/**
	 * Call this method to update the element's DOM based on its template.
	 */
	update() {
		this.template()(this)
	}

	/**
	 * Subclasses can override this to specify their own template.
	 * @returns {ReturnType<typeof html>}
	 */
	template() {
		return html`<slot></slot>`
	}
}

// That's all!
