/**
 * Light and dark themes. Nothing is chosen until the user chooses: then the
 * page follows the operating system, and CSS does it all (`color-scheme` and
 * the `light-dark()` colours).
 *
 * A choice is the `data-theme` attribute of the page, which overrides the
 * system. `system` has no attribute. A few lines in `index.html` set the
 * attribute before the first paint, so the page never flashes the wrong theme.
 */
import {embedded} from './embed.js'

/** @typedef {'system' | 'light' | 'dark'} Theme */
/** @type {Theme[]} */
export const THEMES = ['system', 'light', 'dark']
export const THEME_KEY = 'tweenjs-timeline-editor-theme'

/** @returns {Theme} */
export function storedTheme() {
	try {
		const stored = /** @type {Theme | null} */ (localStorage.getItem(THEME_KEY))
		return stored && THEMES.includes(stored) ? stored : 'system'
	} catch {
		return 'system'
	}
}

/** Shows a theme, without remembering it. @param {Theme} theme */
export function applyTheme(theme) {
	if (theme === 'system') delete document.documentElement.dataset.theme
	else document.documentElement.dataset.theme = theme
}

/** Shows a theme and remembers it, for the editor and its docs page. @param {Theme} theme */
export function saveTheme(theme) {
	applyTheme(theme)
	if (embedded) return
	try {
		if (theme === 'system') localStorage.removeItem(THEME_KEY)
		else localStorage.setItem(THEME_KEY, theme)
	} catch {
		// Private browsing: the theme lasts for this visit.
	}
}

applyTheme(storedTheme())
// A choice made in another page of this site (the docs, another tab) is followed here.
addEventListener('storage', event => {
	if (event.key === THEME_KEY || event.key === null) applyTheme(storedTheme())
})
