// Dot globe: a sphere of dots on a tilted axis.
// A template for the tween.js timeline editor: it comes in a templates pack (File › Import templates).

import {Easing, cubicBezier, curveEasing, Timeline, Tween} from '@tweenjs/tween.js'

const satellite = {
	name: 'Satellite',
	shape: 'circle',
	color: '#ffd43b',
	width: 12,
	height: 12,
	x: 472.258,
	y: 152.677,
	scale: 1.163,
	rotation: 0,
	opacity: 0.863,
}
const dot01 = {
	name: 'Dot 01',
	shape: 'circle',
	color: '#b097fc',
	width: 11,
	height: 11,
	x: 320,
	y: 83.15,
	scale: 1.029,
	rotation: 0,
	opacity: 0.824,
}
const dot02 = {
	name: 'Dot 02',
	shape: 'circle',
	color: '#ad98fc',
	width: 11,
	height: 11,
	x: 350.286,
	y: 66.413,
	scale: 0.835,
	rotation: 0,
	opacity: 0.626,
}
const dot03 = {
	name: 'Dot 03',
	shape: 'circle',
	color: '#ab98fc',
	width: 11,
	height: 11,
	x: 263.092,
	y: 86.139,
	scale: 0.947,
	rotation: 0,
	opacity: 0.74,
}
const dot04 = {
	name: 'Dot 04',
	shape: 'circle',
	color: '#a899fc',
	width: 11,
	height: 11,
	x: 372.922,
	y: 104.938,
	scale: 1.051,
	rotation: 0,
	opacity: 0.847,
}
const dot05 = {
	name: 'Dot 05',
	shape: 'circle',
	color: '#a699fb',
	width: 11,
	height: 11,
	x: 307.01,
	y: 67.701,
	scale: 0.685,
	rotation: 0,
	opacity: 0.472,
}
const dot06 = {
	name: 'Dot 06',
	shape: 'circle',
	color: '#a39afb',
	width: 11,
	height: 11,
	x: 276.38,
	y: 126.368,
	scale: 1.124,
	rotation: 0,
	opacity: 0.922,
}
const dot07 = {
	name: 'Dot 07',
	shape: 'circle',
	color: '#a19afb',
	width: 11,
	height: 11,
	x: 404.077,
	y: 97.682,
	scale: 0.83,
	rotation: 0,
	opacity: 0.621,
}
const dot08 = {
	name: 'Dot 08',
	shape: 'circle',
	color: '#9e9bfb',
	width: 11,
	height: 11,
	x: 238.253,
	y: 95.717,
	scale: 0.76,
	rotation: 0,
	opacity: 0.549,
}
const dot09 = {
	name: 'Dot 09',
	shape: 'circle',
	color: '#9c9bfb',
	width: 11,
	height: 11,
	x: 353.121,
	y: 151.061,
	scale: 1.171,
	rotation: 0,
	opacity: 0.97,
}
const dot10 = {
	name: 'Dot 10',
	shape: 'circle',
	color: '#999cfb',
	width: 11,
	height: 11,
	x: 358.316,
	y: 87.785,
	scale: 0.587,
	rotation: 0,
	opacity: 0.372,
}
const dot11 = {
	name: 'Dot 11',
	shape: 'circle',
	color: '#979cfb',
	width: 11,
	height: 11,
	x: 225.952,
	y: 144.52,
	scale: 1.01,
	rotation: 0,
	opacity: 0.805,
}
const dot12 = {
	name: 'Dot 12',
	shape: 'circle',
	color: '#949dfb',
	width: 11,
	height: 11,
	x: 421.918,
	y: 145.475,
	scale: 0.964,
	rotation: 0,
	opacity: 0.758,
}
const dot13 = {
	name: 'Dot 13',
	shape: 'circle',
	color: '#929dfa',
	width: 11,
	height: 11,
	x: 265.147,
	y: 103.519,
	scale: 0.559,
	rotation: 0,
	opacity: 0.343,
}
const dot14 = {
	name: 'Dot 14',
	shape: 'circle',
	color: '#8f9efa',
	width: 11,
	height: 11,
	x: 296.044,
	y: 185.272,
	scale: 1.191,
	rotation: 0,
	opacity: 0.991,
}
const dot15 = {
	name: 'Dot 15',
	shape: 'circle',
	color: '#8d9efa',
	width: 11,
	height: 11,
	x: 412.806,
	y: 125.468,
	scale: 0.636,
	rotation: 0,
	opacity: 0.422,
}
const dot16 = {
	name: 'Dot 16',
	shape: 'circle',
	color: '#8a9ffa',
	width: 11,
	height: 11,
	x: 205.978,
	y: 149.851,
	scale: 0.787,
	rotation: 0,
	opacity: 0.577,
}
const dot17 = {
	name: 'Dot 17',
	shape: 'circle',
	color: '#889ffa',
	width: 11,
	height: 11,
	x: 394.877,
	y: 194.13,
	scale: 1.105,
	rotation: 0,
	opacity: 0.903,
}
const dot18 = {
	name: 'Dot 18',
	shape: 'circle',
	color: '#85a0fa',
	width: 11,
	height: 11,
	x: 324.829,
	y: 122.504,
	scale: 0.451,
	rotation: 0,
	opacity: 0.232,
}
const dot19 = {
	name: 'Dot 19',
	shape: 'circle',
	color: '#83a0fa',
	width: 11,
	height: 11,
	x: 237.006,
	y: 203.041,
	scale: 1.073,
	rotation: 0,
	opacity: 0.87,
}
const dot20 = {
	name: 'Dot 20',
	shape: 'circle',
	color: '#80a1fa',
	width: 11,
	height: 11,
	x: 437.837,
	y: 175.22,
	scale: 0.787,
	rotation: 0,
	opacity: 0.576,
}
const dot21 = {
	name: 'Dot 21',
	shape: 'circle',
	color: '#7ea1f9',
	width: 11,
	height: 11,
	x: 229.424,
	y: 154.425,
	scale: 0.559,
	rotation: 0,
	opacity: 0.343,
}
const dot22 = {
	name: 'Dot 22',
	shape: 'circle',
	color: '#7ba2f9',
	width: 11,
	height: 11,
	x: 335.701,
	y: 231.89,
	scale: 1.155,
	rotation: 0,
	opacity: 0.954,
}
const dot23 = {
	name: 'Dot 23',
	shape: 'circle',
	color: '#79a2f9',
	width: 11,
	height: 11,
	x: 386.856,
	y: 157.673,
	scale: 0.479,
	rotation: 0,
	opacity: 0.261,
}
const dot24 = {
	name: 'Dot 24',
	shape: 'circle',
	color: '#76a3f9',
	width: 11,
	height: 11,
	x: 206.656,
	y: 208.703,
	scale: 0.854,
	rotation: 0,
	opacity: 0.645,
}
const dot25 = {
	name: 'Dot 25',
	shape: 'circle',
	color: '#74a3f9',
	width: 11,
	height: 11,
	x: 419.763,
	y: 226.027,
	scale: 0.946,
	rotation: 0,
	opacity: 0.74,
}
const dot26 = {
	name: 'Dot 26',
	shape: 'circle',
	color: '#71a4f9',
	width: 11,
	height: 11,
	x: 285.507,
	y: 169.6,
	scale: 0.419,
	rotation: 0,
	opacity: 0.2,
}
const dot27 = {
	name: 'Dot 27',
	shape: 'circle',
	color: '#6fa4f9',
	width: 11,
	height: 11,
	x: 273.206,
	y: 253.509,
	scale: 1.07,
	rotation: 0,
	opacity: 0.866,
}
const dot28 = {
	name: 'Dot 28',
	shape: 'circle',
	color: '#6ca5f9',
	width: 11,
	height: 11,
	x: 420.904,
	y: 205.204,
	scale: 0.611,
	rotation: 0,
	opacity: 0.396,
}
const dot29 = {
	name: 'Dot 29',
	shape: 'circle',
	color: '#6aa5f8',
	width: 11,
	height: 11,
	x: 219.487,
	y: 212.96,
	scale: 0.623,
	rotation: 0,
	opacity: 0.408,
}
const dot30 = {
	name: 'Dot 30',
	shape: 'circle',
	color: '#67a6f8',
	width: 11,
	height: 11,
	x: 368.32,
	y: 266.399,
	scale: 1.018,
	rotation: 0,
	opacity: 0.813,
}
const dot31 = {
	name: 'Dot 31',
	shape: 'circle',
	color: '#65a6f8',
	width: 11,
	height: 11,
	x: 345.587,
	y: 201.059,
	scale: 0.416,
	rotation: 0,
	opacity: 0.196,
}
const dot32 = {
	name: 'Dot 32',
	shape: 'circle',
	color: '#62a7f8',
	width: 11,
	height: 11,
	x: 238.803,
	y: 262.473,
	scale: 0.878,
	rotation: 0,
	opacity: 0.67,
}
const dot33 = {
	name: 'Dot 33',
	shape: 'circle',
	color: '#60a7f8',
	width: 11,
	height: 11,
	x: 410.785,
	y: 254.22,
	scale: 0.755,
	rotation: 0,
	opacity: 0.544,
}
const dot34 = {
	name: 'Dot 34',
	shape: 'circle',
	color: '#5da8f8',
	width: 11,
	height: 11,
	x: 266.682,
	y: 228.067,
	scale: 0.483,
	rotation: 0,
	opacity: 0.265,
}
const dot35 = {
	name: 'Dot 35',
	shape: 'circle',
	color: '#5ba8f8',
	width: 11,
	height: 11,
	x: 313.301,
	y: 289.662,
	scale: 0.946,
	rotation: 0,
	opacity: 0.74,
}
const dot36 = {
	name: 'Dot 36',
	shape: 'circle',
	color: '#58a9f8',
	width: 11,
	height: 11,
	x: 374.733,
	y: 245.818,
	scale: 0.525,
	rotation: 0,
	opacity: 0.308,
}
const dot37 = {
	name: 'Dot 37',
	shape: 'circle',
	color: '#56a9f7',
	width: 11,
	height: 11,
	x: 253.315,
	y: 270.387,
	scale: 0.677,
	rotation: 0,
	opacity: 0.464,
}
const dot38 = {
	name: 'Dot 38',
	shape: 'circle',
	color: '#53aaf7',
	width: 11,
	height: 11,
	x: 362.317,
	y: 290.108,
	scale: 0.79,
	rotation: 0,
	opacity: 0.579,
}
const dot39 = {
	name: 'Dot 39',
	shape: 'circle',
	color: '#51aaf7',
	width: 11,
	height: 11,
	x: 315.855,
	y: 264.478,
	scale: 0.521,
	rotation: 0,
	opacity: 0.304,
}
const dot40 = {
	name: 'Dot 40',
	shape: 'circle',
	color: '#4eabf7',
	width: 11,
	height: 11,
	x: 304.152,
	y: 294.497,
	scale: 0.72,
	rotation: 0,
	opacity: 0.508,
}
const halo = {
	name: 'Halo',
	shape: 'circle',
	color: '#4dabf7',
	width: 262,
	height: 262,
	x: 320,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 0.07,
}

