// Smoke tests that the editor's plain ES modules load in a real browser with
// no build step. Run with `bun run test-web` (needs Playwright's Chromium).
import {generateCode, normalizeDoc, parseCode} from '../../src/model/compiler.js'
import {demo} from '../../src/model/demo.js'

describe('plain ES modules', () => {
	it('loads the model from source', () => {
		if (typeof generateCode !== 'function') throw new Error('generateCode did not load')
		if (typeof demo !== 'function') throw new Error('demo did not load')
	})

	it('round-trips the demo timeline through code', () => {
		const doc = normalizeDoc(demo())
		const code = generateCode(doc)
		const back = parseCode(code)
		if (back.warnings.length) throw new Error('warnings: ' + back.warnings.join('; '))
		if (generateCode(back.doc) !== code) throw new Error('code changed in the round trip')
		if (back.doc.duration !== doc.duration) throw new Error('duration changed in the round trip')
	})
})
