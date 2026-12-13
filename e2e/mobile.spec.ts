import {expect, test, type Page} from '@playwright/test'
import {existsSync} from 'node:fs'
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'

// A phone and a tablet (src/form.js): no menu bar, the tabs pick the panel, and fingers edit.

async function open(page: Page) {
	await page.goto('index.html')
	await page.locator('#transport #play').waitFor()
	// The demo plays when it opens: nothing is edited while it does.
	if (await page.locator('#pause').isVisible()) await page.locator('#pause').click()
}

test.describe('phone', () => {
	test.use({viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true})

	test('has no menu bar, and tabs that pick the panel', async ({page}) => {
		await open(page)
		await expect(page.locator('html')).toHaveAttribute('data-form', 'phone')
		await expect(page.locator('timeline-menu')).toBeHidden()
		await expect(page.locator('#timeline')).toBeVisible()
		await expect(page.locator('#inspector')).toBeHidden()

		await page.locator('#tabs [data-panel="properties"]').tap()
		await expect(page.locator('#inspector')).toBeVisible()
		await expect(page.locator('#timeline')).toBeHidden()

		await page.locator('#tabs [data-panel="code"]').tap()
		await expect(page.locator('#code-panel')).toBeVisible()
		// Nothing is wider than the window.
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
	})

	test('the menu button opens the menus as a sheet', async ({page}) => {
		await open(page)
		await page.locator('#more').tap()
		await expect(page.locator('#sheet')).toBeVisible()
		await page.locator('#sheet [data-sheet-action="create"]').tap()
		await expect(page.locator('#sheet')).toBeHidden()
		await expect(page.locator('.row.layer')).toHaveCount(0)
		await page.locator('#undo').tap()
		await expect(page.locator('.row.layer')).not.toHaveCount(0)

		// A submenu of the menu bar is one item here: it lists the premade templates in a dialog.
		await page.locator('#more').tap()
		await page.locator('#sheet [data-sheet-action="premade"]').tap()
		await expect(page.locator('#dialog button.template')).toHaveCount(9)
		await page.locator('#dialog button.template', {hasText: 'Double helix'}).tap()
		await expect(page.locator('.row.layer')).toHaveCount(42)
	})

	test('two taps on a lane add a keyframe, and it can be deleted', async ({page}) => {
		await open(page)
		const lane = page.locator('.row.prop[data-prop="x"] .lane').first()
		await expect(lane.locator('.keyframe')).toHaveCount(0)
		const box = (await lane.boundingBox())!
		await page.touchscreen.tap(box.x + 120, box.y + box.height / 2)
		await page.touchscreen.tap(box.x + 120, box.y + box.height / 2)
		await expect(lane.locator('.keyframe')).toHaveCount(1)

		await page.locator('#tabs [data-panel="properties"]').tap()
		await page.locator('#remove-keyframe').tap()
		await page.locator('#tabs [data-panel="timeline"]').tap()
		await expect(lane.locator('.keyframe')).toHaveCount(0)
	})
})

test.describe('tablet', () => {
	test.use({viewport: {width: 820, height: 1180}, hasTouch: true})

	test('shows the timeline with Properties or Code beside the stage', async ({page}) => {
		await open(page)
		await expect(page.locator('html')).toHaveAttribute('data-form', 'tablet')
		await expect(page.locator('timeline-menu')).toBeHidden()
		await expect(page.locator('#timeline')).toBeVisible()
		await expect(page.locator('#inspector')).toBeVisible()
		await page.locator('#tabs [data-panel="code"]').tap()
		await expect(page.locator('#code-panel')).toBeVisible()
		await expect(page.locator('#inspector')).toBeHidden()
	})
})

test('can be installed: a manifest and a service worker', async ({page}) => {
	await page.goto('index.html')
	const href = await page.locator('link[rel="manifest"]').getAttribute('href')
	const manifest = JSON.parse(await readFile(join('site', href!), 'utf8'))
	expect(manifest.display).toBe('standalone')
	for (const icon of manifest.icons) expect(existsSync(join('site', icon.src))).toBe(true)
	expect(existsSync('site/sw.js')).toBe(true)
})
