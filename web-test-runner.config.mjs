// Web Test Runner config for plain-ESM browser unit tests (no build).
// Phase 2: add `@web/test-runner` devDependency, put tests in test/web/**/*.test.js,
// then run with `web-test-runner --config web-test-runner.config.mjs`.
import {defaultReporter} from '@web/test-runner'

export default {
	files: ['test/web/**/*.test.js'],
	nodeResolve: true,
	reporters: [defaultReporter({reportTestResults: true, reportTestProgress: true})],
}
