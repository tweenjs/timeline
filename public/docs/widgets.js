/*
 * What Docsify does not do for these docs: the theme (shared with the editor),
 * Copy and "Open in editor" on code, and the interactive examples: among them
 * live code, the real editor in the page.
 *
 * Markup in the markdown pages:
 *   ```mermaid … ```            a diagram, drawn by Mermaid (read from a CDN: see MERMAID)
 *   ```js … ```                 code; a whole timeline (it has `export const timeline`) also gets Open in editor
 *   <div data-easing="x1 y1 x2 y2" data-editable data-title="…"></div>   a cubic-bezier you can drag
 *   <div data-editor="timeline" data-width="1200" data-height="360" …></div>   the real editor, or a part of it (see editorDemo)
 *   <div data-live data-title="…"></div> before a ```js block   that code, live: to change, under the stage it draws (see liveDemo)
 *   <div data-live="player" data-template="dot-globe"></div>    a premade template, playing
 *                               (what is changed in live code is kept in this browser: see liveDemo)
 *   <div data-timeline data-title="…"><script type="application/json">{…}</script></div>   a small timeline to play
 *                               (tracks: [[t, value, easing of the segment that starts here], …])
 */
;(function () {
	'use strict'

	// ----- The theme: the one chosen in the editor, or else the system's. -----
	var KEY = 'tweenjs-timeline-editor-theme'
	var system = matchMedia('(prefers-color-scheme: light)')
	function theme() {
		var chosen = null
		try {
			chosen = localStorage.getItem(KEY)
		} catch (error) {}
		return chosen === 'light' || chosen === 'dark' ? chosen : null
	}
	function show() {
		var root = document.documentElement
		var before = root.dataset.theme
		root.dataset.theme = theme() || (system.matches ? 'light' : 'dark')
		// Diagrams are drawn in the colours of the theme: they are drawn again in the new ones.
		if (before && before !== root.dataset.theme) redrawDiagrams()
	}
	show()
	system.addEventListener('change', show)
	addEventListener('storage', show)

	// ----- The share link of a piece of code: the same as the editor's (model/share.ts). -----
	function encodeCode(code) {
		var bytes = new TextEncoder().encode(code)
		var binary = ''
		for (var i = 0; i < bytes.length; i += 0x8000)
			binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000))
		return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
	}
	var EDITOR = '../'
	// Opened as a file, with no web server: a folder is not a page then, and files cannot be fetched.
	var FILE = location.protocol === 'file:'
	var EDITOR_PAGE = FILE ? EDITOR + 'index.html' : EDITOR

	// ----- The docs opened as a file. -----
	// Docsify fetches its pages, and a page that is a file may not fetch its neighbours.
	// The published docs therefore also hold their pages in a script (pages.js, written by
	// scripts/assemble-site.mjs), which is loaded here, before Docsify, and only in this case:
	// what Docsify and these widgets ask for is then answered from it.
	if (FILE) {
		document.write('<script src="pages.js"><\/script>')
		var held = function (url) {
			var files = window.DOCS_FILES || {}
			var name = String(url).split(/[?#]/)[0].split('/').pop()
			return Object.prototype.hasOwnProperty.call(files, name) ? files[name] : null
		}
		// As much of XMLHttpRequest as Docsify and its search use.
		var Request = function () {
			this.readyState = 0
			this.status = 0
			this.statusText = ''
			this.response = this.responseText = ''
			this.listeners = {}
		}
		Request.prototype = {
			open: function (method, url) {
				this.url = url
			},
			setRequestHeader: function () {},
			getResponseHeader: function () {
				return null
			},
			abort: function () {
				this.aborted = true
			},
			addEventListener: function (type, listener) {
				;(this.listeners[type] = this.listeners[type] || []).push(listener)
			},
			send: function () {
				var request = this
				setTimeout(function () {
					if (request.aborted) return
					var text = held(request.url)
					request.readyState = 4
					request.status = text === null ? 404 : 200
					request.statusText = text === null ? 'Not Found' : 'OK'
					request.response = request.responseText = text === null ? '' : text
					var event = {target: request}
					if (request.onreadystatechange) request.onreadystatechange(event)
					;['load', 'loadend'].forEach(function (type) {
						if (request['on' + type]) request['on' + type](event)
						;(request.listeners[type] || []).forEach(function (listener) {
							listener(event)
						})
					})
				}, 0)
			},
		}
		window.XMLHttpRequest = Request
		window.fetch = function (url) {
			var text = held(url)
			return Promise.resolve(new Response(text === null ? '' : text, {status: text === null ? 404 : 200}))
		}
	}

	function el(tag, attributes, children) {
		var node = document.createElement(tag)
		for (var name in attributes || {}) {
			if (name === 'text') node.textContent = attributes[name]
			else node.setAttribute(name, attributes[name])
		}
		;(children || []).forEach(function (child) {
			node.append(child)
		})
		return node
	}

	// ----- Easing: a cubic-bezier you can drag. -----
	function bezier(x1, y1, x2, y2) {
		// The same as CSS cubic-bezier(): solve x(t) = progress, return y(t).
		function sample(a, b, t) {
			return 3 * a * (1 - t) * (1 - t) * t + 3 * b * (1 - t) * t * t + t * t * t
		}
		return function (x) {
			if (x <= 0) return 0
			if (x >= 1) return 1
			var low = 0
			var high = 1
			var t = x
			for (var i = 0; i < 24; i++) {
				var at = sample(x1, x2, t)
				if (Math.abs(at - x) < 1e-5) break
				if (at < x) low = t
				else high = t
				t = (low + high) / 2
			}
			return sample(y1, y2, t)
		}
	}
	var NS = 'http://www.w3.org/2000/svg'
	function svg(tag, attributes) {
		var node = document.createElementNS(NS, tag)
		for (var name in attributes || {}) node.setAttribute(name, attributes[name])
		return node
	}
	function easingDemo(root) {
		var values = root.dataset.easing.split(/\s+/).map(Number)
		var editable = root.hasAttribute('data-editable')
		var W = 200
		var P = 40 // space at the sides of the unit square
		var PY = W / 2 // and above and below it: a curve may overshoot, from -0.5 to 1.5
		var graph = svg('svg', {
			class: 'graph',
			viewBox: '0 0 ' + (W + P * 2) + ' ' + (W + PY * 2),
			role: 'img',
			'aria-label': 'The easing curve',
		})
		var frameBox = svg('rect', {
			x: P,
			y: PY,
			width: W,
			height: W,
			fill: 'none',
			stroke: 'currentColor',
			'stroke-opacity': '0.25',
		})
		var diagonal = svg('line', {
			x1: P,
			y1: PY + W,
			x2: P + W,
			y2: PY,
			stroke: 'currentColor',
			'stroke-opacity': '0.15',
			'stroke-dasharray': '3 4',
		})
		var armA = svg('line', {stroke: 'currentColor', 'stroke-opacity': '0.5'})
		var armB = svg('line', {stroke: 'currentColor', 'stroke-opacity': '0.5'})
		var curve = svg('path', {fill: 'none', stroke: 'var(--accent)', 'stroke-width': '3'})
		var handleA = svg('circle', {
			r: 7,
			fill: 'var(--panel)',
			stroke: 'var(--color-text)',
			'stroke-width': 2,
			style: editable ? 'cursor:grab' : '',
		})
		var handleB = svg('circle', {
			r: 7,
			fill: 'var(--panel)',
			stroke: 'var(--color-text)',
			'stroke-width': 2,
			style: editable ? 'cursor:grab' : '',
		})
		var dot = svg('circle', {r: 5, fill: 'var(--key)'})
		graph.append(frameBox, diagonal, armA, armB, curve, handleA, handleB, dot)
		var gx = function (x) {
			return P + x * W
		}
		var gy = function (y) {
			return PY + W - y * W
		}

		var track = el('div', {class: 'track'}, [el('i')])
		var ball = track.firstChild
		var out = el('pre', {class: 'code-out'}, [el('code')])
		var play = el('button', {type: 'button', class: 'primary', text: '▶ Play'})
		var left = el('div', {}, [graph])
		var right = el('div', {}, [track, el('div', {style: 'margin-top:12px'}, [play]), out])
		var sliders = el('div', {class: 'sliders'})
		var outputs = []
		if (editable) {
			;['x1', 'y1', 'x2', 'y2'].forEach(function (name, i) {
				var input = el('input', {
					type: 'range',
					min: i % 2 ? '-0.5' : '0',
					max: i % 2 ? '1.5' : '1',
					step: '0.01',
					'aria-label': name,
				})
				input.value = values[i]
				var output = el('output', {})
				outputs.push(output)
				input.addEventListener('input', function () {
					values[i] = +input.value
					draw()
				})
				sliders.append(el('label', {text: name}), input, output)
			})
			left.append(sliders)
		}
		root.classList.add('demo')
		root.append(
			el('header', {}, [
				el('b', {text: root.dataset.title || 'Easing'}),
				document.createTextNode(editable ? ' · drag the two handles' : ''),
			]),
			el('div', {class: 'easing-grid'}, [left, right]),
		)

		var ease = bezier.apply(null, values)
		function draw() {
			ease = bezier.apply(null, values)
			var d = 'M ' + gx(0) + ' ' + gy(0)
			d +=
				' C ' +
				gx(values[0]) +
				' ' +
				gy(values[1]) +
				', ' +
				gx(values[2]) +
				' ' +
				gy(values[3]) +
				', ' +
				gx(1) +
				' ' +
				gy(1)
			curve.setAttribute('d', d)
			armA.setAttribute('x1', gx(0))
			armA.setAttribute('y1', gy(0))
			armA.setAttribute('x2', gx(values[0]))
			armA.setAttribute('y2', gy(values[1]))
			armB.setAttribute('x1', gx(1))
			armB.setAttribute('y1', gy(1))
			armB.setAttribute('x2', gx(values[2]))
			armB.setAttribute('y2', gy(values[3]))
			handleA.setAttribute('cx', gx(values[0]))
			handleA.setAttribute('cy', gy(values[1]))
			handleB.setAttribute('cx', gx(values[2]))
			handleB.setAttribute('cy', gy(values[3]))
			var text = values
				.map(function (value) {
					return +value.toFixed(2)
				})
				.join(', ')
			out.firstChild.textContent = '.easing(cubicBezier(' + text + '))'
			outputs.forEach(function (output, i) {
				output.textContent = values[i].toFixed(2)
			})
			if (editable)
				sliders.querySelectorAll('input').forEach(function (input, i) {
					input.value = values[i]
				})
			place(progress)
		}
		var progress = 0
		function place(p) {
			progress = p
			var eased = ease(p)
			var room = track.clientWidth - 36
			ball.style.transform = 'translateX(' + eased * room + 'px)'
			dot.setAttribute('cx', gx(p))
			dot.setAttribute('cy', gy(eased))
		}
		var request = 0
		play.addEventListener('click', function () {
			cancelAnimationFrame(request)
			var start = performance.now()
			;(function step(now) {
				var p = Math.min(1, (now - start) / 1600)
				place(p)
				if (p < 1) request = requestAnimationFrame(step)
			})(start)
		})
		if (editable) {
			;[
				[handleA, 0],
				[handleB, 2],
			].forEach(function (pair) {
				var handle = pair[0]
				var at = pair[1]
				handle.addEventListener('pointerdown', function (event) {
					handle.setPointerCapture(event.pointerId)
					function move(moved) {
						var box = graph.getBoundingClientRect()
						var scale = (W + P * 2) / box.width
						var x = ((moved.clientX - box.left) * scale - P) / W
						var y = (PY + W - (moved.clientY - box.top) * scale) / W
						values[at] = Math.min(1, Math.max(0, x))
						values[at + 1] = Math.min(1.5, Math.max(-0.5, y))
						draw()
					}
					handle.addEventListener('pointermove', move)
					handle.addEventListener(
						'pointerup',
						function () {
							handle.removeEventListener('pointermove', move)
						},
						{once: true},
					)
				})
			})
		}
		draw()
	}

	// ----- A small timeline you can play and scrub. -----
	var EASINGS = (function () {
		var out = {
			linear: function (k) {
				return k
			},
		}
		var families = {
			quad: function (k) {
				return k * k
			},
			cubic: function (k) {
				return k * k * k
			},
			sine: function (k) {
				return 1 - Math.cos((k * Math.PI) / 2)
			},
			expo: function (k) {
				return k === 0 ? 0 : Math.pow(1024, k - 1)
			},
			back: function (k) {
				return k * k * (2.70158 * k - 1.70158)
			},
		}
		Object.keys(families).forEach(function (name) {
			var f = families[name]
			out[name + '-in'] = f
			out[name + '-out'] = function (k) {
				return 1 - f(1 - k)
			}
			out[name + '-in-out'] = function (k) {
				return k < 0.5 ? f(k * 2) / 2 : 1 - f((1 - k) * 2) / 2
			}
		})
		out['bounce-out'] = function (k) {
			if (k < 1 / 2.75) return 7.5625 * k * k
			if (k < 2 / 2.75) return 7.5625 * (k -= 1.5 / 2.75) * k + 0.75
			if (k < 2.5 / 2.75) return 7.5625 * (k -= 2.25 / 2.75) * k + 0.9375
			return 7.5625 * (k -= 2.625 / 2.75) * k + 0.984375
		}
		out['elastic-out'] = function (k) {
			return k === 0 || k === 1 ? k : Math.pow(2, -10 * k) * Math.sin((k * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1
		}
		return out
	})()
	function easingOf(spec) {
		if (Array.isArray(spec)) return bezier.apply(null, spec)
		return EASINGS[spec] || EASINGS.linear
	}
	var COMP = {width: 640, height: 360}
	function timelineDemo(root) {
		var config = JSON.parse(root.querySelector('script[type="application/json"]').textContent)
		var duration = config.duration
		var layers = config.layers.map(function (layer) {
			var tracks = {}
			Object.keys(layer.tracks || {}).forEach(function (prop) {
				tracks[prop] = layer.tracks[prop].map(function (key) {
					return {t: key[0], v: key[1], ease: easingOf(key[2])}
				})
			})
			return {layer: layer, tracks: tracks, node: null}
		})
		var stage = el('div', {class: 'stage'})
		var comp = el('div', {class: 'comp'})
		stage.append(comp)
		layers
			.slice()
			.reverse()
			.forEach(function (item) {
				var layer = item.layer
				var node = el('i')
				node.style.width = (layer.w || 40) + 'px'
				node.style.height = (layer.h || layer.w || 40) + 'px'
				node.style.background = layer.color || '#4dabf7'
				node.style.borderRadius = layer.shape === 'circle' ? '50%' : (layer.radius || 6) + 'px'
				node.style.marginLeft = -(layer.w || 40) / 2 + 'px'
				node.style.marginTop = -(layer.h || layer.w || 40) / 2 + 'px'
				if (layer.text) {
					node.textContent = layer.text
					node.style.color = layer.color || '#fff'
					node.style.background = 'none'
					node.style.font = '700 ' + (layer.size || 28) + 'px system-ui, sans-serif'
					node.style.whiteSpace = 'nowrap'
					node.style.lineHeight = '1'
				}
				item.node = node
				comp.append(node)
			})
		var play = el('button', {type: 'button', class: 'primary', text: '▶ Play'})
		var loop = el('input', {type: 'checkbox'})
		var range = el('input', {
			type: 'range',
			min: '0',
			max: String(duration),
			step: '10',
			value: '0',
			'aria-label': 'Playhead',
		})
		var output = el('output', {text: '0.00s / ' + (duration / 1000).toFixed(2) + 's'})
		var bar = el('div', {class: 'scrub'}, [
			play,
			range,
			output,
			el('label', {}, [loop, document.createTextNode(' Loop')]),
		])
		root.classList.add('demo')
		root.append(
			el('header', {}, [
				el('b', {text: root.dataset.title || 'Try it'}),
				document.createTextNode(' · press Play, or drag the playhead'),
			]),
			stage,
			bar,
		)
		if (config.code) {
			var open = el('a', {
				class: 'button',
				href: EDITOR_PAGE + '#' + encodeCode(config.code),
				target: '_blank',
				rel: 'noopener',
				text: 'Open this in the editor',
			})
			open.style.cssText =
				'display:inline-flex;align-items:center;margin-top:12px;height:28px;padding:0 10px;border-radius:6px;background:var(--accent);color:#fff;font-size:13px;text-decoration:none'
			root.append(open)
		}

		function value(item, prop, time) {
			var track = item.tracks[prop]
			var base = item.layer[prop]
			if (base === undefined) base = prop === 'scale' || prop === 'opacity' ? 1 : 0
			if (!track || !track.length) return base
			if (time <= track[0].t) return track[0].v
			for (var i = 1; i < track.length; i++) {
				if (time <= track[i].t) {
					var a = track[i - 1]
					var b = track[i]
					// As in the editor, the easing belongs to the keyframe the segment leaves.
					return a.v + (b.v - a.v) * a.ease((time - a.t) / (b.t - a.t))
				}
			}
			return track[track.length - 1].v
		}
		function fit() {
			comp.style.transform = 'scale(' + stage.clientWidth / COMP.width + ')'
			stage.style.height = (stage.clientWidth * COMP.height) / COMP.width + 'px'
		}
		function draw(time) {
			layers.forEach(function (item) {
				var x = value(item, 'x', time)
				var y = value(item, 'y', time)
				var scale = value(item, 'scale', time)
				var rotation = value(item, 'rotation', time)
				item.node.style.transform =
					'translate(' + x + 'px,' + y + 'px) rotate(' + rotation + 'deg) scale(' + scale + ')'
				item.node.style.opacity = value(item, 'opacity', time)
			})
			range.value = time
			output.textContent = (time / 1000).toFixed(2) + 's / ' + (duration / 1000).toFixed(2) + 's'
		}
		var time = 0
		var playing = false
		var last = 0
		function tick(now) {
			if (!playing) return
			time += now - last
			last = now
			if (time >= duration) {
				if (loop.checked) time %= duration
				else {
					time = duration
					stop()
				}
			}
			draw(time)
			if (playing) requestAnimationFrame(tick)
		}
		function stop() {
			playing = false
			play.textContent = '▶ Play'
		}
		play.addEventListener('click', function () {
			if (playing) return stop()
			if (time >= duration) time = 0
			playing = true
			play.textContent = '❚❚ Pause'
			last = performance.now()
			requestAnimationFrame(tick)
		})
		range.addEventListener('input', function () {
			stop()
			time = +range.value
			draw(time)
		})
		if ('ResizeObserver' in window) new ResizeObserver(fit).observe(stage)
		fit()
		draw(config.start || 0)
		time = config.start || 0
		// Stop animating when it is not on the screen.
		if ('IntersectionObserver' in window)
			new IntersectionObserver(function (entries) {
				if (!entries[0].isIntersecting && playing) stop()
			}).observe(root)
	}

	// ----- Diagrams: a ```mermaid block is drawn by Mermaid (https://mermaid.js.org). -----
	// Mermaid is large, so it is read only by a page that has a diagram, and once. It is not
	// served by this project: it is read from the jsDelivr CDN, a third party, at the exact
	// version of the `mermaid` devDependency (test/model.test.mjs checks it, and the `integrity`).
	// Without the network a diagram shows its source instead.
	var MERMAID = {
		src: 'https://cdn.jsdelivr.net/npm/mermaid@12.4.1/dist/mermaid.min.js',
		integrity: 'sha384-z0cuOi4jvuyyFKlaE/uufTDT1IuX+FasUgwIYWcQpTQbzihEruzZs4waB7YMxREO',
		crossorigin: 'anonymous',
	}
	var mermaidReady = null
	var diagramCount = 0
	function loadMermaid() {
		if (!mermaidReady)
			mermaidReady = new Promise(function (resolve, reject) {
				var script = el('script', MERMAID)
				script.onload = function () {
					if (window.mermaid) resolve(window.mermaid)
					else reject(new Error('Mermaid did not load.'))
				}
				script.onerror = function () {
					// The next diagram asks again: the network may be back by then.
					mermaidReady = null
					script.remove()
					reject(new Error('Mermaid did not load.'))
				}
				document.head.append(script)
			})
		return mermaidReady
	}
	function drawDiagram(figure) {
		var source = figure.dataset.source
		return loadMermaid()
			.then(function (mermaid) {
				mermaid.initialize({
					startOnLoad: false,
					securityLevel: 'strict',
					theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'neutral',
					fontFamily: getComputedStyle(document.body).fontFamily,
				})
				return mermaid.render('docs-diagram-' + ++diagramCount, source)
			})
			.then(function (drawn) {
				// A page that was left while Mermaid loaded has no figure to fill.
				if (!figure.isConnected || figure.dataset.source !== source) return
				figure.innerHTML = drawn.svg
				figure.classList.remove('loading', 'failed')
			})
			.catch(function () {
				// The source of a diagram can still be read.
				figure.textContent = ''
				figure.append(el('pre', {text: source}))
				figure.classList.remove('loading')
				figure.classList.add('failed')
			})
	}
	function diagrams() {
		document.querySelectorAll('.markdown-section pre[data-lang="mermaid"]').forEach(function (pre) {
			var figure = el('figure', {class: 'diagram loading', text: 'Drawing the diagram…'})
			figure.dataset.source = pre.textContent.replace(/\n$/, '')
			pre.replaceWith(figure)
			drawDiagram(figure)
		})
	}
	function redrawDiagrams() {
		document.querySelectorAll('.markdown-section figure.diagram').forEach(drawDiagram)
	}

	// ----- Code: Copy, and open a whole timeline in the editor. -----
	function examples() {
		document.querySelectorAll('.markdown-section pre[data-lang]').forEach(function (pre) {
			if (pre.dataset.tools) return
			pre.dataset.tools = '1'
			var code = pre.textContent.replace(/\n$/, '') + '\n'
			var copy = el('button', {type: 'button', text: 'Copy'})
			copy.addEventListener('click', function () {
				navigator.clipboard.writeText(code).then(
					function () {
						copy.textContent = 'Copied'
						setTimeout(function () {
							copy.textContent = 'Copy'
						}, 1200)
					},
					function () {
						copy.textContent = 'Press Ctrl+C'
					},
				)
			})
			var tools = el('span', {class: 'pre-tools'}, [copy])
			if (/export const timeline\b/.test(code) && /export const layers\b/.test(code))
				tools.append(
					el('a', {
						href: EDITOR_PAGE + '#' + encodeCode(code),
						target: '_blank',
						rel: 'noopener',
						text: 'Open in editor',
					}),
				)
			pre.append(tools)
		})
	}

	// ----- The theme choice, in the sidebar. -----
	function chooser() {
		if (document.getElementById('docs-theme')) return
		var sidebar = document.querySelector('.sidebar')
		if (!sidebar) return
		var select = el(
			'select',
			{id: 'docs-theme', 'aria-label': 'Theme', title: 'Shared with the editor. System follows your device.'},
			[
				el('option', {value: 'system', text: 'System'}),
				el('option', {value: 'light', text: 'Light'}),
				el('option', {value: 'dark', text: 'Dark'}),
			],
		)
		select.value = theme() || 'system'
		select.addEventListener('change', function () {
			try {
				if (select.value === 'system') localStorage.removeItem(KEY)
				else localStorage.setItem(KEY, select.value)
			} catch (error) {}
			show()
		})
		var editor = el('a', {class: 'open-editor', href: EDITOR_PAGE, text: 'Open the editor'})
		var tools = el('div', {class: 'docs-tools'}, [editor, select])
		sidebar.prepend(tools)
		versions(tools, select)
	}

	// ----- The version of these docs, and the way to the docs of the other releases. -----
	// The published site says which release it is (version.json, beside the editor) and
	// which releases there are (versions.json, at the root of the site): each release is
	// kept whole, its docs with its editor, under v/<version>/. Docs that are read from
	// the repository have neither file, and no version to choose.
	function versions(tools, before) {
		function json(url) {
			return fetch(url).then(function (response) {
				return response.ok ? response.json() : null
			})
		}
		json(EDITOR + 'version.json')
			.then(function (own) {
				if (!own || typeof own.version !== 'string') return
				var root = EDITOR + (typeof own.root === 'string' ? own.root : './')
				return json(root + 'versions.json').then(function (all) {
					var list = all && Array.isArray(all.versions) ? all.versions.filter(isVersion) : []
					if (list.indexOf(own.version) < 0) list.unshift(own.version)
					var latest = all && isVersion(all.latest) ? all.latest : list[0]
					var select = el(
						'select',
						{
							id: 'docs-version',
							'aria-label': 'Version',
							title: 'The release these docs, and their editor, belong to.',
						},
						list.map(function (version) {
							return el('option', {value: version, text: 'v' + version + (version === latest ? ' (latest)' : '')})
						}),
					)
					select.value = own.version
					select.addEventListener('change', function () {
						// The same page, in the docs of that release.
						var folder = select.value === latest ? '' : 'v/' + select.value + '/'
						location.href = root + folder + 'docs/index.html' + location.hash
					})
					tools.insertBefore(select, before)
				})
			})
			.catch(function () {})
	}
	function isVersion(value) {
		return typeof value === 'string' && /^\d+\.\d+\.\d+$/.test(value)
	}

	// ----- The real editor, in the page. -----
	// <div data-editor="timeline" data-width="1200" data-height="360" data-title="…" …></div>
	// Attributes: data-editor (the part to show: window, stage, properties, curve, timeline, transport, code, menu),
	// data-width/data-height (the size it is laid out at, in px: it is scaled down to fit the page),
	// data-select, data-prop, data-key, data-seek, data-play, data-menu, data-sub, data-do
	// (see src/embed.ts), and data-code (code of a timeline to open as a shared link, which asks first).
	var PARAMS = ['select', 'prop', 'key', 'seek', 'play', 'menu', 'sub', 'do']
	function editorDemo(root) {
		var view = root.dataset.editor
		var W = +root.dataset.width || 1200
		var H = +root.dataset.height || 600
		var query = ['embed=' + encodeURIComponent(view)]
		PARAMS.forEach(function (name) {
			if (root.hasAttribute('data-' + name))
				query.push(name + '=' + encodeURIComponent(root.getAttribute('data-' + name)))
		})
		var hash = root.dataset.code ? '#' + encodeCode(root.dataset.code) : ''
		var src = EDITOR + 'index.html?' + query.join('&') + hash

		var note = el('p', {class: 'loading', text: 'Loading the editor…'})
		var frame = el('div', {class: 'frame'}, [note])
		var reset = el('button', {type: 'button', text: 'Reset', title: 'Start this example again'})
		var full = el('a', {href: EDITOR_PAGE + hash, target: '_blank', rel: 'noopener', text: 'Open the full editor'})
		root.classList.add('demo', 'embed')
		root.append(
			el('header', {}, [
				el('b', {text: root.dataset.title || 'The editor'}),
				document.createTextNode(' · this is the real editor: try it'),
				el('span', {class: 'spacer'}),
				reset,
				full,
			]),
			frame,
		)

		var iframe = null
		function fit() {
			// Never wider than it is laid out: a narrow part, such as the curve tool, keeps its size.
			// The border of the frame is around the editor, not over it.
			var border = frame.offsetWidth - frame.clientWidth
			frame.style.maxWidth = W + border + 'px'
			var scale = Math.min(1, frame.clientWidth / W)
			frame.style.height = H * scale + border + 'px'
			if (iframe) iframe.style.transform = 'scale(' + scale + ')'
		}
		function load() {
			if (iframe) iframe.remove()
			iframe = el('iframe', {title: root.dataset.title || 'The timeline editor', src: src, width: W, height: H})
			iframe.style.width = W + 'px'
			iframe.style.height = H + 'px'
			// The note is under the editor, but the spinner Docsify draws with it is over it.
			iframe.addEventListener('load', function () {
				note.remove()
			})
			frame.append(iframe)
			fit()
		}
		reset.addEventListener('click', load)
		if ('ResizeObserver' in window) new ResizeObserver(fit).observe(frame)
		fit()
		// Only an editor that is near the screen is started: each one is a whole editor.
		if ('IntersectionObserver' in window) {
			var seen = new IntersectionObserver(
				function (entries) {
					if (!entries[0].isIntersecting) return
					seen.disconnect()
					load()
				},
				{rootMargin: '300px'},
			)
			seen.observe(root)
		} else load()
	}

	// ----- Live code: a timeline's code to change, under the stage it draws. -----
	// <div data-live data-title="…"></div> followed by a ```js block: the code of that block.
	// <div data-live data-template="black-hole"></div>: the code of a premade template (File › Premade templates).
	// It is the real editor (see editorDemo), showing its stage, its playback bar and its code panel,
	// at the size of the page and not scaled: code has to be read.
	// Attributes: data-live (`live`, the default, or `player`: the stage and the playback bar, with no code),
	// data-height (px, of live code: 640 without it), data-template (the name of a template's file),
	// and data-select, data-prop, data-key, data-seek, data-play (see src/embed.js).
	//
	// What the reader changes in the code is kept in this browser (localStorage), for each example
	// of each page, and is there again when the page is opened again. Reset forgets it. The editor
	// in the frame keeps nothing itself: it says what its code is now, and this page keeps it.
	var LIVE_PARAMS = ['select', 'prop', 'key', 'seek', 'play']
	var LIVE_KEY = 'tweenjs-timeline-docs-live:'
	function slugOf(name) {
		return name
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-|-$/g, '')
	}
	// Tells one text from another, in a few characters: kept code belongs to the code it was made from.
	function mark(text) {
		var hash = 5381
		for (var i = 0; i < text.length; i++) hash = ((hash * 33) ^ text.charCodeAt(i)) >>> 0
		return text.length + '.' + hash.toString(36)
	}
	function liveDemo(root) {
		var view = root.dataset.live === 'player' ? 'player' : 'live'
		var template = root.dataset.template || ''
		// The code of the block that follows: it stays in the page, as text, and can be shown instead.
		var source = !template && root.nextElementSibling
		if (source && !source.matches('pre[data-lang]')) source = null
		// The text of its code alone: the block also holds its tools (Copy, Open in editor) by now.
		var code = source ? (source.querySelector('code') || source).textContent.replace(/\n$/, '') + '\n' : ''
		if (!template && !source) return
		var title = root.dataset.title || 'Live code'

		// ----- What the reader made of the code, kept in this browser. -----
		// Only code can be changed here, so a player keeps nothing. Kept code is of one example of one
		// page, and of the code that example had: when the docs change the example, it starts anew.
		var page = (location.hash.replace(/^#\/?/, '').split('?')[0] || 'README').replace(/\.md$/, '')
		var key = LIVE_KEY + page + ':' + slugOf(title)
		var from = template ? 'template:' + template : mark(code)
		function kept() {
			if (view === 'player') return null
			try {
				var saved = JSON.parse(localStorage.getItem(key) || 'null')
				return saved && saved.from === from && typeof saved.code === 'string' ? saved.code : null
			} catch (error) {
				return null
			}
		}
		function keep(text) {
			try {
				if (text === null) localStorage.removeItem(key)
				else localStorage.setItem(key, JSON.stringify({from: from, code: text}))
			} catch (error) {
				// No storage, or no room in it: the example works, and forgets.
			}
		}
		// The code this example starts from: a template's is not known before the editor has read it.
		var first = source ? code : null
		// The code the editor is given, and has now.
		var given = kept()
		var now = given !== null ? given : code

		function address() {
			// A template that was changed is code by now.
			var start = template && given === null ? 'template=' + encodeURIComponent(template) : 'code=parent'
			var query = ['embed=' + view, start]
			LIVE_PARAMS.forEach(function (name) {
				if (root.hasAttribute('data-' + name))
					query.push(name + '=' + encodeURIComponent(root.getAttribute('data-' + name)))
			})
			return EDITOR + 'index.html?' + query.join('&')
		}
		// The editor itself, with this example as it is now: a template by its name, code as a link that asks first.
		function fullAddress() {
			if (template && given === null) return EDITOR_PAGE + '?template=' + encodeURIComponent(template)
			return EDITOR_PAGE + '#' + encodeCode(now)
		}

		var note = el('p', {class: 'loading', text: 'Loading the editor…'})
		var frame = el('div', {class: 'frame'}, [note])
		var reset = el('button', {type: 'button', text: 'Reset'})
		var full = el('a', {class: 'button', target: '_blank', rel: 'noopener', text: 'Open in editor'})
		var changed = el('span', {class: 'kept', text: 'Your changes are kept in this browser'})
		var header = el('header', {}, [
			el('b', {text: title}),
			document.createTextNode(view === 'player' ? ' · press Play' : ' · change the code: the stage follows'),
			el('span', {class: 'spacer'}),
		])
		if (source) {
			// The same code as text: to read it whole, or when the editor cannot be shown.
			var asText = el('button', {type: 'button', text: 'Show as text', 'aria-pressed': 'false'})
			asText.addEventListener('click', function () {
				var text = root.classList.toggle('as-text')
				asText.textContent = text ? 'Show live' : 'Show as text'
				asText.setAttribute('aria-pressed', String(text))
				if (!text && !iframe) load()
			})
			header.append(asText)
			source.classList.add('live-source')
		}
		header.append(reset, full)
		root.classList.add('demo', 'embed', 'live')
		root.append(header, frame)
		if (view !== 'player') root.append(changed)
		function show() {
			full.href = fullAddress()
			changed.hidden = given === null
			reset.title = given === null ? 'Start this example again' : 'Start this example again, and forget your changes'
		}
		show()

		var iframe = null
		function fit() {
			var width = frame.clientWidth
			if (!width) return
			var border = frame.offsetWidth - width
			var height
			// The stage is 16:9; under it the playback bar and the space around them.
			if (view === 'player') height = Math.round((width * 9) / 16) + 64
			else height = +root.dataset.height || 640
			frame.style.height = height + border + 'px'
		}
		function unload() {
			if (iframe) iframe.remove()
			iframe = null
			frame.prepend(note)
		}
		function load() {
			unload()
			iframe = el('iframe', {title: title, src: address()})
			iframe.addEventListener('load', function () {
				note.remove()
			})
			frame.append(iframe)
			fit()
		}
		// What the editor of this example says (src/state.js). No other frame is listened to.
		function onMessage(event) {
			// The page was left: its examples are gone.
			if (!root.isConnected) return removeEventListener('message', onMessage)
			var data = event.data
			if (!iframe || event.source !== iframe.contentWindow || !data) return
			if (data.type === 'timeline-ready') {
				// It asks for its code once it has started. A page that is a file has no origin to name.
				iframe.contentWindow.postMessage({type: 'timeline-code', code: now}, FILE ? '*' : location.origin)
			} else if (data.type === 'timeline-changed' && typeof data.code === 'string' && view !== 'player') {
				// Its code, each time it is code that works. The first is what a template starts from.
				if (first === null && given === null) first = data.code
				now = data.code
				given = now === first ? null : now
				keep(given)
				show()
			}
		}
		addEventListener('message', onMessage)
		reset.addEventListener('click', function () {
			keep(null)
			given = null
			now = code
			show()
			load()
		})
		if ('ResizeObserver' in window) new ResizeObserver(fit).observe(frame)
		fit()
		// Only an editor that is near the screen is started: each one is a whole editor.
		// A player that is far from the screen again is stopped: a page may have one for every template.
		if ('IntersectionObserver' in window) {
			new IntersectionObserver(
				function (entries) {
					var near = entries[entries.length - 1].isIntersecting
					if (near && !iframe && !root.classList.contains('as-text')) load()
					else if (!near && iframe && view === 'player') unload()
				},
				{rootMargin: view === 'player' ? '600px' : '300px'},
			).observe(root)
		} else load()
	}

	function plugin(hook) {
		hook.doneEach(function () {
			chooser()
			// Before the code blocks get their tools: a diagram is not code to copy.
			diagrams()
			examples()
			document.querySelectorAll('.markdown-section [data-easing]').forEach(function (root) {
				if (root.dataset.ready) return
				root.dataset.ready = '1'
				easingDemo(root)
			})
			document.querySelectorAll('.markdown-section [data-editor]').forEach(function (root) {
				if (root.dataset.ready) return
				root.dataset.ready = '1'
				editorDemo(root)
			})
			document.querySelectorAll('.markdown-section [data-live]').forEach(function (root) {
				if (root.dataset.ready) return
				root.dataset.ready = '1'
				liveDemo(root)
			})
			document.querySelectorAll('.markdown-section [data-timeline]').forEach(function (root) {
				if (root.dataset.ready) return
				root.dataset.ready = '1'
				timelineDemo(root)
			})
		})
	}
	window.$docsify = window.$docsify || {}
	window.$docsify.plugins = [plugin].concat(window.$docsify.plugins || [])
})()
