/**
 * The editor as an installed app: the service worker (sw.js) that keeps its
 * files for use offline, and the browser's offer to install it.
 *
 * Not inside another page (embed.js), and not under a test driver: tests must
 * read the files that are on disk.
 */
import {embedded} from './embed.js'

/** The browser's install prompt, kept until the user asks for it. @type {any} */
let prompt = null
const listeners = new Set()
const tell = () => {
	for (const listener of listeners) listener()
}

addEventListener('beforeinstallprompt', event => {
	// Not the browser's banner: the menu offers it.
	event.preventDefault()
	prompt = event
	tell()
})
addEventListener('appinstalled', () => {
	prompt = null
	tell()
})

const standalone = () =>
	matchMedia('(display-mode: standalone)').matches || /** @type {any} */ (navigator).standalone === true

// The installed app fills the screen: the stylesheet lays the window out for it (styles.css).
if (!embedded && standalone()) document.documentElement.dataset.standalone = ''

/** Safari on iOS installs from its share sheet only: it has no prompt to show. */
const ios = () =>
	/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

/** 'prompt': it can be installed now. 'ios': by hand, from the share sheet. '': installed already, or not possible. */
export function installState() {
	if (embedded || standalone()) return ''
	return prompt ? 'prompt' : ios() ? 'ios' : ''
}

export async function install() {
	if (!prompt) return
	const asked = prompt
	prompt = null
	asked.prompt()
	await asked.userChoice
	tell()
}

/** @param {() => void} listener */
export function onInstall(listener) {
	listeners.add(listener)
	return () => listeners.delete(listener)
}

async function register() {
	try {
		await navigator.serviceWorker.register('./sw.js')
		const registration = await navigator.serviceWorker.ready
		// The files this page has loaded were read before the worker could keep them: it keeps them now.
		const urls = [location.pathname]
		for (const entry of performance.getEntriesByType('resource')) {
			if (entry.name.startsWith(location.origin + '/')) urls.push(entry.name)
		}
		registration.active?.postMessage({type: 'keep', urls})
	} catch (error) {
		// No worker (a private window, an insecure address): the editor works, online.
		console.warn('The editor could not be kept for offline use.', error)
	}
}

// A page that was opened as a file has no worker, and needs none: its files are already on the disk.
const served = location.protocol === 'http:' || location.protocol === 'https:'

if (served && 'serviceWorker' in navigator && !embedded && !navigator.webdriver) {
	if (document.readyState === 'complete') void register()
	else addEventListener('load', () => void register())
}
