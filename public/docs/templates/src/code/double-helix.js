// Double helix: two strands turning in depth.
// A template for the tween.js timeline editor: it comes in a templates pack (File › Import templates).

import {Easing, cubicBezier, curveEasing, Timeline, Tween} from '@tweenjs/tween.js'

const a01 = {
	name: 'A 01',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 68,
	y: 244,
	scale: 0.9,
	rotation: 0,
	opacity: 0.675,
}
const a02 = {
	name: 'A 02',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 106.769,
	y: 235.426,
	scale: 1.05,
	rotation: 0,
	opacity: 0.838,
}
const a03 = {
	name: 'A 03',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 145.538,
	y: 212,
	scale: 1.16,
	rotation: 0,
	opacity: 0.956,
}
const a04 = {
	name: 'A 04',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 184.308,
	y: 180,
	scale: 1.2,
	rotation: 0,
	opacity: 1,
}
const a05 = {
	name: 'A 05',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 223.077,
	y: 148,
	scale: 1.16,
	rotation: 0,
	opacity: 0.956,
}
const a06 = {
	name: 'A 06',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 261.846,
	y: 124.574,
	scale: 1.05,
	rotation: 0,
	opacity: 0.838,
}
const a07 = {
	name: 'A 07',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 300.615,
	y: 116,
	scale: 0.9,
	rotation: 0,
	opacity: 0.675,
}
const a08 = {
	name: 'A 08',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 339.385,
	y: 124.574,
	scale: 0.75,
	rotation: 0,
	opacity: 0.513,
}
const a09 = {
	name: 'A 09',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 378.154,
	y: 148,
	scale: 0.64,
	rotation: 0,
	opacity: 0.394,
}
const a10 = {
	name: 'A 10',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 416.923,
	y: 180,
	scale: 0.6,
	rotation: 0,
	opacity: 0.35,
}
const a11 = {
	name: 'A 11',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 455.692,
	y: 212,
	scale: 0.64,
	rotation: 0,
	opacity: 0.394,
}
const a12 = {
	name: 'A 12',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 494.462,
	y: 235.426,
	scale: 0.75,
	rotation: 0,
	opacity: 0.512,
}
const a13 = {
	name: 'A 13',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 533.231,
	y: 244,
	scale: 0.9,
	rotation: 0,
	opacity: 0.675,
}
const a14 = {
	name: 'A 14',
	shape: 'circle',
	color: '#4dabf7',
	width: 17,
	height: 17,
	x: 572,
	y: 235.426,
	scale: 1.05,
	rotation: 0,
	opacity: 0.837,
}
const b01 = {
	name: 'B 01',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 68,
	y: 116,
	scale: 0.9,
	rotation: 0,
	opacity: 0.675,
}
const b02 = {
	name: 'B 02',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 106.769,
	y: 124.574,
	scale: 0.75,
	rotation: 0,
	opacity: 0.513,
}
const b03 = {
	name: 'B 03',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 145.538,
	y: 148,
	scale: 0.64,
	rotation: 0,
	opacity: 0.394,
}
const b04 = {
	name: 'B 04',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 184.308,
	y: 180,
	scale: 0.6,
	rotation: 0,
	opacity: 0.35,
}
const b05 = {
	name: 'B 05',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 223.077,
	y: 212,
	scale: 0.64,
	rotation: 0,
	opacity: 0.394,
}
const b06 = {
	name: 'B 06',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 261.846,
	y: 235.426,
	scale: 0.75,
	rotation: 0,
	opacity: 0.512,
}
const b07 = {
	name: 'B 07',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 300.615,
	y: 244,
	scale: 0.9,
	rotation: 0,
	opacity: 0.675,
}
const b08 = {
	name: 'B 08',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 339.385,
	y: 235.426,
	scale: 1.05,
	rotation: 0,
	opacity: 0.837,
}
const b09 = {
	name: 'B 09',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 378.154,
	y: 212,
	scale: 1.16,
	rotation: 0,
	opacity: 0.956,
}
const b10 = {
	name: 'B 10',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 416.923,
	y: 180,
	scale: 1.2,
	rotation: 0,
	opacity: 1,
}
const b11 = {
	name: 'B 11',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 455.692,
	y: 148,
	scale: 1.16,
	rotation: 0,
	opacity: 0.956,
}
const b12 = {
	name: 'B 12',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 494.462,
	y: 124.574,
	scale: 1.05,
	rotation: 0,
	opacity: 0.837,
}
const b13 = {
	name: 'B 13',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 533.231,
	y: 116,
	scale: 0.9,
	rotation: 0,
	opacity: 0.675,
}
const b14 = {
	name: 'B 14',
	shape: 'circle',
	color: '#f783ac',
	width: 17,
	height: 17,
	x: 572,
	y: 124.574,
	scale: 0.75,
	rotation: 0,
	opacity: 0.512,
}
const rung01 = {
	name: 'Rung 01',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 68,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 0.7,
}
const rung02 = {
	name: 'Rung 02',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 106.769,
	y: 180,
	scale: 0.866,
	rotation: 0,
	opacity: 0.7,
}
const rung03 = {
	name: 'Rung 03',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 145.538,
	y: 180,
	scale: 0.5,
	rotation: 0,
	opacity: 0.7,
}
const rung04 = {
	name: 'Rung 04',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 184.308,
	y: 180,
	scale: 0,
	rotation: 0,
	opacity: 0.7,
}
const rung05 = {
	name: 'Rung 05',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 223.077,
	y: 180,
	scale: -0.5,
	rotation: 0,
	opacity: 0.7,
}
const rung06 = {
	name: 'Rung 06',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 261.846,
	y: 180,
	scale: -0.866,
	rotation: 0,
	opacity: 0.7,
}
const rung07 = {
	name: 'Rung 07',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 300.615,
	y: 180,
	scale: -1,
	rotation: 0,
	opacity: 0.7,
}
const rung08 = {
	name: 'Rung 08',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 339.385,
	y: 180,
	scale: -0.866,
	rotation: 0,
	opacity: 0.7,
}
const rung09 = {
	name: 'Rung 09',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 378.154,
	y: 180,
	scale: -0.5,
	rotation: 0,
	opacity: 0.7,
}
const rung10 = {
	name: 'Rung 10',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 416.923,
	y: 180,
	scale: 0,
	rotation: 0,
	opacity: 0.7,
}
const rung11 = {
	name: 'Rung 11',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 455.692,
	y: 180,
	scale: 0.5,
	rotation: 0,
	opacity: 0.7,
}
const rung12 = {
	name: 'Rung 12',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 494.462,
	y: 180,
	scale: 0.866,
	rotation: 0,
	opacity: 0.7,
}
const rung13 = {
	name: 'Rung 13',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 533.231,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 0.7,
}
const rung14 = {
	name: 'Rung 14',
	shape: 'rect',
	color: '#5c6370',
	width: 3,
	height: 128,
	x: 572,
	y: 180,
	scale: 0.866,
	rotation: 0,
	opacity: 0.7,
}

