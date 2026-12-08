import {defineConfig, devices} from '@playwright/test'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'

// The assembled site (`bun run assemble`) is tested the way it also has to work:
// opened as files, with no web server.
export default defineConfig({
	testDir: 'e2e',
	fullyParallel: true,
	// Software-drawn WebGL and the timing checks of playback are flaky under a crowd of browsers:
	// one browser for each of the four processors of a runner, and no more.
	workers: 4,
	forbidOnly: !!process.env.CI,
	reporter: 'list',
	use: {baseURL: pathToFileURL(resolve('site')).href + '/', trace: 'retain-on-failure'},
	projects: [{name: 'chromium', use: {...devices['Desktop Chrome'], viewport: {width: 1400, height: 900}}}],
})
