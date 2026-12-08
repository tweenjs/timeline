// For type checking only, not part of the pack. The editor's code format imports
// its two curve helpers from the tween.js package, and the editor supplies them
// when it runs the code (see src/model/compiler.js).
import '@tweenjs/tween.js'

declare module '@tweenjs/tween.js' {
	/** A CSS `cubic-bezier()` easing. */
	export function cubicBezier(x1: number, y1: number, x2: number, y2: number): (amount: number) => number
	/** The easing of a curve drawn with the curve tool: one `[x, y, inX, inY, outX, outY]` per node. */
	export function curveEasing(nodes: number[][]): (amount: number) => number
}