export const layers = [
	a01,
	a02,
	a03,
	a04,
	a05,
	a06,
	a07,
	a08,
	a09,
	a10,
	a11,
	a12,
	a13,
	a14,
	b01,
	b02,
	b03,
	b04,
	b05,
	b06,
	b07,
	b08,
	b09,
	b10,
	b11,
	b12,
	b13,
	b14,
	rung01,
	rung02,
	rung03,
	rung04,
	rung05,
	rung06,
	rung07,
	rung08,
	rung09,
	rung10,
	rung11,
	rung12,
	rung13,
	rung14,
]
export const duration = 4000

export const timeline = new Timeline()
	// A 01
	.add(new Tween(a01).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(a01).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(a01).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(a01).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(a01).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(a01).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(a01).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	.add(new Tween(a01).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 3000)
	// A 02
	.add(new Tween(a02).to({y: 179.966}, 667).easing(cubicBezier(0.333, 0.205, 0.667, 0.594)), 0)
	.add(new Tween(a02).to({scale: 1.2, opacity: 1}, 667).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(a02).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(a02).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(a02).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(a02).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(a02).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(a02).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(a02).to({y: 235.426}, 333).easing(Easing.Sinusoidal.In), 3667)
	.add(new Tween(a02).to({scale: 1.05, opacity: 0.837}, 333), 3667)
	// A 03
	.add(new Tween(a03).to({y: 180.034}, 333).easing(cubicBezier(0.333, 0.303, 0.667, 0.656)), 0)
	.add(new Tween(a03).to({scale: 1.2, opacity: 1}, 333), 0)
	.add(new Tween(a03).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 333)
	.add(new Tween(a03).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 333)
	.add(new Tween(a03).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(a03).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(a03).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 2333)
	.add(new Tween(a03).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2333)
	.add(new Tween(a03).to({y: 212}, 667).easing(cubicBezier(0.333, 0.003, 0.667, 0.397)), 3333)
	.add(
		new Tween(a03).to({scale: 1.16}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.035],
				[0.175, 0.21, -0.058, -0.069, 0.117, 0.139],
				[0.525, 0.603, -0.117, -0.12, 0.105, 0.108],
				[0.84, 0.889, -0.105, -0.081, 0.053, 0.041],
				[1, 1, -0.053, -0.072, 0, 0],
			]),
		),
		3333,
	)
	.add(
		new Tween(a03).to({opacity: 0.956}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.081, 0.049],
				[0.243, 0.29, -0.081, -0.095, 0.16, 0.188],
				[0.722, 0.794, -0.16, -0.141, 0.062, 0.054],
				[0.907, 0.941, -0.062, -0.043, 0.031, 0.022],
				[1, 1, -0.031, 0.031, 0, 0],
			]),
		),
		3333,
	)
	// A 04
	.add(new Tween(a04).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(a04).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(a04).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(a04).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(a04).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(a04).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(a04).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 3000)
	.add(new Tween(a04).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	// A 05
	.add(new Tween(a05).to({y: 116}, 667).easing(cubicBezier(0.333, 0.603, 0.667, 0.997)), 0)
	.add(
		new Tween(a05).to({scale: 0.9}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.053, 0.072],
				[0.16, 0.111, -0.053, -0.041, 0.105, 0.081],
				[0.475, 0.397, -0.105, -0.108, 0.117, 0.12],
				[0.825, 0.79, -0.117, -0.139, 0.058, 0.069],
				[1, 1, -0.058, -0.035, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(a05).to({opacity: 0.675}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, -0.031],
				[0.093, 0.059, -0.031, -0.022, 0.062, 0.043],
				[0.278, 0.206, -0.062, -0.054, 0.16, 0.141],
				[0.757, 0.71, -0.16, -0.188, 0.081, 0.095],
				[1, 1, -0.081, -0.049, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(a05).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(a05).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(a05).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(a05).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(a05).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(a05).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(a05).to({y: 148}, 333).easing(cubicBezier(0.333, 0.344, 0.667, 0.697)), 3667)
	.add(new Tween(a05).to({scale: 1.16, opacity: 0.956}, 333), 3667)
	// A 06
	.add(new Tween(a06).to({y: 116}, 333).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(a06).to({scale: 0.9, opacity: 0.675}, 333), 0)
	.add(new Tween(a06).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 333)
	.add(new Tween(a06).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 333)
	.add(new Tween(a06).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(a06).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(a06).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 2333)
	.add(new Tween(a06).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 2333)
	.add(new Tween(a06).to({y: 124.574}, 667).easing(cubicBezier(0.333, 0.406, 0.667, 0.795)), 3333)
	.add(new Tween(a06).to({scale: 1.05, opacity: 0.837}, 667).easing(Easing.Sinusoidal.In), 3333)
	// A 07
	.add(new Tween(a07).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(a07).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(a07).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(a07).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(a07).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(a07).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(a07).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	.add(new Tween(a07).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 3000)
	// A 08
	.add(new Tween(a08).to({y: 180.034}, 667).easing(cubicBezier(0.333, 0.205, 0.667, 0.594)), 0)
	.add(new Tween(a08).to({scale: 0.6, opacity: 0.35}, 667).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(a08).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(a08).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(a08).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(a08).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(a08).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(a08).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(a08).to({y: 124.574}, 333).easing(Easing.Sinusoidal.In), 3667)
	.add(new Tween(a08).to({scale: 0.75, opacity: 0.512}, 333), 3667)
	// A 09
	.add(new Tween(a09).to({y: 179.966}, 333).easing(cubicBezier(0.333, 0.303, 0.667, 0.656)), 0)
	.add(new Tween(a09).to({scale: 0.6, opacity: 0.35}, 333), 0)
	.add(new Tween(a09).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 333)
	.add(new Tween(a09).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 333)
	.add(new Tween(a09).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(a09).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(a09).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 2333)
	.add(new Tween(a09).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2333)
	.add(new Tween(a09).to({y: 148}, 667).easing(cubicBezier(0.333, 0.003, 0.667, 0.397)), 3333)
	.add(
		new Tween(a09).to({scale: 0.64}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.035],
				[0.175, 0.21, -0.058, -0.069, 0.117, 0.139],
				[0.525, 0.603, -0.117, -0.12, 0.105, 0.108],
				[0.84, 0.889, -0.105, -0.081, 0.053, 0.041],
				[1, 1, -0.053, -0.072, 0, 0],
			]),
		),
		3333,
	)
	.add(
		new Tween(a09).to({opacity: 0.394}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.081, 0.049],
				[0.243, 0.29, -0.081, -0.095, 0.16, 0.188],
				[0.722, 0.794, -0.16, -0.141, 0.062, 0.054],
				[0.907, 0.941, -0.062, -0.043, 0.031, 0.022],
				[1, 1, -0.031, 0.031, 0, 0],
			]),
		),
		3333,
	)
	// A 10
	.add(new Tween(a10).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(a10).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(a10).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(a10).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(a10).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(a10).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(a10).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 3000)
	.add(new Tween(a10).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	// A 11
	.add(new Tween(a11).to({y: 244}, 667).easing(cubicBezier(0.333, 0.603, 0.667, 0.997)), 0)
	.add(
		new Tween(a11).to({scale: 0.9}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.053, 0.072],
				[0.16, 0.111, -0.053, -0.041, 0.105, 0.081],
				[0.475, 0.397, -0.105, -0.108, 0.117, 0.12],
				[0.825, 0.79, -0.117, -0.139, 0.058, 0.069],
				[1, 1, -0.058, -0.035, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(a11).to({opacity: 0.675}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, -0.031],
				[0.093, 0.059, -0.031, -0.022, 0.062, 0.043],
				[0.278, 0.206, -0.062, -0.054, 0.16, 0.141],
				[0.757, 0.71, -0.16, -0.188, 0.081, 0.095],
				[1, 1, -0.081, -0.049, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(a11).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(a11).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(a11).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(a11).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(a11).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(a11).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(a11).to({y: 212}, 333).easing(cubicBezier(0.333, 0.344, 0.667, 0.697)), 3667)
	.add(new Tween(a11).to({scale: 0.64, opacity: 0.394}, 333), 3667)
	// A 12
	.add(new Tween(a12).to({y: 244}, 333).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(a12).to({scale: 0.9, opacity: 0.675}, 333), 0)
	.add(new Tween(a12).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 333)
	.add(new Tween(a12).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 333)
	.add(new Tween(a12).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(a12).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(a12).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 2333)
	.add(new Tween(a12).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 2333)
	.add(new Tween(a12).to({y: 235.426}, 667).easing(cubicBezier(0.333, 0.406, 0.667, 0.795)), 3333)
	.add(new Tween(a12).to({scale: 0.75, opacity: 0.513}, 667).easing(Easing.Sinusoidal.In), 3333)
	// A 13
	.add(new Tween(a13).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(a13).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(a13).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(a13).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(a13).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(a13).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(a13).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	.add(new Tween(a13).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 3000)
	// A 14
	.add(new Tween(a14).to({y: 179.966}, 667).easing(cubicBezier(0.333, 0.205, 0.667, 0.594)), 0)
	.add(new Tween(a14).to({scale: 1.2, opacity: 1}, 667).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(a14).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(a14).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(a14).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(a14).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(a14).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(a14).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(a14).to({y: 235.426}, 333).easing(Easing.Sinusoidal.In), 3667)
	.add(new Tween(a14).to({scale: 1.05, opacity: 0.837}, 333), 3667)
	// B 01
	.add(new Tween(b01).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(b01).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(b01).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(b01).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(b01).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(b01).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(b01).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	.add(new Tween(b01).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 3000)
	// B 02
	.add(new Tween(b02).to({y: 180.034}, 667).easing(cubicBezier(0.333, 0.205, 0.667, 0.594)), 0)
	.add(new Tween(b02).to({scale: 0.6, opacity: 0.35}, 667).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(b02).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(b02).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(b02).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(b02).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(b02).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(b02).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(b02).to({y: 124.574}, 333).easing(Easing.Sinusoidal.In), 3667)
	.add(new Tween(b02).to({scale: 0.75, opacity: 0.512}, 333), 3667)
	// B 03
	.add(new Tween(b03).to({y: 179.966}, 333).easing(cubicBezier(0.333, 0.303, 0.667, 0.656)), 0)
	.add(new Tween(b03).to({scale: 0.6, opacity: 0.35}, 333), 0)
	.add(new Tween(b03).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 333)
	.add(new Tween(b03).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 333)
	.add(new Tween(b03).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(b03).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(b03).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 2333)
	.add(new Tween(b03).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2333)
	.add(new Tween(b03).to({y: 148}, 667).easing(cubicBezier(0.333, 0.003, 0.667, 0.397)), 3333)
	.add(
		new Tween(b03).to({scale: 0.64}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.035],
				[0.175, 0.21, -0.058, -0.069, 0.117, 0.139],
				[0.525, 0.603, -0.117, -0.12, 0.105, 0.108],
				[0.84, 0.889, -0.105, -0.081, 0.053, 0.041],
				[1, 1, -0.053, -0.072, 0, 0],
			]),
		),
		3333,
	)
	.add(
		new Tween(b03).to({opacity: 0.394}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.081, 0.049],
				[0.243, 0.29, -0.081, -0.095, 0.16, 0.188],
				[0.722, 0.794, -0.16, -0.141, 0.062, 0.054],
				[0.907, 0.941, -0.062, -0.043, 0.031, 0.022],
				[1, 1, -0.031, 0.031, 0, 0],
			]),
		),
		3333,
	)
	// B 04
	.add(new Tween(b04).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(b04).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(b04).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(b04).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(b04).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(b04).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(b04).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 3000)
	.add(new Tween(b04).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	// B 05
	.add(new Tween(b05).to({y: 244}, 667).easing(cubicBezier(0.333, 0.603, 0.667, 0.997)), 0)
	.add(
		new Tween(b05).to({scale: 0.9}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.053, 0.072],
				[0.16, 0.111, -0.053, -0.041, 0.105, 0.081],
				[0.475, 0.397, -0.105, -0.108, 0.117, 0.12],
				[0.825, 0.79, -0.117, -0.139, 0.058, 0.069],
				[1, 1, -0.058, -0.035, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(b05).to({opacity: 0.675}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, -0.031],
				[0.093, 0.059, -0.031, -0.022, 0.062, 0.043],
				[0.278, 0.206, -0.062, -0.054, 0.16, 0.141],
				[0.757, 0.71, -0.16, -0.188, 0.081, 0.095],
				[1, 1, -0.081, -0.049, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(b05).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(b05).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(b05).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(b05).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(b05).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(b05).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(b05).to({y: 212}, 333).easing(cubicBezier(0.333, 0.344, 0.667, 0.697)), 3667)
	.add(new Tween(b05).to({scale: 0.64, opacity: 0.394}, 333), 3667)
	// B 06
	.add(new Tween(b06).to({y: 244}, 333).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(b06).to({scale: 0.9, opacity: 0.675}, 333), 0)
	.add(new Tween(b06).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 333)
	.add(new Tween(b06).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 333)
	.add(new Tween(b06).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(b06).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(b06).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 2333)
	.add(new Tween(b06).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 2333)
	.add(new Tween(b06).to({y: 235.426}, 667).easing(cubicBezier(0.333, 0.406, 0.667, 0.795)), 3333)
	.add(new Tween(b06).to({scale: 0.75, opacity: 0.513}, 667).easing(Easing.Sinusoidal.In), 3333)
	// B 07
	.add(new Tween(b07).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(b07).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(b07).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(b07).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(b07).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(b07).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(b07).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	.add(new Tween(b07).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 3000)
	// B 08
	.add(new Tween(b08).to({y: 179.966}, 667).easing(cubicBezier(0.333, 0.205, 0.667, 0.594)), 0)
	.add(new Tween(b08).to({scale: 1.2, opacity: 1}, 667).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(b08).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(b08).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(b08).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(b08).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(b08).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(b08).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(b08).to({y: 235.426}, 333).easing(Easing.Sinusoidal.In), 3667)
	.add(new Tween(b08).to({scale: 1.05, opacity: 0.837}, 333), 3667)
	// B 09
	.add(new Tween(b09).to({y: 180.034}, 333).easing(cubicBezier(0.333, 0.303, 0.667, 0.656)), 0)
	.add(new Tween(b09).to({scale: 1.2, opacity: 1}, 333), 0)
	.add(new Tween(b09).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 333)
	.add(new Tween(b09).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 333)
	.add(new Tween(b09).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(b09).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(b09).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 2333)
	.add(new Tween(b09).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2333)
	.add(new Tween(b09).to({y: 212}, 667).easing(cubicBezier(0.333, 0.003, 0.667, 0.397)), 3333)
	.add(
		new Tween(b09).to({scale: 1.16}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.035],
				[0.175, 0.21, -0.058, -0.069, 0.117, 0.139],
				[0.525, 0.603, -0.117, -0.12, 0.105, 0.108],
				[0.84, 0.889, -0.105, -0.081, 0.053, 0.041],
				[1, 1, -0.053, -0.072, 0, 0],
			]),
		),
		3333,
	)
	.add(
		new Tween(b09).to({opacity: 0.956}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.081, 0.049],
				[0.243, 0.29, -0.081, -0.095, 0.16, 0.188],
				[0.722, 0.794, -0.16, -0.141, 0.062, 0.054],
				[0.907, 0.941, -0.062, -0.043, 0.031, 0.022],
				[1, 1, -0.031, 0.031, 0, 0],
			]),
		),
		3333,
	)
	// B 10
	.add(new Tween(b10).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(b10).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(b10).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(b10).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(b10).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(b10).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(b10).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 3000)
	.add(new Tween(b10).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	// B 11
	.add(new Tween(b11).to({y: 116}, 667).easing(cubicBezier(0.333, 0.603, 0.667, 0.997)), 0)
	.add(
		new Tween(b11).to({scale: 0.9}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.053, 0.072],
				[0.16, 0.111, -0.053, -0.041, 0.105, 0.081],
				[0.475, 0.397, -0.105, -0.108, 0.117, 0.12],
				[0.825, 0.79, -0.117, -0.139, 0.058, 0.069],
				[1, 1, -0.058, -0.035, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(b11).to({opacity: 0.675}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, -0.031],
				[0.093, 0.059, -0.031, -0.022, 0.062, 0.043],
				[0.278, 0.206, -0.062, -0.054, 0.16, 0.141],
				[0.757, 0.71, -0.16, -0.188, 0.081, 0.095],
				[1, 1, -0.081, -0.049, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(b11).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(b11).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(b11).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(b11).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(b11).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(b11).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(b11).to({y: 148}, 333).easing(cubicBezier(0.333, 0.344, 0.667, 0.697)), 3667)
	.add(new Tween(b11).to({scale: 1.16, opacity: 0.956}, 333), 3667)
	// B 12
	.add(new Tween(b12).to({y: 116}, 333).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(b12).to({scale: 0.9, opacity: 0.675}, 333), 0)
	.add(new Tween(b12).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 333)
	.add(new Tween(b12).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 333)
	.add(new Tween(b12).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(b12).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(b12).to({y: 180.034}, 1000).easing(Easing.Sinusoidal.In), 2333)
	.add(new Tween(b12).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 2333)
	.add(new Tween(b12).to({y: 124.574}, 667).easing(cubicBezier(0.333, 0.406, 0.667, 0.795)), 3333)
	.add(new Tween(b12).to({scale: 1.05, opacity: 0.838}, 667).easing(Easing.Sinusoidal.In), 3333)
	// B 13
	.add(new Tween(b13).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(b13).to({scale: 0.6, opacity: 0.35}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(b13).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(b13).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(b13).to({y: 180}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(b13).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(b13).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	.add(new Tween(b13).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 3000)
	// B 14
	.add(new Tween(b14).to({y: 180.034}, 667).easing(cubicBezier(0.333, 0.205, 0.667, 0.594)), 0)
	.add(new Tween(b14).to({scale: 0.6, opacity: 0.35}, 667).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(b14).to({y: 244}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(b14).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(b14).to({y: 179.966}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(b14).to({scale: 1.2, opacity: 1}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(b14).to({y: 116}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(b14).to({scale: 0.9, opacity: 0.675}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(b14).to({y: 124.574}, 333).easing(Easing.Sinusoidal.In), 3667)
	.add(new Tween(b14).to({scale: 0.75, opacity: 0.513}, 333), 3667)
	// Rung 01
	.add(new Tween(rung01).to({scale: 0}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(rung01).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(rung01).to({scale: 0}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(rung01).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	// Rung 02
	.add(
		new Tween(rung02).to({scale: -0.001}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.22, 0.127],
				[0.66, 0.597, -0.22, -0.249, 0.076, 0.086],
				[0.887, 0.864, -0.076, -0.091, 0.038, 0.045],
				[1, 1, -0.038, -0.066, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(rung02).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(rung02).to({scale: 0.001}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(rung02).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(rung02).to({scale: 0.866}, 333).easing(Easing.Sinusoidal.In), 3667)
	// Rung 03
	.add(new Tween(rung03).to({scale: 0.001}, 333), 0)
	.add(new Tween(rung03).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 333)
	.add(new Tween(rung03).to({scale: -0.001}, 1000).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(rung03).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 2333)
	.add(new Tween(rung03).to({scale: 0.5}, 667).easing(cubicBezier(0.333, 0.003, 0.667, 0.397)), 3333)
	// Rung 04
	.add(new Tween(rung04).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(rung04).to({scale: 0}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(rung04).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(rung04).to({scale: 0}, 1000).easing(Easing.Sinusoidal.In), 3000)
	// Rung 05
	.add(new Tween(rung05).to({scale: -1}, 667).easing(cubicBezier(0.333, 0.603, 0.667, 0.997)), 0)
	.add(new Tween(rung05).to({scale: 0.001}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(rung05).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(rung05).to({scale: -0.001}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(rung05).to({scale: -0.5}, 333), 3667)
	// Rung 06
	.add(new Tween(rung06).to({scale: -1}, 333).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(rung06).to({scale: -0.001}, 1000).easing(Easing.Sinusoidal.In), 333)
	.add(new Tween(rung06).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(rung06).to({scale: 0.001}, 1000).easing(Easing.Sinusoidal.In), 2333)
	.add(
		new Tween(rung06).to({scale: -0.866}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.038, 0.066],
				[0.113, 0.136, -0.038, -0.045, 0.076, 0.091],
				[0.34, 0.403, -0.076, -0.086, 0.22, 0.249],
				[1, 1, -0.22, -0.127, 0, 0],
			]),
		),
		3333,
	)
	// Rung 07
	.add(new Tween(rung07).to({scale: 0}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(rung07).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(rung07).to({scale: 0}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(rung07).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	// Rung 08
	.add(
		new Tween(rung08).to({scale: 0.001}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.22, 0.127],
				[0.66, 0.597, -0.22, -0.249, 0.076, 0.086],
				[0.887, 0.864, -0.076, -0.091, 0.038, 0.045],
				[1, 1, -0.038, -0.066, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(rung08).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(rung08).to({scale: -0.001}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(rung08).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(rung08).to({scale: -0.866}, 333).easing(Easing.Sinusoidal.In), 3667)
	// Rung 09
	.add(new Tween(rung09).to({scale: -0.001}, 333), 0)
	.add(new Tween(rung09).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 333)
	.add(new Tween(rung09).to({scale: 0.001}, 1000).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(rung09).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 2333)
	.add(new Tween(rung09).to({scale: -0.5}, 667).easing(cubicBezier(0.333, 0.003, 0.667, 0.397)), 3333)
	// Rung 10
	.add(new Tween(rung10).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(rung10).to({scale: 0}, 1000).easing(Easing.Sinusoidal.In), 1000)
	.add(new Tween(rung10).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 2000)
	.add(new Tween(rung10).to({scale: 0}, 1000).easing(Easing.Sinusoidal.In), 3000)
	// Rung 11
	.add(new Tween(rung11).to({scale: 1}, 667).easing(cubicBezier(0.333, 0.603, 0.667, 0.997)), 0)
	.add(new Tween(rung11).to({scale: -0.001}, 1000).easing(Easing.Sinusoidal.In), 667)
	.add(new Tween(rung11).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 1667)
	.add(new Tween(rung11).to({scale: 0.001}, 1000).easing(Easing.Sinusoidal.In), 2667)
	.add(new Tween(rung11).to({scale: 0.5}, 333), 3667)
	// Rung 12
	.add(new Tween(rung12).to({scale: 1}, 333).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(rung12).to({scale: 0.001}, 1000).easing(Easing.Sinusoidal.In), 333)
	.add(new Tween(rung12).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(rung12).to({scale: -0.001}, 1000).easing(Easing.Sinusoidal.In), 2333)
	.add(
		new Tween(rung12).to({scale: 0.866}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.038, 0.066],
				[0.113, 0.136, -0.038, -0.045, 0.076, 0.091],
				[0.34, 0.403, -0.076, -0.086, 0.22, 0.249],
				[1, 1, -0.22, -0.127, 0, 0],
			]),
		),
		3333,
	)
	// Rung 13
	.add(new Tween(rung13).to({scale: 0}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(rung13).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(rung13).to({scale: 0}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(rung13).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	// Rung 14
	.add(
		new Tween(rung14).to({scale: -0.001}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.22, 0.127],
				[0.66, 0.597, -0.22, -0.249, 0.076, 0.086],
				[0.887, 0.864, -0.076, -0.091, 0.038, 0.045],
				[1, 1, -0.038, -0.066, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(rung14).to({scale: -1}, 1000).easing(Easing.Sinusoidal.Out), 667)
	.add(new Tween(rung14).to({scale: 0.001}, 1000).easing(Easing.Sinusoidal.In), 1667)
	.add(new Tween(rung14).to({scale: 1}, 1000).easing(Easing.Sinusoidal.Out), 2667)
	.add(new Tween(rung14).to({scale: 0.866}, 333).easing(Easing.Sinusoidal.In), 3667)
