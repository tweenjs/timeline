/**
 * The service worker of the installed editor: it keeps the files the editor
 * has read, so the editor opens with no network.
 *
 * The network comes first, always: the editor is plain files with no build
 * step and no versions in their names, so a kept file is only used when the
 * network does not answer. Nothing has to be released for a change to show.
 */
const CACHE = 'tweenjs-timeline-editor-v1'

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', event => {
	event.waitUntil(
		(async () => {
			for (const name of await caches.keys()) {
				if (name.startsWith('tweenjs-timeline-editor-') && name !== CACHE) await caches.delete(name)
			}
			await self.clients.claim()
		})(),
	)
})

/** The page lists what it loaded before this worker was there to keep it (src/pwa.js). */
self.addEventListener('message', event => {
	const data = event.data
	if (!data || data.type !== 'keep' || !Array.isArray(data.urls)) return
	event.waitUntil(
		(async () => {
			const cache = await caches.open(CACHE)
			await Promise.all(
				data.urls.map(async url => {
					try {
						if (new URL(url, location.href).origin !== location.origin) return
						if (!(await cache.match(url))) await cache.add(url)
					} catch {
						// One file that cannot be read does not stop the others.
					}
				}),
			)
		})(),
	)
})

self.addEventListener('fetch', event => {
	const request = event.request
	if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
	event.respondWith(
		(async () => {
			const cache = await caches.open(CACHE)
			try {
				const response = await fetch(request)
				if (response.status === 200) event.waitUntil(cache.put(request, response.clone()))
				return response
			} catch (error) {
				// Offline. A page is the same page whatever its query says (?embed=…).
				const page = request.mode === 'navigate'
				const kept = await cache.match(request, {ignoreSearch: page})
				if (kept) return kept
				throw error
			}
		})(),
	)
})
