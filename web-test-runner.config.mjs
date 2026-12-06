// In-browser unit tests for plain ES modules (no build): `bun run test-web`.
// Runs test/web/**/*.test.js in Chromium (via the repo's Playwright install)
// with mocha globals and node-style bare imports resolved.
import {playwrightLauncher} from '@web/test-runner-playwright'

export default {
	files: ['test/web/**/*.test.js'],
	nodeResolve: true,
	browsers: [playwrightLauncher({product: 'chromium'})],
}
