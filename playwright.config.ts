import {defineConfig, devices} from '@playwright/test'

// E2E_MODE=dev runs against the dev server; the assembled site is tested otherwise.
const dev = process.env.E2E_MODE === 'dev'
const port = dev ? 5173 : 4173

export default defineConfig({
	testDir: 'e2e',
	fullyParallel: true,
	// Software-drawn WebGL and the timing checks of playback are flaky under a crowd of browsers.
	workers: process.env.CI ? 2 : 4,
	forbidOnly: !!process.env.CI,
	reporter: 'list',
	use: {baseURL: `http://localhost:${port}`, trace: 'retain-on-failure'},
	projects: [{name: 'chromium', use: {...devices['Desktop Chrome'], viewport: {width: 1400, height: 900}}}],
	webServer: {
		command: dev ? 'bun run dev' : 'bun run preview',
		port,
		reuseExistingServer: !process.env.CI,
	},
})
