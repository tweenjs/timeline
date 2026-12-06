// Model tests: the compiler and the demo document, without a browser.
// Run with `npm run test-model`. Vite loads the TypeScript modules.
import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createServer} from 'vite'

const server = await createServer({server: {middlewareMode: true}, appType: 'custom', logLevel: 'error'})
const load = path => server.ssrLoadModule(path)

const {generateCode, parseCode, normalizeDoc} = await load('/src/model/compiler.ts')
const {demo} = await load('/src/model/demo.ts')
const {fitCurveNodes, nodesToPath, pathToNodes, easingByName, curvePresets} = await load('/src/model/curveTools.ts')
const {curveEasing, cubicBezier} = await load('/src/model/easingCurve.js')
const {encodeDoc, decodeDoc, encodeCode, decodeCode} = await load('/src/model/share.ts')

test.after(() => server.close())

const all = {Demo: demo}

test('cubicBezier matches CSS ease', () => {
	assert.equal(cubicBezier(0.25, 0.1, 0.25, 1)(0.5).toFixed(4), '0.8024')
})

test('built-in easings trace into curves within tolerance', () => {
	for (const [name, easing] of easingByName) {
		const fitted = curveEasing(fitCurveNodes(easing))
		let error = 0
		for (let i = 0; i <= 200; i++) error = Math.max(error, Math.abs(fitted(i / 200) - easing(i / 200)))
		// Circular has vertical tangents, where a small x error is a large y error.
		assert.ok(error < (name.startsWith('Circular') ? 0.06 : 0.012), `${name}: ${error}`)
	}
})

test('curves survive the trip through SVG path data', () => {
	for (const [name, make] of Object.entries(curvePresets)) {
		const nodes = make()
		const back = pathToNodes(nodesToPath(nodes))
		const a = curveEasing(nodes)
		const b = curveEasing(back)
		for (let i = 0; i <= 50; i++) assert.ok(Math.abs(a(i / 50) - b(i / 50)) < 0.002, name)
	}
	assert.equal(nodesToPath(curvePresets.Ease()), 'M0,100 C25,90 25,0 100,0')
	assert.throws(() => pathToNodes('M0,100 A5,5 0 0 1 100,0'), /not supported/)
})

for (const [name, make] of Object.entries(all)) {
	test(`${name}: timeline -> code -> timeline is lossless`, () => {
		const doc = make()
		const code = generateCode(doc)
		const {doc: back, warnings} = parseCode(code)
		assert.deepEqual(warnings, [])
		assert.equal(generateCode(back), code)
		assert.equal(back.duration, doc.duration)
		// Curves are written with three decimals, and read back with the float noise of that.
		const tracks = from =>
			JSON.stringify(
				from.layers.map(layer => layer.tracks),
				(_, v) => (typeof v === 'number' ? +v.toFixed(3) : v),
			)
		assert.equal(tracks(back), tracks(normalizeDoc(doc)))
	})
}

test('tween.js code may be written freely', () => {
	const {doc, warnings} = parseCode(`
		const box = {x: 0}
		const dot = {x: 5, name: 'Dot'}
		export const layers = [box, dot]
		const inner = new Timeline()
			.add(new Tween(dot).to({x: 50}, 200).delay(100))
			.add(new Tween(dot).to({y: 9}, 300).easing(k => k * k * k))
		const timeline = new Timeline()
		for (let i = 0; i < 3; i++) timeline.add(new Tween(box).to({x: (i + 1) * 100}, 500).easing(Easing.Back.Out).onUpdate(() => {}))
		timeline.addLabel('late', 2000).add(inner, 'late')
		export default timeline
	`)
	assert.equal(warnings.length, 2)
	assert.deepEqual(
		doc.layers[0].tracks.x.map(k => [k.t, k.v]),
		[
			[0, 0],
			[500, 100],
			[1000, 200],
			[1500, 300],
		],
	)
	assert.deepEqual(
		doc.layers[1].tracks.x.map(k => [k.t, k.v]),
		[
			[2100, 5],
			[2300, 50],
		],
	)
	assert.equal(doc.layers[1].tracks.y[0].ease.type, 'curve')
	assert.equal(doc.duration, 2600)
})

test('code the editor cannot show is refused', () => {
	const refuse = (code, message) => assert.throws(() => parseCode(code), message)
	refuse('const layers = []; const timeline = new Timeline().add(new Tween({}).to({x: 1}))', /not in `layers`/)
	refuse(
		'const o = {}; const layers = [o]; const timeline = new Timeline().add(new Tween(o).to({x: 1}), {repeat: 2})',
		/not supported/,
	)
	refuse(
		'const o = {}; const layers = [o]; const timeline = new Timeline().add(new Tween(o).to({x: 1}), 0).add(new Tween(o).to({x: 1}), 500)',
		/may not overlap/,
	)
	refuse('const layers = [', SyntaxError)
})