export const layers = [
	satellite,
	dot01,
	dot02,
	dot03,
	dot04,
	dot05,
	dot06,
	dot07,
	dot08,
	dot09,
	dot10,
	dot11,
	dot12,
	dot13,
	dot14,
	dot15,
	dot16,
	dot17,
	dot18,
	dot19,
	dot20,
	dot21,
	dot22,
	dot23,
	dot24,
	dot25,
	dot26,
	dot27,
	dot28,
	dot29,
	dot30,
	dot31,
	dot32,
	dot33,
	dot34,
	dot35,
	dot36,
	dot37,
	dot38,
	dot39,
	dot40,
	halo,
]
export const duration = 6000

export const timeline = new Timeline()
	// Satellite
	.add(new Tween(satellite).to({x: 338.059}, 500).easing(cubicBezier(0.333, 0.177, 0.667, 0.571)), 0)
	.add(new Tween(satellite).to({y: 229.616}, 500).easing(cubicBezier(0.333, 0.332, 0.667, 0.725)), 0)
	.add(new Tween(satellite).to({scale: 1.35, opacity: 1}, 500).easing(Easing.Sinusoidal.Out), 0)
	.add(
		new Tween(satellite).to({x: 154.614}, 750).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.255],
				[0.54, 0.71, -0.18, -0.189, 0.153, 0.161],
				[1, 1, -0.153, -0.025, 0, 0],
			]),
		),
		500,
	)
	.add(new Tween(satellite).to({y: 257.648}, 375).easing(cubicBezier(0.333, 0.558, 0.667, 0.932)), 500)
	.add(new Tween(satellite).to({scale: 0.975, opacity: 0.725}, 750).easing(Easing.Sinusoidal.In), 500)
	.add(new Tween(satellite).to({y: 240.196}, 375).easing(cubicBezier(0.333, -0.115, 0.667, 0.267)), 875)
	.add(
		new Tween(satellite).to({x: 301.941}, 750).easing(
			curveEasing([
				[0, 0, 0, 0, 0.159, -0.029],
				[0.478, 0.218, -0.159, -0.17, 0.174, 0.186],
				[1, 1, -0.174, -0.307, 0, 0],
			]),
		),
		1250,
	)
	.add(new Tween(satellite).to({y: 130.384}, 750).easing(cubicBezier(0.333, 0.24, 0.667, 0.711)), 1250)
	.add(new Tween(satellite).to({scale: 0.6, opacity: 0.45}, 750).easing(Easing.Sinusoidal.Out), 1250)
	.add(
		new Tween(satellite).to({x: 485.386}, 750).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.255],
				[0.54, 0.71, -0.18, -0.189, 0.153, 0.161],
				[1, 1, -0.153, -0.025, 0, 0],
			]),
		),
		2000,
	)
	.add(new Tween(satellite).to({y: 102.352}, 375).easing(cubicBezier(0.333, 0.558, 0.667, 0.932)), 2000)
	.add(new Tween(satellite).to({scale: 0.975, opacity: 0.725}, 750).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(satellite).to({y: 119.804}, 375).easing(cubicBezier(0.333, -0.115, 0.667, 0.267)), 2375)
	.add(
		new Tween(satellite).to({x: 338.059}, 750).easing(
			curveEasing([
				[0, 0, 0, 0, 0.159, -0.029],
				[0.478, 0.218, -0.159, -0.17, 0.174, 0.186],
				[1, 1, -0.174, -0.307, 0, 0],
			]),
		),
		2750,
	)
	.add(new Tween(satellite).to({y: 229.616}, 750).easing(cubicBezier(0.333, 0.24, 0.667, 0.711)), 2750)
	.add(new Tween(satellite).to({scale: 1.35, opacity: 1}, 750).easing(Easing.Sinusoidal.Out), 2750)
	.add(
		new Tween(satellite).to({x: 154.614}, 750).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.255],
				[0.54, 0.71, -0.18, -0.189, 0.153, 0.161],
				[1, 1, -0.153, -0.025, 0, 0],
			]),
		),
		3500,
	)
	.add(new Tween(satellite).to({y: 257.648}, 375).easing(cubicBezier(0.333, 0.558, 0.667, 0.932)), 3500)
	.add(new Tween(satellite).to({scale: 0.975, opacity: 0.725}, 750).easing(Easing.Sinusoidal.In), 3500)
	.add(new Tween(satellite).to({y: 240.196}, 375).easing(cubicBezier(0.333, -0.115, 0.667, 0.267)), 3875)
	.add(
		new Tween(satellite).to({x: 301.941}, 750).easing(
			curveEasing([
				[0, 0, 0, 0, 0.159, -0.029],
				[0.478, 0.218, -0.159, -0.17, 0.174, 0.186],
				[1, 1, -0.174, -0.307, 0, 0],
			]),
		),
		4250,
	)
	.add(new Tween(satellite).to({y: 130.384}, 750).easing(cubicBezier(0.333, 0.24, 0.667, 0.711)), 4250)
	.add(new Tween(satellite).to({scale: 0.6, opacity: 0.45}, 750).easing(Easing.Sinusoidal.Out), 4250)
	.add(
		new Tween(satellite).to({x: 485.386}, 750).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.255],
				[0.54, 0.71, -0.18, -0.189, 0.153, 0.161],
				[1, 1, -0.153, -0.025, 0, 0],
			]),
		),
		5000,
	)
	.add(new Tween(satellite).to({y: 102.352}, 375).easing(cubicBezier(0.333, 0.558, 0.667, 0.932)), 5000)
	.add(new Tween(satellite).to({scale: 0.975, opacity: 0.725}, 750).easing(Easing.Sinusoidal.In), 5000)
	.add(new Tween(satellite).to({y: 119.804}, 375).easing(cubicBezier(0.333, -0.115, 0.667, 0.267)), 5375)
	.add(new Tween(satellite).to({x: 472.258}, 250).easing(cubicBezier(0.333, -0.233, 0.667, 0.12)), 5750)
	.add(new Tween(satellite).to({y: 152.677}, 250).easing(cubicBezier(0.333, 0.269, 0.667, 0.613)), 5750)
	.add(new Tween(satellite).to({scale: 1.162, opacity: 0.862}, 250), 5750)
	// Dot 01
	.add(new Tween(dot01).to({x: 346.22}, 1500).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot01).to({y: 73.327, scale: 0.946, opacity: 0.74}, 1500).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(dot01).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 1500)
	.add(new Tween(dot01).to({y: 63.505, scale: 0.864, opacity: 0.655}, 1500).easing(Easing.Sinusoidal.Out), 1500)
	.add(new Tween(dot01).to({x: 293.78}, 1500).easing(Easing.Sinusoidal.Out), 3000)
	.add(new Tween(dot01).to({y: 73.327, scale: 0.946, opacity: 0.74}, 1500).easing(Easing.Sinusoidal.In), 3000)
	.add(new Tween(dot01).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 4500)
	.add(new Tween(dot01).to({y: 83.15, scale: 1.029, opacity: 0.824}, 1500).easing(Easing.Sinusoidal.Out), 4500)
	// Dot 02
	.add(new Tween(dot02).to({x: 320.009}, 708).easing(cubicBezier(0.333, 0.268, 0.667, 0.63)), 0)
	.add(new Tween(dot02).to({y: 62.002}, 708).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot02).to({scale: 0.798, opacity: 0.588}, 708), 0)
	.add(new Tween(dot02).to({x: 275.164}, 1500).easing(Easing.Sinusoidal.Out), 708)
	.add(new Tween(dot02).to({y: 78.794, scale: 0.939, opacity: 0.732}, 1500).easing(Easing.Sinusoidal.In), 708)
	.add(new Tween(dot02).to({x: 319.991}, 1500).easing(Easing.Sinusoidal.In), 2208)
	.add(new Tween(dot02).to({y: 95.594, scale: 1.08, opacity: 0.877}, 1500).easing(Easing.Sinusoidal.Out), 2208)
	.add(new Tween(dot02).to({x: 364.836}, 1500).easing(Easing.Sinusoidal.Out), 3708)
	.add(new Tween(dot02).to({y: 78.801, scale: 0.939, opacity: 0.732}, 1500).easing(Easing.Sinusoidal.In), 3708)
	.add(new Tween(dot02).to({x: 350.286}, 792).easing(Easing.Quadratic.In), 5208)
	.add(new Tween(dot02).to({y: 66.413}, 792).easing(cubicBezier(0.333, 0.364, 0.667, 0.744)), 5208)
	.add(new Tween(dot02).to({scale: 0.835, opacity: 0.626}, 792), 5208)
	// Dot 03
	.add(
		new Tween(dot03).to({x: 319.976}, 1416).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.279, -0.153, -0.158, 0.18, 0.186],
				[1, 1, -0.18, -0.268, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot03).to({y: 105.668, scale: 1.111, opacity: 0.908}, 1416).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot03).to({x: 377.126}, 1500).easing(Easing.Sinusoidal.Out), 1416)
	.add(new Tween(dot03).to({y: 84.277, scale: 0.931, opacity: 0.724}, 1500).easing(Easing.Sinusoidal.In), 1416)
	.add(new Tween(dot03).to({x: 320.024}, 1500).easing(Easing.Sinusoidal.In), 2916)
	.add(new Tween(dot03).to({y: 62.868, scale: 0.752, opacity: 0.54}, 1500).easing(Easing.Sinusoidal.Out), 2916)
	.add(new Tween(dot03).to({x: 262.874}, 1500).easing(Easing.Sinusoidal.Out), 4416)
	.add(new Tween(dot03).to({y: 84.259, scale: 0.931, opacity: 0.724}, 1500).easing(Easing.Sinusoidal.In), 4416)
	.add(new Tween(dot03).to({x: 263.092, y: 86.139, scale: 0.947, opacity: 0.74}, 84), 5916)
	// Dot 04
	.add(new Tween(dot04).to({x: 386.686}, 625).easing(Easing.Quadratic.Out), 0)
	.add(new Tween(dot04).to({y: 89.728, scale: 0.924, opacity: 0.717}, 625), 0)
	.add(new Tween(dot04).to({x: 319.972}, 1500).easing(Easing.Sinusoidal.In), 625)
	.add(new Tween(dot04).to({y: 64.758, scale: 0.714, opacity: 0.502}, 1500).easing(Easing.Sinusoidal.Out), 625)
	.add(new Tween(dot04).to({x: 253.314}, 1500).easing(Easing.Sinusoidal.Out), 2125)
	.add(new Tween(dot04).to({y: 89.749, scale: 0.924, opacity: 0.717}, 1500).easing(Easing.Sinusoidal.In), 2125)
	.add(new Tween(dot04).to({x: 320.028}, 1500).easing(Easing.Sinusoidal.In), 3625)
	.add(new Tween(dot04).to({y: 114.72, scale: 1.133, opacity: 0.932}, 1500).easing(Easing.Sinusoidal.Out), 3625)
	.add(new Tween(dot04).to({x: 372.922}, 875).easing(cubicBezier(0.333, 0.385, 0.667, 0.766)), 5125)
	.add(new Tween(dot04).to({y: 104.938, scale: 1.051, opacity: 0.847}, 875).easing(Easing.Sinusoidal.In), 5125)
	// Dot 05
	.add(
		new Tween(dot05).to({x: 245.429}, 1333).easing(
			curveEasing([
				[0, 0, 0, 0, 0.174, 0.29],
				[0.522, 0.741, -0.174, -0.183, 0.159, 0.167],
				[1, 1, -0.159, 0, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot05).to({y: 95.215}, 1333).easing(cubicBezier(0.333, 0.087, 0.667, 0.526)), 0)
	.add(
		new Tween(dot05).to({scale: 0.916}, 1333).easing(
			curveEasing([
				[0, 0, 0, 0, 0.048, 0.082],
				[0.145, 0.057, -0.048, -0.025, 0.095, 0.05],
				[0.43, 0.276, -0.095, -0.094, 0.126, 0.125],
				[0.807, 0.731, -0.126, -0.172, 0.064, 0.088],
				[1, 1, -0.064, -0.042, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot05).to({opacity: 0.709}, 1333).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(dot05).to({x: 320.016}, 1500).easing(Easing.Sinusoidal.In), 1333)
	.add(new Tween(dot05).to({y: 123.144, scale: 1.151, opacity: 0.949}, 1500).easing(Easing.Sinusoidal.Out), 1333)
	.add(new Tween(dot05).to({x: 394.571}, 1500).easing(Easing.Sinusoidal.Out), 2833)
	.add(new Tween(dot05).to({y: 95.203, scale: 0.916, opacity: 0.709}, 1500).easing(Easing.Sinusoidal.In), 2833)
	.add(new Tween(dot05).to({x: 319.984}, 1500).easing(Easing.Sinusoidal.In), 4333)
	.add(new Tween(dot05).to({y: 67.274, scale: 0.682, opacity: 0.469}, 1500).easing(Easing.Sinusoidal.Out), 4333)
	.add(new Tween(dot05).to({x: 307.01, y: 67.701, scale: 0.685, opacity: 0.472}, 167), 5833)
	// Dot 06
	.add(new Tween(dot06).to({x: 320}, 541).easing(cubicBezier(0.333, 0.299, 0.667, 0.648)), 0)
	.add(new Tween(dot06).to({y: 131.125}, 541).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot06).to({scale: 1.164, opacity: 0.963}, 541), 0)
	.add(new Tween(dot06).to({x: 401.272}, 1500).easing(Easing.Sinusoidal.Out), 541)
	.add(new Tween(dot06).to({y: 100.679, scale: 0.909, opacity: 0.701}, 1500).easing(Easing.Sinusoidal.In), 541)
	.add(new Tween(dot06).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 2041)
	.add(new Tween(dot06).to({y: 70.234, scale: 0.653, opacity: 0.44}, 1500).easing(Easing.Sinusoidal.Out), 2041)
	.add(new Tween(dot06).to({x: 238.728}, 1500).easing(Easing.Sinusoidal.Out), 3541)
	.add(new Tween(dot06).to({y: 100.679, scale: 0.909, opacity: 0.701}, 1500).easing(Easing.Sinusoidal.In), 3541)
	.add(new Tween(dot06).to({x: 276.38}, 959).easing(cubicBezier(0.333, 0, 0.667, 0.394)), 5041)
	.add(new Tween(dot06).to({y: 126.368}, 959).easing(cubicBezier(0.333, 0.402, 0.667, 0.786)), 5041)
	.add(
		new Tween(dot06).to({scale: 1.124}, 959).easing(
			curveEasing([
				[0, 0, 0, 0, 0.03, -0.015],
				[0.09, 0.106, -0.03, -0.036, 0.06, 0.071],
				[0.27, 0.317, -0.06, -0.069, 0.162, 0.187],
				[0.757, 0.817, -0.162, -0.141, 0.081, 0.07],
				[1, 1, -0.081, 0.011, 0, 0],
			]),
		),
		5041,
	)
	.add(
		new Tween(dot06).to({opacity: 0.922}, 959).easing(
			curveEasing([
				[0, 0, 0, 0, 0.053, 0.146],
				[0.158, 0.188, -0.053, -0.062, 0.103, 0.121],
				[0.468, 0.538, -0.103, -0.11, 0.118, 0.126],
				[0.822, 0.873, -0.118, -0.095, 0.059, 0.048],
				[1, 1, -0.059, 0.034, 0, 0],
			]),
		),
		5041,
	)
	// Dot 07
	.add(new Tween(dot07).to({x: 320.018}, 1249).easing(cubicBezier(0.333, 0.119, 0.667, 0.548)), 0)
	.add(new Tween(dot07).to({y: 73.536, scale: 0.628, opacity: 0.413}, 1249).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot07).to({x: 232.938}, 1500).easing(Easing.Sinusoidal.Out), 1249)
	.add(new Tween(dot07).to({y: 106.143, scale: 0.901, opacity: 0.694}, 1500).easing(Easing.Sinusoidal.In), 1249)
	.add(new Tween(dot07).to({x: 319.982}, 1500).easing(Easing.Sinusoidal.In), 2749)
	.add(new Tween(dot07).to({y: 138.764, scale: 1.175, opacity: 0.974}, 1500).easing(Easing.Sinusoidal.Out), 2749)
	.add(new Tween(dot07).to({x: 407.062}, 1500).easing(Easing.Sinusoidal.Out), 4249)
	.add(new Tween(dot07).to({y: 106.157, scale: 0.901, opacity: 0.694}, 1500).easing(Easing.Sinusoidal.In), 4249)
	.add(new Tween(dot07).to({x: 404.077}, 251).easing(Easing.Sinusoidal.In), 5749)
	.add(new Tween(dot07).to({y: 97.682, scale: 0.83, opacity: 0.621}, 251), 5749)
	// Dot 08
	.add(new Tween(dot08).to({x: 227.886}, 457).easing(Easing.Quadratic.Out), 0)
	.add(new Tween(dot08).to({y: 111.606, scale: 0.894, opacity: 0.686}, 457), 0)
	.add(new Tween(dot08).to({x: 319.961}, 1500).easing(Easing.Sinusoidal.In), 457)
	.add(new Tween(dot08).to({y: 146.127, scale: 1.183, opacity: 0.983}, 1500).easing(Easing.Sinusoidal.Out), 457)
	.add(new Tween(dot08).to({x: 412.114}, 1500).easing(Easing.Sinusoidal.Out), 1957)
	.add(new Tween(dot08).to({y: 111.635, scale: 0.894, opacity: 0.686}, 1500).easing(Easing.Sinusoidal.In), 1957)
	.add(new Tween(dot08).to({x: 320.039}, 1500).easing(Easing.Sinusoidal.In), 3457)
	.add(new Tween(dot08).to({y: 77.114, scale: 0.604, opacity: 0.389}, 1500).easing(Easing.Sinusoidal.Out), 3457)
	.add(new Tween(dot08).to({x: 238.253}, 1043).easing(cubicBezier(0.333, 0.412, 0.667, 0.811)), 4957)
	.add(new Tween(dot08).to({y: 95.717}, 1043).easing(Easing.Quadratic.In), 4957)
	.add(new Tween(dot08).to({scale: 0.76, opacity: 0.549}, 1043).easing(Easing.Sinusoidal.In), 4957)
	// Dot 09
	.add(
		new Tween(dot09).to({x: 416.542}, 1166).easing(
			curveEasing([
				[0, 0, 0, 0, 0.169, 0.294],
				[0.508, 0.733, -0.169, -0.179, 0.164, 0.172],
				[1, 1, -0.164, -0.001, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot09).to({y: 117.075}, 1166).easing(cubicBezier(0.333, 0.15, 0.667, 0.563)), 0)
	.add(
		new Tween(dot09).to({scale: 0.886}, 1166).easing(
			curveEasing([
				[0, 0, 0, 0, 0.04, -0.007],
				[0.12, 0.063, -0.04, -0.025, 0.081, 0.05],
				[0.363, 0.252, -0.081, -0.075, 0.212, 0.197],
				[1, 1, -0.212, -0.3, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(dot09).to({opacity: 0.678}, 1166).easing(
			curveEasing([
				[0, 0, 0, 0, 0.045, -0.05],
				[0.135, 0.072, -0.045, -0.029, 0.089, 0.057],
				[0.403, 0.289, -0.089, -0.086, 0.132, 0.128],
				[0.8, 0.742, -0.132, -0.167, 0.067, 0.084],
				[1, 1, -0.067, -0.129, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot09).to({x: 319.96}, 1500).easing(Easing.Sinusoidal.In), 1166)
	.add(new Tween(dot09).to({y: 80.925, scale: 0.583, opacity: 0.367}, 1500).easing(Easing.Sinusoidal.Out), 1166)
	.add(new Tween(dot09).to({x: 223.458}, 1500).easing(Easing.Sinusoidal.Out), 2666)
	.add(new Tween(dot09).to({y: 117.106, scale: 0.886, opacity: 0.678}, 1500).easing(Easing.Sinusoidal.In), 2666)
	.add(new Tween(dot09).to({x: 320.04}, 1500).easing(Easing.Sinusoidal.In), 4166)
	.add(new Tween(dot09).to({y: 153.256, scale: 1.19, opacity: 0.989}, 1500).easing(Easing.Sinusoidal.Out), 4166)
	.add(new Tween(dot09).to({x: 353.121, scale: 1.171, opacity: 0.97}, 334), 5666)
	.add(new Tween(dot09).to({y: 151.061}, 334).easing(Easing.Sinusoidal.In), 5666)
	// Dot 10
	.add(new Tween(dot10).to({x: 319.979, scale: 0.563, opacity: 0.347}, 374), 0)
	.add(new Tween(dot10).to({y: 84.939}, 374).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot10).to({x: 219.57}, 1500).easing(Easing.Sinusoidal.Out), 374)
	.add(new Tween(dot10).to({y: 122.569, scale: 0.879, opacity: 0.671}, 1500).easing(Easing.Sinusoidal.In), 374)
	.add(new Tween(dot10).to({x: 320.021}, 1500).easing(Easing.Sinusoidal.In), 1874)
	.add(new Tween(dot10).to({y: 160.183, scale: 1.194, opacity: 0.994}, 1500).easing(Easing.Sinusoidal.Out), 1874)
	.add(new Tween(dot10).to({x: 420.43}, 1500).easing(Easing.Sinusoidal.Out), 3374)
	.add(new Tween(dot10).to({y: 122.553, scale: 0.879, opacity: 0.671}, 1500).easing(Easing.Sinusoidal.In), 3374)
	.add(new Tween(dot10).to({x: 358.316}, 1126).easing(cubicBezier(0.333, 0.003, 0.667, 0.412)), 4874)
	.add(new Tween(dot10).to({y: 87.785}, 1126).easing(cubicBezier(0.333, 0.425, 0.667, 0.837)), 4874)
	.add(
		new Tween(dot10).to({scale: 0.587}, 1126).easing(
			curveEasing([
				[0, 0, 0, 0, 0.042, 0.11],
				[0.125, 0.16, -0.042, -0.053, 0.084, 0.106],
				[0.378, 0.467, -0.084, -0.097, 0.138, 0.159],
				[0.792, 0.871, -0.138, -0.105, 0.069, 0.052],
				[1, 1, -0.069, -0.008, 0, 0],
			]),
		),
		4874,
	)
	.add(
		new Tween(dot10).to({opacity: 0.372}, 1126).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, 0.152],
				[0.168, 0.214, -0.056, -0.07, 0.111, 0.139],
				[0.5, 0.603, -0.111, -0.118, 0.111, 0.117],
				[0.832, 0.901, -0.111, -0.079, 0.056, 0.04],
				[1, 1, -0.056, 0.054, 0, 0],
			]),
		),
		4874,
	)
	// Dot 11
	.add(new Tween(dot11).to({x: 320}, 1082).easing(cubicBezier(0.333, 0.178, 0.667, 0.583)), 0)
	.add(new Tween(dot11).to({y: 166.93}, 1082).easing(cubicBezier(0.333, 0.589, 0.667, 0.995)), 0)
	.add(new Tween(dot11).to({scale: 1.198, opacity: 0.997}, 1082).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot11).to({x: 423.838}, 1500).easing(Easing.Sinusoidal.Out), 1082)
	.add(new Tween(dot11).to({y: 128.031, scale: 0.871, opacity: 0.663}, 1500).easing(Easing.Sinusoidal.In), 1082)
	.add(new Tween(dot11).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 2582)
	.add(new Tween(dot11).to({y: 89.133, scale: 0.545, opacity: 0.328}, 1500).easing(Easing.Sinusoidal.Out), 2582)
	.add(new Tween(dot11).to({x: 216.162}, 1500).easing(Easing.Sinusoidal.Out), 4082)
	.add(new Tween(dot11).to({y: 128.031, scale: 0.871, opacity: 0.663}, 1500).easing(Easing.Sinusoidal.In), 4082)
	.add(new Tween(dot11).to({x: 225.952}, 418).easing(Easing.Quadratic.In), 5582)
	.add(new Tween(dot11).to({y: 144.52, scale: 1.01, opacity: 0.805}, 418), 5582)
	// Dot 12
	.add(new Tween(dot12).to({x: 426.813}, 290).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot12).to({y: 133.51, scale: 0.864, opacity: 0.655}, 290), 0)
	.add(new Tween(dot12).to({x: 320.022}, 1500).easing(Easing.Sinusoidal.In), 290)
	.add(new Tween(dot12).to({y: 93.489, scale: 0.528, opacity: 0.311}, 1500).easing(Easing.Sinusoidal.Out), 290)
	.add(new Tween(dot12).to({x: 213.187}, 1500).easing(Easing.Sinusoidal.Out), 1790)
	.add(new Tween(dot12).to({y: 133.493, scale: 0.864, opacity: 0.655}, 1500).easing(Easing.Sinusoidal.In), 1790)
	.add(new Tween(dot12).to({x: 319.978}, 1500).easing(Easing.Sinusoidal.In), 3290)
	.add(new Tween(dot12).to({y: 173.515, scale: 1.199, opacity: 0.999}, 1500).easing(Easing.Sinusoidal.Out), 3290)
	.add(new Tween(dot12).to({x: 421.918}, 1210).easing(cubicBezier(0.333, 0.441, 0.667, 0.867)), 4790)
	.add(new Tween(dot12).to({y: 145.475}, 1210).easing(cubicBezier(0.333, 0.009, 0.667, 0.424)), 4790)
	.add(new Tween(dot12).to({scale: 0.964, opacity: 0.758}, 1210).easing(Easing.Sinusoidal.In), 4790)
	// Dot 13
	.add(new Tween(dot13).to({x: 210.611}, 998).easing(cubicBezier(0.333, 0.604, 0.667, 0.996)), 0)
	.add(new Tween(dot13).to({y: 138.955}, 998).easing(cubicBezier(0.333, 0.2, 0.667, 0.597)), 0)
	.add(
		new Tween(dot13).to({scale: 0.856}, 998).easing(
			curveEasing([
				[0, 0, 0, 0, 0.034, -0.01],
				[0.103, 0.067, -0.034, -0.025, 0.067, 0.048],
				[0.303, 0.229, -0.067, -0.06, 0.232, 0.209],
				[1, 1, -0.232, -0.245, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(dot13).to({opacity: 0.647}, 998).easing(
			curveEasing([
				[0, 0, 0, 0, 0.084, -0.031],
				[0.253, 0.185, -0.084, -0.072, 0.167, 0.144],
				[0.755, 0.708, -0.167, -0.196, 0.054, 0.063],
				[0.917, 0.902, -0.054, -0.065, 0.028, 0.033],
				[1, 1, -0.028, 0.007, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot13).to({x: 319.954}, 1500).easing(Easing.Sinusoidal.In), 998)
	.add(new Tween(dot13).to({y: 179.95, scale: 1.2, opacity: 1}, 1500).easing(Easing.Sinusoidal.Out), 998)
	.add(new Tween(dot13).to({x: 429.389}, 1500).easing(Easing.Sinusoidal.Out), 2498)
	.add(new Tween(dot13).to({y: 138.989, scale: 0.856, opacity: 0.648}, 1500).easing(Easing.Sinusoidal.In), 2498)
	.add(new Tween(dot13).to({x: 320.046}, 1500).easing(Easing.Sinusoidal.In), 3998)
	.add(new Tween(dot13).to({y: 97.994, scale: 0.512, opacity: 0.295}, 1500).easing(Easing.Sinusoidal.Out), 3998)
	.add(new Tween(dot13).to({x: 265.147}, 502).easing(cubicBezier(0.333, 0.35, 0.667, 0.698)), 5498)
	.add(new Tween(dot13).to({y: 103.519, scale: 0.559}, 502).easing(Easing.Sinusoidal.In), 5498)
	.add(new Tween(dot13).to({opacity: 0.343}, 502), 5498)
	// Dot 14
	.add(new Tween(dot14).to({x: 320.047, y: 186.246, scale: 1.199, opacity: 0.999}, 207), 0)
	.add(new Tween(dot14).to({x: 431.594}, 1500).easing(Easing.Sinusoidal.Out), 207)
	.add(new Tween(dot14).to({y: 144.425, scale: 0.849, opacity: 0.64}, 1500).easing(Easing.Sinusoidal.In), 207)
	.add(new Tween(dot14).to({x: 319.953}, 1500).easing(Easing.Sinusoidal.In), 1707)
	.add(new Tween(dot14).to({y: 102.639, scale: 0.498, opacity: 0.28}, 1500).easing(Easing.Sinusoidal.Out), 1707)
	.add(new Tween(dot14).to({x: 208.406}, 1500).easing(Easing.Sinusoidal.Out), 3207)
	.add(new Tween(dot14).to({y: 144.46, scale: 0.849, opacity: 0.64}, 1500).easing(Easing.Sinusoidal.In), 3207)
	.add(
		new Tween(dot14).to({x: 296.044}, 1293).easing(
			curveEasing([
				[0, 0, 0, 0, 0.162, 0.001],
				[0.485, 0.265, -0.162, -0.17, 0.172, 0.182],
				[1, 1, -0.172, -0.288, 0, 0],
			]),
		),
		4707,
	)
	.add(new Tween(dot14).to({y: 185.272}, 1293).easing(cubicBezier(0.333, 0.462, 0.667, 0.897)), 4707)
	.add(
		new Tween(dot14).to({scale: 1.191}, 1293).easing(
			curveEasing([
				[0, 0, 0, 0, 0.086, 0.08],
				[0.258, 0.35, -0.086, -0.112, 0.166, 0.216],
				[0.755, 0.874, -0.166, -0.12, 0.082, 0.059],
				[1, 1, -0.082, 0.038, 0, 0],
			]),
		),
		4707,
	)
	.add(
		new Tween(dot14).to({opacity: 0.991}, 1293).easing(
			curveEasing([
				[0, 0, 0, 0, 0.139, 0.22],
				[0.418, 0.549, -0.139, -0.163, 0.194, 0.227],
				[1, 1, -0.194, -0.035, 0, 0],
			]),
		),
		4707,
	)
	// Dot 15
	.add(new Tween(dot15).to({x: 319.976}, 915).easing(cubicBezier(0.333, 0.227, 0.667, 0.609)), 0)
	.add(new Tween(dot15).to({y: 107.414}, 915).easing(Easing.Quadratic.Out), 0)
	.add(new Tween(dot15).to({scale: 0.485, opacity: 0.267}, 915).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot15).to({x: 206.55}, 1500).easing(Easing.Sinusoidal.Out), 915)
	.add(new Tween(dot15).to({y: 149.922, scale: 0.841, opacity: 0.632}, 1500).easing(Easing.Sinusoidal.In), 915)
	.add(new Tween(dot15).to({x: 320.024}, 1500).easing(Easing.Sinusoidal.In), 2415)
	.add(new Tween(dot15).to({y: 192.412, scale: 1.198, opacity: 0.998}, 1500).easing(Easing.Sinusoidal.Out), 2415)
	.add(new Tween(dot15).to({x: 433.45}, 1500).easing(Easing.Sinusoidal.Out), 3915)
	.add(new Tween(dot15).to({y: 149.904, scale: 0.841, opacity: 0.632}, 1500).easing(Easing.Sinusoidal.In), 3915)
	.add(new Tween(dot15).to({x: 412.806}, 585).easing(Easing.Quadratic.In), 5415)
	.add(new Tween(dot15).to({y: 125.468}, 585).easing(cubicBezier(0.333, 0.355, 0.667, 0.705)), 5415)
	.add(new Tween(dot15).to({scale: 0.636, opacity: 0.422}, 585), 5415)
	// Dot 16
	.add(new Tween(dot16).to({x: 205.026, y: 155.383, scale: 0.834, opacity: 0.625}, 123), 0)
	.add(new Tween(dot16).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 123)
	.add(new Tween(dot16).to({y: 198.453, scale: 1.195, opacity: 0.995}, 1500).easing(Easing.Sinusoidal.Out), 123)
	.add(new Tween(dot16).to({x: 434.974}, 1500).easing(Easing.Sinusoidal.Out), 1623)
	.add(new Tween(dot16).to({y: 155.383, scale: 0.834, opacity: 0.625}, 1500).easing(Easing.Sinusoidal.In), 1623)
	.add(new Tween(dot16).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 3123)
	.add(new Tween(dot16).to({y: 112.313, scale: 0.472, opacity: 0.254}, 1500).easing(Easing.Sinusoidal.Out), 3123)
	.add(
		new Tween(dot16).to({x: 205.978}, 1377).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.262],
				[0.54, 0.708, -0.18, -0.186, 0.153, 0.158],
				[1, 1, -0.153, -0.03, 0, 0],
			]),
		),
		4623,
	)
	.add(new Tween(dot16).to({y: 149.851, scale: 0.787, opacity: 0.577}, 1377).easing(Easing.Sinusoidal.In), 4623)
	// Dot 17
	.add(new Tween(dot17).to({x: 436.179}, 831).easing(cubicBezier(0.333, 0.623, 0.667, 0.998)), 0)
	.add(new Tween(dot17).to({y: 160.863}, 831).easing(cubicBezier(0.333, 0.241, 0.667, 0.623)), 0)
	.add(
		new Tween(dot17).to({scale: 0.826}, 831).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, -0.039],
				[0.153, 0.119, -0.051, -0.043, 0.103, 0.086],
				[0.46, 0.406, -0.103, -0.104, 0.12, 0.122],
				[0.82, 0.795, -0.12, -0.135, 0.06, 0.068],
				[1, 1, -0.06, -0.133, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot17).to({opacity: 0.617}, 831).easing(cubicBezier(0.333, 0.182, 0.667, 0.671)), 0)
	.add(new Tween(dot17).to({x: 320.024}, 1500).easing(Easing.Sinusoidal.In), 831)
	.add(new Tween(dot17).to({y: 117.332, scale: 0.461, opacity: 0.243}, 1500).easing(Easing.Sinusoidal.Out), 831)
	.add(new Tween(dot17).to({x: 203.821}, 1500).easing(Easing.Sinusoidal.Out), 2331)
	.add(new Tween(dot17).to({y: 160.845, scale: 0.826, opacity: 0.617}, 1500).easing(Easing.Sinusoidal.In), 2331)
	.add(new Tween(dot17).to({x: 319.976}, 1500).easing(Easing.Sinusoidal.In), 3831)
	.add(new Tween(dot17).to({y: 204.375, scale: 1.191, opacity: 0.991}, 1500).easing(Easing.Sinusoidal.Out), 3831)
	.add(new Tween(dot17).to({x: 394.877}, 669).easing(cubicBezier(0.333, 0.361, 0.667, 0.723)), 5331)
	.add(new Tween(dot17).to({y: 194.13, scale: 1.105, opacity: 0.903}, 669).easing(Easing.Sinusoidal.In), 5331)
	// Dot 18
	.add(new Tween(dot18).to({x: 320.049, y: 122.467, scale: 0.451, opacity: 0.232}, 39), 0)
	.add(new Tween(dot18).to({x: 202.926}, 1500).easing(Easing.Sinusoidal.Out), 39)
	.add(new Tween(dot18).to({y: 166.306, scale: 0.819, opacity: 0.609}, 1500).easing(Easing.Sinusoidal.In), 39)
	.add(new Tween(dot18).to({x: 319.951}, 1500).easing(Easing.Sinusoidal.In), 1539)
	.add(new Tween(dot18).to({y: 210.181, scale: 1.187, opacity: 0.986}, 1500).easing(Easing.Sinusoidal.Out), 1539)
	.add(new Tween(dot18).to({x: 437.074}, 1500).easing(Easing.Sinusoidal.Out), 3039)
	.add(new Tween(dot18).to({y: 166.342, scale: 0.819, opacity: 0.609}, 1500).easing(Easing.Sinusoidal.In), 3039)
	.add(new Tween(dot18).to({x: 324.829}, 1461).easing(Easing.Sinusoidal.In), 4539)
	.add(
		new Tween(dot18).to({y: 122.504}, 1461).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.269],
				[0.53, 0.725, -0.177, -0.187, 0.157, 0.166],
				[1, 1, -0.157, -0.013, 0, 0],
			]),
		),
		4539,
	)
	.add(new Tween(dot18).to({scale: 0.451, opacity: 0.232}, 1461).easing(Easing.Sinusoidal.Out), 4539)
	// Dot 19
	.add(new Tween(dot19).to({x: 320.049}, 748).easing(cubicBezier(0.333, 0.262, 0.667, 0.631)), 0)
	.add(new Tween(dot19).to({y: 215.873}, 748).easing(Easing.Quadratic.Out), 0)
	.add(new Tween(dot19).to({scale: 1.181, opacity: 0.981}, 748).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot19).to({x: 437.668}, 1500).easing(Easing.Sinusoidal.Out), 748)
	.add(new Tween(dot19).to({y: 171.776, scale: 0.811, opacity: 0.601}, 1500).easing(Easing.Sinusoidal.In), 748)
	.add(new Tween(dot19).to({x: 319.951}, 1500).easing(Easing.Sinusoidal.In), 2248)
	.add(new Tween(dot19).to({y: 127.715, scale: 0.441, opacity: 0.222}, 1500).easing(Easing.Sinusoidal.Out), 2248)
	.add(new Tween(dot19).to({x: 202.332}, 1500).easing(Easing.Sinusoidal.Out), 3748)
	.add(new Tween(dot19).to({y: 171.813, scale: 0.811, opacity: 0.602}, 1500).easing(Easing.Sinusoidal.In), 3748)
	.add(new Tween(dot19).to({x: 237.006}, 752).easing(Easing.Quadratic.In), 5248)
	.add(new Tween(dot19).to({y: 203.041}, 752).easing(cubicBezier(0.333, 0.369, 0.667, 0.741)), 5248)
	.add(
		new Tween(dot19).to({scale: 1.073}, 752).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, 0.146],
				[0.168, 0.187, -0.056, -0.062, 0.112, 0.123],
				[0.503, 0.546, -0.112, -0.114, 0.11, 0.113],
				[0.832, 0.862, -0.11, -0.097, 0.056, 0.049],
				[1, 1, -0.056, 0.042, 0, 0],
			]),
		),
		5248,
	)
	.add(new Tween(dot19).to({opacity: 0.87}, 752), 5248)
	// Dot 20
	.add(
		new Tween(dot20).to({x: 319.975}, 1456).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.013],
				[0.46, 0.266, -0.153, -0.158, 0.18, 0.186],
				[1, 1, -0.18, -0.275, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot20).to({y: 133.075, scale: 0.433, opacity: 0.214}, 1456).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot20).to({x: 202.037}, 1500).easing(Easing.Sinusoidal.Out), 1456)
	.add(new Tween(dot20).to({y: 177.274, scale: 0.804, opacity: 0.594}, 1500).easing(Easing.Sinusoidal.In), 1456)
	.add(new Tween(dot20).to({x: 320.025}, 1500).easing(Easing.Sinusoidal.In), 2956)
	.add(new Tween(dot20).to({y: 221.455, scale: 1.175, opacity: 0.974}, 1500).easing(Easing.Sinusoidal.Out), 2956)
	.add(new Tween(dot20).to({x: 437.963}, 1500).easing(Easing.Sinusoidal.Out), 4456)
	.add(new Tween(dot20).to({y: 177.256, scale: 0.804, opacity: 0.594}, 1500).easing(Easing.Sinusoidal.In), 4456)
	.add(new Tween(dot20).to({x: 437.837, y: 175.22, scale: 0.787, opacity: 0.576}, 44), 5956)
	// Dot 21
	.add(new Tween(dot21).to({x: 202.037}, 664).easing(Easing.Quadratic.Out), 0)
	.add(new Tween(dot21).to({y: 182.735}, 664).easing(cubicBezier(0.333, 0.281, 0.667, 0.64)), 0)
	.add(new Tween(dot21).to({scale: 0.796, opacity: 0.586}, 664), 0)
	.add(new Tween(dot21).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 664)
	.add(new Tween(dot21).to({y: 226.925, scale: 1.167, opacity: 0.966}, 1500).easing(Easing.Sinusoidal.Out), 664)
	.add(new Tween(dot21).to({x: 437.963}, 1500).easing(Easing.Sinusoidal.Out), 2164)
	.add(new Tween(dot21).to({y: 182.735, scale: 0.796, opacity: 0.586}, 1500).easing(Easing.Sinusoidal.In), 2164)
	.add(new Tween(dot21).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 3664)
	.add(new Tween(dot21).to({y: 138.545, scale: 0.425, opacity: 0.206}, 1500).easing(Easing.Sinusoidal.Out), 3664)
	.add(new Tween(dot21).to({x: 229.424}, 836).easing(cubicBezier(0.333, 0.38, 0.667, 0.757)), 5164)
	.add(new Tween(dot21).to({y: 154.425}, 836).easing(Easing.Quadratic.In), 5164)
	.add(new Tween(dot21).to({scale: 0.559, opacity: 0.343}, 836).easing(Easing.Sinusoidal.In), 5164)
	// Dot 22
	.add(
		new Tween(dot22).to({x: 437.668}, 1372).easing(
			curveEasing([
				[0, 0, 0, 0, 0.174, 0.285],
				[0.522, 0.739, -0.174, -0.184, 0.159, 0.168],
				[1, 1, -0.159, -0.002, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot22).to({y: 188.215}, 1372).easing(cubicBezier(0.333, 0.063, 0.667, 0.518)), 0)
	.add(
		new Tween(dot22).to({scale: 0.789}, 1372).easing(
			curveEasing([
				[0, 0, 0, 0, 0.082, -0.047],
				[0.245, 0.107, -0.082, -0.056, 0.166, 0.113],
				[0.742, 0.635, -0.166, -0.224, 0.086, 0.116],
				[1, 1, -0.086, -0.087, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(dot22).to({opacity: 0.579}, 1372).easing(
			curveEasing([
				[0, 0, 0, 0, 0.077, -0.018],
				[0.23, 0.098, -0.077, -0.05, 0.162, 0.105],
				[0.715, 0.599, -0.162, -0.215, 0.063, 0.084],
				[0.905, 0.864, -0.063, -0.091, 0.032, 0.046],
				[1, 1, -0.032, -0.009, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot22).to({x: 320.025}, 1500).easing(Easing.Sinusoidal.In), 1372)
	.add(new Tween(dot22).to({y: 144.126, scale: 0.419, opacity: 0.199}, 1500).easing(Easing.Sinusoidal.Out), 1372)
	.add(new Tween(dot22).to({x: 202.332}, 1500).easing(Easing.Sinusoidal.Out), 2872)
	.add(new Tween(dot22).to({y: 188.196, scale: 0.789, opacity: 0.578}, 1500).easing(Easing.Sinusoidal.In), 2872)
	.add(new Tween(dot22).to({x: 319.975}, 1500).easing(Easing.Sinusoidal.In), 4372)
	.add(new Tween(dot22).to({y: 232.285, scale: 1.159, opacity: 0.958}, 1500).easing(Easing.Sinusoidal.Out), 4372)
	.add(new Tween(dot22).to({x: 335.701, y: 231.89, scale: 1.155, opacity: 0.954}, 128), 5872)
	// Dot 23
	.add(new Tween(dot23).to({x: 320.049}, 580).easing(cubicBezier(0.333, 0.29, 0.667, 0.645)), 0)
	.add(new Tween(dot23).to({y: 149.819, scale: 0.413, opacity: 0.194}, 580).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot23).to({x: 202.926}, 1500).easing(Easing.Sinusoidal.Out), 580)
	.add(new Tween(dot23).to({y: 193.658, scale: 0.781, opacity: 0.571}, 1500).easing(Easing.Sinusoidal.In), 580)
	.add(new Tween(dot23).to({x: 319.951}, 1500).easing(Easing.Sinusoidal.In), 2080)
	.add(new Tween(dot23).to({y: 237.533, scale: 1.149, opacity: 0.948}, 1500).easing(Easing.Sinusoidal.Out), 2080)
	.add(new Tween(dot23).to({x: 437.074}, 1500).easing(Easing.Sinusoidal.Out), 3580)
	.add(new Tween(dot23).to({y: 193.694, scale: 0.781, opacity: 0.571}, 1500).easing(Easing.Sinusoidal.In), 3580)
	.add(new Tween(dot23).to({x: 386.856}, 920).easing(cubicBezier(0.333, -0.001, 0.667, 0.385)), 5080)
	.add(new Tween(dot23).to({y: 157.673}, 920).easing(cubicBezier(0.333, 0.388, 0.667, 0.772)), 5080)
	.add(
		new Tween(dot23).to({scale: 0.479}, 920).easing(
			curveEasing([
				[0, 0, 0, 0, 0.047, -0.011],
				[0.14, 0.162, -0.047, -0.054, 0.094, 0.11],
				[0.423, 0.481, -0.094, -0.102, 0.127, 0.137],
				[0.805, 0.852, -0.127, -0.107, 0.065, 0.054],
				[1, 1, -0.065, -0.088, 0, 0],
			]),
		),
		5080,
	)
	.add(
		new Tween(dot23).to({opacity: 0.261}, 920).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0.303],
				[0.697, 0.758, -0.232, -0.213, 0.101, 0.092],
				[1, 1, -0.101, -0.128, 0, 0],
			]),
		),
		5080,
	)
	// Dot 24
	.add(
		new Tween(dot24).to({x: 320.049}, 1289).easing(
			curveEasing([
				[0, 0, 0, 0, 0.151, 0.047],
				[0.453, 0.31, -0.151, -0.154, 0.182, 0.187],
				[1, 1, -0.182, -0.253, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot24).to({y: 242.668}, 1289).easing(cubicBezier(0.333, 0.557, 0.667, 0.995)), 0)
	.add(new Tween(dot24).to({scale: 1.139, opacity: 0.937}, 1289).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot24).to({x: 436.179}, 1500).easing(Easing.Sinusoidal.Out), 1289)
	.add(new Tween(dot24).to({y: 199.128, scale: 0.774, opacity: 0.563}, 1500).easing(Easing.Sinusoidal.In), 1289)
	.add(new Tween(dot24).to({x: 319.951}, 1500).easing(Easing.Sinusoidal.In), 2789)
	.add(new Tween(dot24).to({y: 155.625, scale: 0.409, opacity: 0.189}, 1500).easing(Easing.Sinusoidal.Out), 2789)
	.add(new Tween(dot24).to({x: 203.821}, 1500).easing(Easing.Sinusoidal.Out), 4289)
	.add(new Tween(dot24).to({y: 199.165, scale: 0.774, opacity: 0.563}, 1500).easing(Easing.Sinusoidal.In), 4289)
	.add(new Tween(dot24).to({x: 206.656}, 211).easing(Easing.Sinusoidal.In), 5789)
	.add(new Tween(dot24).to({y: 208.703, scale: 0.854, opacity: 0.645}, 211), 5789)
	// Dot 25
	.add(new Tween(dot25).to({x: 434.974}, 497).easing(Easing.Quadratic.Out), 0)
	.add(new Tween(dot25).to({y: 204.608, scale: 0.766, opacity: 0.555}, 497), 0)
	.add(new Tween(dot25).to({x: 319.976}, 1500).easing(Easing.Sinusoidal.In), 497)
	.add(new Tween(dot25).to({y: 161.547, scale: 0.405, opacity: 0.185}, 1500).easing(Easing.Sinusoidal.Out), 497)
	.add(new Tween(dot25).to({x: 205.026}, 1500).easing(Easing.Sinusoidal.Out), 1997)
	.add(new Tween(dot25).to({y: 204.626, scale: 0.766, opacity: 0.556}, 1500).easing(Easing.Sinusoidal.In), 1997)
	.add(new Tween(dot25).to({x: 320.024}, 1500).easing(Easing.Sinusoidal.In), 3497)
	.add(new Tween(dot25).to({y: 247.687, scale: 1.128, opacity: 0.926}, 1500).easing(Easing.Sinusoidal.Out), 3497)
	.add(new Tween(dot25).to({x: 419.763}, 1003).easing(cubicBezier(0.333, 0.404, 0.667, 0.797)), 4997)
	.add(new Tween(dot25).to({y: 226.027}, 1003).easing(cubicBezier(0.333, 0.005, 0.667, 0.402)), 4997)
	.add(new Tween(dot25).to({scale: 0.946, opacity: 0.74}, 1003).easing(Easing.Sinusoidal.In), 4997)
	// Dot 26
	.add(
		new Tween(dot26).to({x: 206.55}, 1205).easing(
			curveEasing([
				[0, 0, 0, 0, 0.167, 0.287],
				[0.5, 0.723, -0.167, -0.179, 0.167, 0.177],
				[1, 1, -0.167, -0.001, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot26).to({y: 210.087}, 1205).easing(cubicBezier(0.333, 0.134, 0.667, 0.559)), 0)
	.add(
		new Tween(dot26).to({scale: 0.759}, 1205).easing(
			curveEasing([
				[0, 0, 0, 0, 0.086, 0.06],
				[0.258, 0.154, -0.086, -0.067, 0.162, 0.128],
				[0.745, 0.668, -0.162, -0.204, 0.085, 0.107],
				[1, 1, -0.085, -0.164, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(dot26).to({opacity: 0.548}, 1205).easing(
			curveEasing([
				[0, 0, 0, 0, 0.048, -0.039],
				[0.145, 0.074, -0.048, -0.03, 0.096, 0.06],
				[0.433, 0.31, -0.096, -0.096, 0.126, 0.126],
				[0.81, 0.75, -0.126, -0.162, 0.063, 0.081],
				[1, 1, -0.063, -0.127, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot26).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 1205)
	.add(new Tween(dot26).to({y: 252.586, scale: 1.115, opacity: 0.913}, 1500).easing(Easing.Sinusoidal.Out), 1205)
	.add(new Tween(dot26).to({x: 433.45}, 1500).easing(Easing.Sinusoidal.Out), 2705)
	.add(new Tween(dot26).to({y: 210.087, scale: 0.759, opacity: 0.548}, 1500).easing(Easing.Sinusoidal.In), 2705)
	.add(new Tween(dot26).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 4205)
	.add(new Tween(dot26).to({y: 167.588, scale: 0.402, opacity: 0.182}, 1500).easing(Easing.Sinusoidal.Out), 4205)
	.add(new Tween(dot26).to({x: 285.507, scale: 0.419, opacity: 0.2}, 295), 5705)
	.add(new Tween(dot26).to({y: 169.6}, 295).easing(Easing.Sinusoidal.In), 5705)
	// Dot 27
	.add(new Tween(dot27).to({x: 319.977}, 413).easing(cubicBezier(0.333, 0.31, 0.667, 0.653)), 0)
	.add(new Tween(dot27).to({y: 257.361}, 413).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot27).to({scale: 1.102, opacity: 0.9}, 413), 0)
	.add(new Tween(dot27).to({x: 431.594}, 1500).easing(Easing.Sinusoidal.Out), 413)
	.add(new Tween(dot27).to({y: 215.566, scale: 0.751, opacity: 0.54}, 1500).easing(Easing.Sinusoidal.In), 413)
	.add(new Tween(dot27).to({x: 320.023}, 1500).easing(Easing.Sinusoidal.In), 1913)
	.add(new Tween(dot27).to({y: 173.754, scale: 0.401, opacity: 0.181}, 1500).easing(Easing.Sinusoidal.Out), 1913)
	.add(new Tween(dot27).to({x: 208.406}, 1500).easing(Easing.Sinusoidal.Out), 3413)
	.add(new Tween(dot27).to({y: 215.549, scale: 0.751, opacity: 0.54}, 1500).easing(Easing.Sinusoidal.In), 3413)
	.add(new Tween(dot27).to({x: 273.206}, 1087).easing(cubicBezier(0.333, 0.001, 0.667, 0.406)), 4913)
	.add(new Tween(dot27).to({y: 253.509}, 1087).easing(cubicBezier(0.333, 0.416, 0.667, 0.82)), 4913)
	.add(
		new Tween(dot27).to({scale: 1.07}, 1087).easing(
			curveEasing([
				[0, 0, 0, 0, 0.085, 0.167],
				[0.255, 0.315, -0.085, -0.102, 0.17, 0.204],
				[0.765, 0.842, -0.17, -0.138, 0.052, 0.042],
				[0.922, 0.955, -0.052, -0.033, 0.026, 0.016],
				[1, 1, -0.026, -0.037, 0, 0],
			]),
		),
		4913,
	)
	.add(
		new Tween(dot27).to({opacity: 0.866}, 1087).easing(
			curveEasing([
				[0, 0, 0, 0, 0.222, 0.284],
				[0.665, 0.757, -0.222, -0.202, 0.074, 0.067],
				[0.887, 0.934, -0.074, -0.05, 0.038, 0.025],
				[1, 1, -0.038, 0.033, 0, 0],
			]),
		),
		4913,
	)
	// Dot 28
	.add(new Tween(dot28).to({x: 320.046}, 1121).easing(cubicBezier(0.333, 0.167, 0.667, 0.576)), 0)
	.add(new Tween(dot28).to({y: 180.05}, 1121).easing(cubicBezier(0.333, 0.59, 0.667, 0.996)), 0)
	.add(new Tween(dot28).to({scale: 0.4, opacity: 0.18}, 1121).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot28).to({x: 210.611}, 1500).easing(Easing.Sinusoidal.Out), 1121)
	.add(new Tween(dot28).to({y: 221.011, scale: 0.744, opacity: 0.532}, 1500).easing(Easing.Sinusoidal.In), 1121)
	.add(new Tween(dot28).to({x: 319.954}, 1500).easing(Easing.Sinusoidal.In), 2621)
	.add(new Tween(dot28).to({y: 262.006, scale: 1.088, opacity: 0.885}, 1500).easing(Easing.Sinusoidal.Out), 2621)
	.add(new Tween(dot28).to({x: 429.389}, 1500).easing(Easing.Sinusoidal.Out), 4121)
	.add(new Tween(dot28).to({y: 221.045, scale: 0.744, opacity: 0.533}, 1500).easing(Easing.Sinusoidal.In), 4121)
	.add(new Tween(dot28).to({x: 420.904}, 379).easing(Easing.Sinusoidal.In), 5621)
	.add(new Tween(dot28).to({y: 205.204, scale: 0.611, opacity: 0.396}, 379), 5621)
	// Dot 29
	.add(new Tween(dot29).to({x: 213.187}, 330).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot29).to({y: 226.515, scale: 0.736, opacity: 0.525}, 330), 0)
	.add(new Tween(dot29).to({x: 320.045}, 1500).easing(Easing.Sinusoidal.In), 330)
	.add(new Tween(dot29).to({y: 266.511, scale: 1.072, opacity: 0.869}, 1500).easing(Easing.Sinusoidal.Out), 330)
	.add(new Tween(dot29).to({x: 426.813}, 1500).easing(Easing.Sinusoidal.Out), 1830)
	.add(new Tween(dot29).to({y: 226.482, scale: 0.736, opacity: 0.525}, 1500).easing(Easing.Sinusoidal.In), 1830)
	.add(new Tween(dot29).to({x: 319.955}, 1500).easing(Easing.Sinusoidal.In), 3330)
	.add(new Tween(dot29).to({y: 186.485, scale: 0.401, opacity: 0.181}, 1500).easing(Easing.Sinusoidal.Out), 3330)
	.add(new Tween(dot29).to({x: 219.487}, 1170).easing(cubicBezier(0.333, 0.433, 0.667, 0.852)), 4830)
	.add(new Tween(dot29).to({y: 212.96}, 1170).easing(cubicBezier(0.333, 0.009, 0.667, 0.423)), 4830)
	.add(new Tween(dot29).to({scale: 0.623, opacity: 0.408}, 1170).easing(Easing.Sinusoidal.In), 4830)
	// Dot 30
	.add(new Tween(dot30).to({x: 423.838}, 1038).easing(cubicBezier(0.333, 0.597, 0.667, 0.999)), 0)
	.add(new Tween(dot30).to({y: 231.961}, 1038).easing(cubicBezier(0.333, 0.191, 0.667, 0.596)), 0)
	.add(
		new Tween(dot30).to({scale: 0.729}, 1038).easing(
			curveEasing([
				[0, 0, 0, 0, 0.053, 0.086],
				[0.16, 0.107, -0.053, -0.04, 0.105, 0.079],
				[0.475, 0.391, -0.105, -0.108, 0.117, 0.12],
				[0.825, 0.787, -0.117, -0.141, 0.058, 0.07],
				[1, 1, -0.058, -0.022, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(dot30).to({opacity: 0.517}, 1038).easing(
			curveEasing([
				[0, 0, 0, 0, 0.1, 0.009],
				[0.3, 0.221, -0.1, -0.089, 0.233, 0.208],
				[1, 1, -0.233, -0.267, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot30).to({x: 319.978}, 1500).easing(Easing.Sinusoidal.In), 1038)
	.add(new Tween(dot30).to({y: 193.07, scale: 0.402, opacity: 0.183}, 1500).easing(Easing.Sinusoidal.Out), 1038)
	.add(new Tween(dot30).to({x: 216.162}, 1500).easing(Easing.Sinusoidal.Out), 2538)
	.add(new Tween(dot30).to({y: 231.977, scale: 0.729, opacity: 0.517}, 1500).easing(Easing.Sinusoidal.In), 2538)
	.add(new Tween(dot30).to({x: 320.022}, 1500).easing(Easing.Sinusoidal.In), 4038)
	.add(new Tween(dot30).to({y: 270.867, scale: 1.055, opacity: 0.852}, 1500).easing(Easing.Sinusoidal.Out), 4038)
	.add(new Tween(dot30).to({x: 368.32}, 462).easing(cubicBezier(0.333, 0.345, 0.667, 0.691)), 5538)
	.add(new Tween(dot30).to({y: 266.399}, 462).easing(Easing.Sinusoidal.In), 5538)
	.add(new Tween(dot30).to({scale: 1.018, opacity: 0.813}, 462), 5538)
	// Dot 31
	.add(new Tween(dot31).to({x: 320, y: 199.817, opacity: 0.186}, 246), 0)
	.add(new Tween(dot31).to({scale: 0.408}, 123), 0)
	.add(new Tween(dot31).to({scale: 0.406}, 123), 123)
	.add(new Tween(dot31).to({x: 219.57}, 1500).easing(Easing.Sinusoidal.Out), 246)
	.add(new Tween(dot31).to({y: 237.439, scale: 0.721, opacity: 0.509}, 1500).easing(Easing.Sinusoidal.In), 246)
	.add(new Tween(dot31).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 1746)
	.add(new Tween(dot31).to({y: 275.061, scale: 1.037, opacity: 0.833}, 1500).easing(Easing.Sinusoidal.Out), 1746)
	.add(new Tween(dot31).to({x: 420.43}, 1500).easing(Easing.Sinusoidal.Out), 3246)
	.add(new Tween(dot31).to({y: 237.439, scale: 0.721, opacity: 0.509}, 1500).easing(Easing.Sinusoidal.In), 3246)
	.add(
		new Tween(dot31).to({x: 345.587}, 1254).easing(
			curveEasing([
				[0, 0, 0, 0, 0.162, 0.001],
				[0.485, 0.263, -0.162, -0.17, 0.172, 0.181],
				[1, 1, -0.172, -0.291, 0, 0],
			]),
		),
		4746,
	)
	.add(new Tween(dot31).to({y: 201.059}, 1254).easing(cubicBezier(0.333, 0.452, 0.667, 0.885)), 4746)
	.add(
		new Tween(dot31).to({scale: 0.416}, 1254).easing(
			curveEasing([
				[0, 0, 0, 0, 0.044, 0.012],
				[0.133, 0.178, -0.044, -0.059, 0.086, 0.115],
				[0.39, 0.506, -0.086, -0.102, 0.203, 0.241],
				[1, 1, -0.203, -0.137, 0, 0],
			]),
		),
		4746,
	)
	.add(
		new Tween(dot31).to({opacity: 0.196}, 1254).easing(
			curveEasing([
				[0, 0, 0, 0, 0.06, 0.011],
				[0.18, 0.241, -0.06, -0.079, 0.119, 0.157],
				[0.537, 0.669, -0.119, -0.123, 0.102, 0.106],
				[0.845, 0.925, -0.102, -0.061, 0.052, 0.031],
				[1, 1, -0.051, -0.1, 0, 0],
			]),
		),
		4746,
	)
	// Dot 32
	.add(new Tween(dot32).to({x: 319.98}, 954).easing(cubicBezier(0.333, 0.213, 0.667, 0.603)), 0)
	.add(new Tween(dot32).to({y: 279.075}, 954).easing(Easing.Quadratic.Out), 0)
	.add(new Tween(dot32).to({scale: 1.017, opacity: 0.813}, 954).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot32).to({x: 416.542}, 1500).easing(Easing.Sinusoidal.Out), 954)
	.add(new Tween(dot32).to({y: 242.917, scale: 0.714, opacity: 0.502}, 1500).easing(Easing.Sinusoidal.In), 954)
	.add(new Tween(dot32).to({x: 320.02}, 1500).easing(Easing.Sinusoidal.In), 2454)
	.add(new Tween(dot32).to({y: 206.744, scale: 0.41, opacity: 0.191}, 1500).easing(Easing.Sinusoidal.Out), 2454)
	.add(new Tween(dot32).to({x: 223.458}, 1500).easing(Easing.Sinusoidal.Out), 3954)
	.add(new Tween(dot32).to({y: 242.902, scale: 0.714, opacity: 0.502}, 1500).easing(Easing.Sinusoidal.In), 3954)
	.add(new Tween(dot32).to({x: 238.803}, 546).easing(Easing.Quadratic.In), 5454)
	.add(new Tween(dot32).to({y: 262.473, scale: 0.878, opacity: 0.67}, 546), 5454)
	// Dot 33
	.add(new Tween(dot33).to({x: 412.114, y: 248.394, scale: 0.706, opacity: 0.494}, 162), 0)
	.add(new Tween(dot33).to({x: 320.039}, 1500).easing(Easing.Sinusoidal.In), 162)
	.add(new Tween(dot33).to({y: 213.873, scale: 0.417, opacity: 0.197}, 1500).easing(Easing.Sinusoidal.Out), 162)
	.add(new Tween(dot33).to({x: 227.886}, 1500).easing(Easing.Sinusoidal.Out), 1662)
	.add(new Tween(dot33).to({y: 248.365, scale: 0.706, opacity: 0.494}, 1500).easing(Easing.Sinusoidal.In), 1662)
	.add(new Tween(dot33).to({x: 319.961}, 1500).easing(Easing.Sinusoidal.In), 3162)
	.add(new Tween(dot33).to({y: 282.886, scale: 0.996, opacity: 0.791}, 1500).easing(Easing.Sinusoidal.Out), 3162)
	.add(
		new Tween(dot33).to({x: 410.785}, 1338).easing(
			curveEasing([
				[0, 0, 0, 0, 0.182, 0.26],
				[0.547, 0.704, -0.182, -0.187, 0.151, 0.154],
				[1, 1, -0.151, -0.038, 0, 0],
			]),
		),
		4662,
	)
	.add(new Tween(dot33).to({y: 254.22, scale: 0.755, opacity: 0.544}, 1338).easing(Easing.Sinusoidal.In), 4662)
	// Dot 34
	.add(new Tween(dot34).to({x: 232.938}, 871).easing(cubicBezier(0.333, 0.618, 0.667, 1.002)), 0)
	.add(new Tween(dot34).to({y: 253.864}, 871).easing(cubicBezier(0.333, 0.241, 0.667, 0.614)), 0)
	.add(
		new Tween(dot34).to({scale: 0.699}, 871).easing(
			curveEasing([
				[0, 0, 0, 0, 0.013, -0.019],
				[0.04, 0.027, -0.013, -0.01, 0.025, 0.019],
				[0.115, 0.085, -0.025, -0.02, 0.077, 0.061],
				[0.345, 0.287, -0.077, -0.073, 0.218, 0.209],
				[1, 1, -0.218, -0.282, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(dot34).to({opacity: 0.486}, 871), 0)
	.add(new Tween(dot34).to({x: 320.036}, 1500).easing(Easing.Sinusoidal.In), 871)
	.add(new Tween(dot34).to({y: 286.464, scale: 0.972, opacity: 0.767}, 1500).easing(Easing.Sinusoidal.Out), 871)
	.add(new Tween(dot34).to({x: 407.062}, 1500).easing(Easing.Sinusoidal.Out), 2371)
	.add(new Tween(dot34).to({y: 253.837, scale: 0.699, opacity: 0.486}, 1500).easing(Easing.Sinusoidal.In), 2371)
	.add(new Tween(dot34).to({x: 319.964}, 1500).easing(Easing.Sinusoidal.In), 3871)
	.add(new Tween(dot34).to({y: 221.236, scale: 0.425, opacity: 0.206}, 1500).easing(Easing.Sinusoidal.Out), 3871)
	.add(new Tween(dot34).to({x: 266.682}, 629).easing(cubicBezier(0.333, 0.362, 0.667, 0.716)), 5371)
	.add(new Tween(dot34).to({y: 228.067, scale: 0.483}, 629).easing(Easing.Sinusoidal.In), 5371)
	.add(new Tween(dot34).to({opacity: 0.265}, 629), 5371)
	// Dot 35
	.add(new Tween(dot35).to({x: 320.017, y: 289.766, scale: 0.947, opacity: 0.74}, 79), 0)
	.add(new Tween(dot35).to({x: 401.272}, 1500).easing(Easing.Sinusoidal.Out), 79)
	.add(new Tween(dot35).to({y: 259.314, scale: 0.691, opacity: 0.479}, 1500).easing(Easing.Sinusoidal.In), 79)
	.add(new Tween(dot35).to({x: 319.983}, 1500).easing(Easing.Sinusoidal.In), 1579)
	.add(new Tween(dot35).to({y: 228.875, scale: 0.436, opacity: 0.217}, 1500).easing(Easing.Sinusoidal.Out), 1579)
	.add(new Tween(dot35).to({x: 238.728}, 1500).easing(Easing.Sinusoidal.Out), 3079)
	.add(new Tween(dot35).to({y: 259.327, scale: 0.691, opacity: 0.479}, 1500).easing(Easing.Sinusoidal.In), 3079)
	.add(new Tween(dot35).to({x: 313.301}, 1421).easing(Easing.Sinusoidal.In), 4579)
	.add(new Tween(dot35).to({y: 289.662}, 1421).easing(cubicBezier(0.333, 0.497, 0.667, 0.958)), 4579)
	.add(new Tween(dot35).to({scale: 0.946, opacity: 0.74}, 1421).easing(Easing.Sinusoidal.Out), 4579)
	// Dot 36
	.add(new Tween(dot36).to({x: 320}, 787).easing(cubicBezier(0.333, 0.255, 0.667, 0.626)), 0)
	.add(new Tween(dot36).to({y: 236.856, scale: 0.449, opacity: 0.231}, 787).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot36).to({x: 245.429}, 1500).easing(Easing.Sinusoidal.Out), 787)
	.add(new Tween(dot36).to({y: 264.791, scale: 0.684, opacity: 0.471}, 1500).easing(Easing.Sinusoidal.In), 787)
	.add(new Tween(dot36).to({x: 320}, 1500).easing(Easing.Sinusoidal.In), 2287)
	.add(new Tween(dot36).to({y: 292.726, scale: 0.918, opacity: 0.711}, 1500).easing(Easing.Sinusoidal.Out), 2287)
	.add(new Tween(dot36).to({x: 394.571}, 1500).easing(Easing.Sinusoidal.Out), 3787)
	.add(new Tween(dot36).to({y: 264.791, scale: 0.684, opacity: 0.471}, 1500).easing(Easing.Sinusoidal.In), 3787)
	.add(new Tween(dot36).to({x: 374.733}, 713).easing(Easing.Quadratic.In), 5287)
	.add(new Tween(dot36).to({y: 245.818}, 713).easing(cubicBezier(0.333, 0.367, 0.667, 0.731)), 5287)
	.add(new Tween(dot36).to({scale: 0.525, opacity: 0.308}, 713), 5287)
	// Dot 37
	.add(new Tween(dot37).to({x: 319.986}, 1495).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(dot37).to({y: 295.242, scale: 0.886, opacity: 0.678}, 1495).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot37).to({x: 386.686}, 1500).easing(Easing.Sinusoidal.Out), 1495)
	.add(new Tween(dot37).to({y: 270.267, scale: 0.676, opacity: 0.463}, 1500).easing(Easing.Sinusoidal.In), 1495)
	.add(new Tween(dot37).to({x: 320.014}, 1500).easing(Easing.Sinusoidal.In), 2995)
	.add(new Tween(dot37).to({y: 245.28, scale: 0.467, opacity: 0.248}, 1500).easing(Easing.Sinusoidal.Out), 2995)
	.add(new Tween(dot37).to({x: 253.314}, 1500).easing(Easing.Sinusoidal.Out), 4495)
	.add(new Tween(dot37).to({y: 270.256, scale: 0.676, opacity: 0.463}, 1500).easing(Easing.Sinusoidal.In), 4495)
	.add(new Tween(dot37).to({x: 253.315, y: 270.387, scale: 0.677, opacity: 0.464}, 5), 5995)
	// Dot 38
	.add(new Tween(dot38).to({x: 377.126}, 703).easing(Easing.Quadratic.Out), 0)
	.add(new Tween(dot38).to({y: 275.741}, 703).easing(cubicBezier(0.333, 0.28, 0.667, 0.642)), 0)
	.add(new Tween(dot38).to({scale: 0.669, opacity: 0.456}, 703), 0)
	.add(new Tween(dot38).to({x: 320.024}, 1500).easing(Easing.Sinusoidal.In), 703)
	.add(new Tween(dot38).to({y: 254.332, scale: 0.489, opacity: 0.272}, 1500).easing(Easing.Sinusoidal.Out), 703)
	.add(new Tween(dot38).to({x: 262.874}, 1500).easing(Easing.Sinusoidal.Out), 2203)
	.add(new Tween(dot38).to({y: 275.723, scale: 0.669, opacity: 0.456}, 1500).easing(Easing.Sinusoidal.In), 2203)
	.add(new Tween(dot38).to({x: 319.976}, 1500).easing(Easing.Sinusoidal.In), 3703)
	.add(new Tween(dot38).to({y: 297.132, scale: 0.848, opacity: 0.64}, 1500).easing(Easing.Sinusoidal.Out), 3703)
	.add(new Tween(dot38).to({x: 362.317}, 797).easing(cubicBezier(0.333, 0.376, 0.667, 0.746)), 5203)
	.add(new Tween(dot38).to({y: 290.108, scale: 0.79}, 797).easing(Easing.Sinusoidal.In), 5203)
	.add(new Tween(dot38).to({opacity: 0.579}, 797), 5203)
	// Dot 39
	.add(new Tween(dot39).to({x: 275.164}, 1412).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(dot39).to({y: 281.209}, 1412).easing(cubicBezier(0.333, 0.051, 0.667, 0.508)), 0)
	.add(new Tween(dot39).to({scale: 0.661, opacity: 0.448}, 1412).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(dot39).to({x: 320.019}, 1500).easing(Easing.Sinusoidal.In), 1412)
	.add(new Tween(dot39).to({y: 297.998, scale: 0.802, opacity: 0.592}, 1500).easing(Easing.Sinusoidal.Out), 1412)
	.add(new Tween(dot39).to({x: 364.836}, 1500).easing(Easing.Sinusoidal.Out), 2912)
	.add(new Tween(dot39).to({y: 281.195, scale: 0.661, opacity: 0.448}, 1500).easing(Easing.Sinusoidal.In), 2912)
	.add(new Tween(dot39).to({x: 319.981}, 1500).easing(Easing.Sinusoidal.In), 4412)
	.add(new Tween(dot39).to({y: 264.406, scale: 0.52, opacity: 0.303}, 1500).easing(Easing.Sinusoidal.Out), 4412)
	.add(new Tween(dot39).to({x: 315.855, y: 264.478, scale: 0.521, opacity: 0.304}, 88), 5912)
	// Dot 40
	.add(new Tween(dot40).to({x: 320.005, y: 296.495, scale: 0.736, opacity: 0.525}, 620), 0)
	.add(new Tween(dot40).to({x: 346.22}, 1500).easing(Easing.Sinusoidal.Out), 620)
	.add(new Tween(dot40).to({y: 286.67, scale: 0.654, opacity: 0.44}, 1500).easing(Easing.Sinusoidal.In), 620)
	.add(new Tween(dot40).to({x: 319.995}, 1500).easing(Easing.Sinusoidal.In), 2120)
	.add(new Tween(dot40).to({y: 276.85, scale: 0.571, opacity: 0.356}, 1500).easing(Easing.Sinusoidal.Out), 2120)
	.add(new Tween(dot40).to({x: 293.78}, 1500).easing(Easing.Sinusoidal.Out), 3620)
	.add(new Tween(dot40).to({y: 286.675, scale: 0.654, opacity: 0.44}, 1500).easing(Easing.Sinusoidal.In), 3620)
	.add(new Tween(dot40).to({x: 304.152}, 880).easing(Easing.Sinusoidal.In), 5120)
	.add(new Tween(dot40).to({y: 294.497, scale: 0.72, opacity: 0.508}, 880), 5120)
	// Halo
	.add(new Tween(halo).to({scale: 1.08}, 3000).easing(Easing.Sinusoidal.InOut), 0)
	.add(new Tween(halo).to({scale: 1}, 3000).easing(Easing.Sinusoidal.InOut), 3000)
