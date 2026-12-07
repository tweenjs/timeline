// Draws the app icons (src/icons/*.png) from src/icons/icon.svg, with the
// browser the tests use. Run it after the drawing changes: `bun run icons`.
import {readFile} from 'node:fs/promises'
import {chromium} from '@playwright/test'

const svg = await readFile('src/icons/icon.svg', 'utf8')
// A maskable icon is cut to a shape by the system: the drawing fills the square, smaller, with no corners of its own.
const full = svg.replace('rx="112"', 'rx="0"')
const page = (drawing, scale) => `<!doctype html>
<body style="margin:0;background:#111113">
	<div style="width:100vw;height:100vh;display:grid;place-items:center">
		<div style="width:${scale * 100}%;height:${scale * 100}%">${drawing}</div>
	</div>
</body>`

const icons = [
	{file: 'icon-192.png', size: 192, html: page(svg, 1), clear: true},
	{file: 'icon-512.png', size: 512, html: page(svg, 1), clear: true},
	{file: 'maskable-512.png', size: 512, html: page(full, 0.8)},
	// iOS rounds the corners itself, and shows black where an icon is clear.
	{file: 'apple-touch-icon.png', size: 180, html: page(full, 0.9)},
]

const browser = await chromium.launch()
for (const icon of icons) {
	const tab = await browser.newPage({viewport: {width: icon.size, height: icon.size}})
	await tab.setContent(icon.clear ? icon.html.replace('background:#111113', 'background:transparent') : icon.html)
	await tab.screenshot({path: 'src/icons/' + icon.file, omitBackground: !!icon.clear})
	await tab.close()
	console.log('drew src/icons/' + icon.file)
}
await browser.close()
