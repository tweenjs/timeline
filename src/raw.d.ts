// Temporary: scene sources are loaded with Vite's `?raw` suffix until the
// no-build switch inlines them (plain ESM has no `?raw`).
declare module '*?raw' {
	const content: string
	export default content
}
