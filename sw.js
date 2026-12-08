/**
 * The service worker of the installed editor: it keeps the files the editor
 * has read, so the editor opens with no network.
 *
 * The network comes first, always: the editor's files have no versions in
 * their names, so a kept file is only used when the
 * network does not answer. Nothing has to be released for a change to show.
 *
 * "The network" must mean the server, not the browser's own HTTP cache: the
 * host lets a file be reused for ten minutes (`max-age=600`), each file from
 * the moment it was read. After a release that showed the old editor, or the
 * new page with an old script. So every request asks the server whether
 * the file changed (`cache: 'no-cache'`: an answer of "not modified" costs a
 * few bytes), and the editor is the one that is published, as a whole.
 *
 * A few libraries are not the editor's own files: three.js and the Lezer
 * grammar (the import map in index.html), and Docsify and Mermaid in the docs,
 * are read from the jsDelivr CDN, and they are kept too. Their addresses have
 * the exact version in them, so a file there never changes: the kept copy
 * comes first, and the CDN is only asked for a file that is not kept.
 */
const CACHE = 'tweenjs-timeline-editor-v1'

/**
 * A file of one of those libraries on the CDN, at an exact version (src/pwa.js
 * has the same). Nothing else of another origin is kept.
 */
const VERSIONED =
	/^https:\/\/cdn\.jsdelivr\.net\/npm\/(?:three|@lezer\/(?:common|lr|highlight|javascript)|mermaid|docsify)@\d+\.\d+\.\d+\//

/** Asks the server, even when the browser holds a copy it would still trust. @param {RequestInfo} request */
const fresh = request => fetch(request, {cache: 'no-cache'})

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
						const versioned = VERSIONED.test(url)
						if (!versioned && new URL(url, location.href).origin !== location.origin) return
						if (await cache.match(url)) return
						// A versioned file cannot have changed: the browser's own copy will do.
						const response = await (versioned ? fetch(url) : fresh(url))
						if (response.status === 200) await cache.put(url, response)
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
	if (request.method !== 'GET') return
	if (VERSIONED.test(request.url)) {
		// A versioned file never changes: the kept one, and the CDN only when there is none.
		event.respondWith(
			(async () => {
				const cache = await caches.open(CACHE)
				const kept = await cache.match(request)
				if (kept) return kept
				const response = await fetch(request)
				// Only an answer that can be read: a page that asks without CORS gets one that cannot be checked.
				if (response.status === 200) event.waitUntil(cache.put(request, response.clone()))
				return response
			})(),
		)
		return
	}
	if (new URL(request.url).origin !== location.origin) return
	event.respondWith(
		(async () => {
			const cache = await caches.open(CACHE)
			try {
				const response = await fresh(request)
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