test('untrusted documents are rebuilt field by field', () => {
	const doc = normalizeDoc({
		duration: 'long',
		extra: 1,
		layers: [
			{
				name: 5,
				color: 'url(https://example.com/x)',
				shape: 'star',
				width: -4,
				tracks: {
					x: [
						{t: 500, v: 1, ease: {type: 'preset', name: 'Nope'}},
						{t: 500, v: 2},
						{t: 'a', v: 3},
						{t: 100, v: 4, ease: {type: 'curve', nodes: [{x: 0}, {x: 1}]}},
					],
				},
			},
			null,
		],
	})
	assert.equal(doc.duration, 1000)
	assert.equal(doc.layers.length, 2)
	assert.equal(doc.layers[0].name, 'Layer 1')
	assert.equal(doc.layers[0].shape, 'rect')
	assert.match(doc.layers[0].color, /^#/)
	assert.equal(doc.layers[0].width, 80)
	assert.deepEqual(
		doc.layers[0].tracks.x.map(k => [k.t, k.v, k.ease.name]),
		[
			[100, 4, 'Linear.None'],
			[500, 1, 'Linear.None'],
		],
	)
	assert.throws(() => normalizeDoc({layers: 'no'}), /not a timeline/)
})

test('a shared link decodes to the same timeline', async () => {
	for (const make of Object.values(all)) {
		const doc = normalizeDoc(make())
		assert.deepEqual(await decodeDoc(await encodeDoc(doc)), doc)
	}
	await assert.rejects(decodeDoc('zNotATimeline'))
})

test('a rectangle keeps its corner radius, and a text its alignment', () => {
	const doc = normalizeDoc({
		duration: 1000,
		layers: [
			{name: 'Pill', shape: 'rect', radius: 20},
			{name: 'Plain', shape: 'rect', radius: 6},
			{name: 'Label', shape: 'text', align: 'left', radius: 9},
			{name: 'Dot', shape: 'circle', radius: 3, align: 'right'},
			{name: 'Odd', shape: 'text', align: 'justify'},
		],
	})
	// Only what differs from the usual is kept, and only on the shape it belongs to.
	assert.deepEqual(
		doc.layers.map(layer => [layer.radius, layer.align]),
		[
			[20, undefined],
			[undefined, undefined],
			[undefined, 'left'],
			[undefined, undefined],
			[undefined, undefined],
		],
	)
	const code = generateCode(doc)
	assert.match(code, /name: 'Pill', .*radius: 20/)
	assert.match(code, /name: 'Label', .*align: 'left'/)
	assert.equal(code.match(/radius:|align:/g).length, 2)
	const {doc: back} = parseCode(code)
	assert.deepEqual(
		back.layers.map(layer => [layer.radius, layer.align]),
		doc.layers.map(layer => [layer.radius, layer.align]),
	)
})

test('a shared link is the code in base64', () => {
	for (const make of Object.values(all)) {
		const code = generateCode(make())
		const encoded = encodeCode(code)
		assert.match(encoded, /^[A-Za-z0-9_-]+$/)
		// It is plain base64: anything decodes it.
		assert.equal(Buffer.from(encoded, 'base64url').toString('utf8'), code)
		assert.equal(decodeCode(encoded), code)
		// Standard base64 with padding, escaped or broken over lines, reads the same.
		const standard = Buffer.from(code, 'utf8').toString('base64')
		assert.equal(decodeCode(standard), code)
		assert.equal(decodeCode(encodeURIComponent(standard)), code)
		assert.equal(decodeCode(standard.replace(/(.{76})/g, '$1\n')), code)
	}
	assert.equal(decodeCode(encodeCode('// naïve ✓ 動き 🎬')), '// naïve ✓ 動き 🎬')
	assert.throws(() => decodeCode('not*base64'), /does not hold base64/)
	assert.throws(() => decodeCode('A'), /does not hold base64/)
	assert.throws(() => decodeCode(Buffer.from([0xff, 0xfe]).toString('base64')), /does not hold text/)
})

test('a three.js layer is real code: its scene function and its imports', () => {
	const doc = normalizeDoc({duration: 1000, layers: [{name: 'Hole', shape: 'blackhole'}]})
	const hole = doc.layers.find(layer => layer.shape === 'three')
	const code = generateCode(doc)

	// The code panel holds the scene itself, written with three.js.
	assert.match(code, /^import \* as THREE from 'three'$/m)
	assert.match(code, /^import \{EffectComposer\} from 'three\/addons\/postprocessing\/EffectComposer\.js'$/m)
	assert.match(code, /^function blackHoleScene\(canvas\) \{$/m)
	for (const part of [
		'new THREE.WebGLRenderer(',
		'new THREE.Scene()',
		'new THREE.Mesh(',
		'new THREE.ShaderMaterial(',
	]) {
		assert.ok(code.includes(part), part)
	}
	assert.match(code, /^\tscene: blackHoleScene,$/m)
	assert.ok(hole.scene.source.length > 30_000)

	// Read back, the layer has the same function, to the letter, and the same imports.
	const {doc: back} = parseCode(code)
	assert.deepEqual(back.layers.find(layer => layer.shape === 'three').scene, hole.scene)

	// An edit to the function is an edit to the layer.
	const edited = parseCode(code.replace('const starCount = 7000', 'const starCount = 9000')).doc
	assert.ok(edited.layers.find(layer => layer.shape === 'three').scene.source.includes('starCount = 9000'))

	// Two layers with one scene share the function; a scene without a name is given one.
	const two = normalizeDoc({
		duration: 1000,
		layers: [
			{name: 'A', shape: 'three', scene: hole.scene},
			{name: 'B', shape: 'three', scene: hole.scene},
			{
				name: 'Scene 1',
				shape: 'three',
				scene: {imports: ["import * as THREE from 'three'"], source: 'canvas => () => {}'},
			},
		],
	})
	const twoCode = generateCode(two)
	assert.equal(twoCode.match(/^function blackHoleScene\(/gm).length, 1)
	assert.equal(twoCode.match(/^\tscene: blackHoleScene,$/gm).length, 2)
	assert.match(twoCode, /^const scene2 = canvas => \(\) => \{\}$/m)
	assert.equal(generateCode(parseCode(twoCode).doc), twoCode)

	// What the code must be.
	const cube =
		"const a = {name: 'A', shape: 'three', SCENE}\nexport const layers = [a]\nexport const duration = 1000\nexport const timeline = new Timeline()"
	assert.throws(() => parseCode(cube.replace('SCENE', 'x: 1')), /needs `scene`/)
	assert.throws(() => parseCode(cube.replace('SCENE', 'scene(canvas) {}')), /not as a method/)
	assert.throws(
		() =>
			parseCode(
				"import * as THREE from 'three'\nconst box = new THREE.BoxGeometry()\n" +
					cube.replace('SCENE', 'scene: () => {}'),
			),
		/THREE is used outside of a scene function/,
	)
})

test("scenes are code: only this editor's own documents may carry them as data", async () => {
	// The shape the black hole had before scenes were code still opens, as the scene it was.
	const old = normalizeDoc({duration: 1000, layers: [{name: 'Hole', shape: 'blackhole'}]})
	assert.equal(old.layers[0].shape, 'three')
	assert.ok(old.layers[0].scene.source.startsWith('function blackHoleScene('))
	// A three.js layer without a scene, or with one that is not a scene, is a cube.
	for (const scene of [undefined, {source: 1}, {imports: ["import fs from 'node:fs'"], source: 'x => x'}]) {
		assert.ok(
			normalizeDoc({layers: [{shape: 'three', scene}]}).layers[0].scene.source.startsWith('function cubeScene('),
		)
	}
	// A link from before links were code is data from anyone: it may hold the built-in scenes only.
	const own = normalizeDoc({
		layers: [
			{shape: 'three', scene: {imports: ["import * as THREE from 'three'"], source: 'canvas => fetch("/steal")'}},
		],
	})
	assert.ok(own.layers[0].scene.source.includes('steal'))
	await assert.rejects(decodeDoc(await encodeDoc(own)), /Scenes are code/)
	assert.equal(
		(await decodeDoc(await encodeDoc(normalizeDoc({duration: 1000, layers: [{name: 'Hole', shape: 'blackhole'}]}))))
			.layers.length,
		1,
	)
})

test('generated code imports every helper from the package, never from a file', () => {
	for (const name of ['Demo']) {
		const code = generateCode(demo())
		const imports = code.match(/^import .* from .*$/gm) ?? []
		const own = imports.filter(line => line.includes('@tweenjs/tween.js'))
		assert.equal(own.length, 1, name)
		assert.ok(!/from '\.{1,2}\//.test(code), name + ': no relative imports')
	}
	const bezier = generateCode(
		parseCode(
			"import {Timeline, Tween, cubicBezier} from '@tweenjs/tween.js'\nexport const layers = [{name: 'A'}]\nexport const timeline = new Timeline().add(new Tween(layers[0]).to({x: 5}, 400).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 0)",
		).doc,
	)
	assert.match(bezier, /^import \{Easing, cubicBezier, Timeline, Tween\} from '@tweenjs\/tween\.js'$/m)
})
