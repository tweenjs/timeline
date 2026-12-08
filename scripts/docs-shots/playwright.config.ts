import {defineConfig, devices} from '@playwright/test'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'

// Makes the pictures of the documentation (public/docs/img). Not part of `npm test`:
// `bun run docs:shots` assembles the site and opens its files, with no web server.
export default defineConfig({
	testDir: '.',
	testMatch: 'docs-shots.spec.ts',
	// WebGL is drawn by software here: one picture at a time.
	workers: 1,
	timeout: 180_000,
	reporter: 'list',
	use: {baseURL: pathToFileURL(resolve(import.meta.dirname, '../../site')).href + '/'},
	projects: [
		{
			name: 'chromium',
			use: {...devices['Desktop Chrome'], viewport: {width: 1400, height: 900}, deviceScaleFactor: 2},
		},
	],
})
