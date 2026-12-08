// Planet and moons: orbits that pass behind and in front.
// A template for the tween.js timeline editor: it comes in a templates pack (File › Import templates).

import {Easing, cubicBezier, curveEasing, Timeline, Tween} from '@tweenjs/tween.js'

const ioFront = {
	name: 'Io (front)',
	shape: 'circle',
	color: '#ffd43b',
	width: 15,
	height: 15,
	x: 396.134,
	y: 178.711,
	scale: 1.152,
	rotation: 0,
	opacity: 1,
}
const ioOrbit01 = {
	name: 'Io orbit 01',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 412,
	y: 160,
	scale: 1,
	rotation: 0,
	opacity: 0.54,
}
const ioOrbit02 = {
	name: 'Io orbit 02',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 401,
	y: 174,
	scale: 1,
	rotation: 0,
	opacity: 0.61,
}
const ioOrbit03 = {
	name: 'Io orbit 03',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 378,
	y: 190,
	scale: 1,
	rotation: 0,
	opacity: 0.67,
}
const ioOrbit04 = {
	name: 'Io orbit 04',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 346,
	y: 204,
	scale: 1,
	rotation: 0,
	opacity: 0.7,
}
const ioOrbit05 = {
	name: 'Io orbit 05',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 310,
	y: 214,
	scale: 1,
	rotation: 0,
	opacity: 0.7,
}
const ioOrbit06 = {
	name: 'Io orbit 06',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 276,
	y: 219,
	scale: 1,
	rotation: 0,
	opacity: 0.67,
}
const ioOrbit07 = {
	name: 'Io orbit 07',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 248,
	y: 218,
	scale: 1,
	rotation: 0,
	opacity: 0.61,
}
const ioOrbit08 = {
	name: 'Io orbit 08',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 231,
	y: 212,
	scale: 1,
	rotation: 0,
	opacity: 0.54,
}
const europaFront = {
	name: 'Europa (front)',
	shape: 'circle',
	color: '#74c0fc',
	width: 22,
	height: 22,
	x: 221.364,
	y: 198.95,
	scale: 1.186,
	rotation: 0,
	opacity: 1,
}
const europaOrbit01 = {
	name: 'Europa orbit 01',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 459,
	y: 214,
	scale: 1,
	rotation: 0,
	opacity: 0.54,
}
const europaOrbit02 = {
	name: 'Europa orbit 02',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 435,
	y: 227,
	scale: 1,
	rotation: 0,
	opacity: 0.61,
}
const europaOrbit03 = {
	name: 'Europa orbit 03',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 393,
	y: 232,
	scale: 1,
	rotation: 0,
	opacity: 0.67,
}
const europaOrbit04 = {
	name: 'Europa orbit 04',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 340,
	y: 230,
	scale: 1,
	rotation: 0,
	opacity: 0.7,
}
const europaOrbit05 = {
	name: 'Europa orbit 05',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 284,
	y: 220,
	scale: 1,
	rotation: 0,
	opacity: 0.7,
}
const europaOrbit06 = {
	name: 'Europa orbit 06',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 233,
	y: 204,
	scale: 1,
	rotation: 0,
	opacity: 0.67,
}
const europaOrbit07 = {
	name: 'Europa orbit 07',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 196,
	y: 184,
	scale: 1,
	rotation: 0,
	opacity: 0.61,
}
const europaOrbit08 = {
	name: 'Europa orbit 08',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 177,
	y: 164,
	scale: 1,
	rotation: 0,
	opacity: 0.54,
}
const titanFront = {
	name: 'Titan (front)',
	shape: 'circle',
	color: '#b197fc',
	width: 12,
	height: 12,
	x: 247.171,
	y: 128.393,
	scale: 0.717,
	rotation: 0,
	opacity: 0,
}
const titanOrbit01 = {
	name: 'Titan orbit 01',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 512,
	y: 172,
	scale: 1,
	rotation: 0,
	opacity: 0.54,
}
const titanOrbit02 = {
	name: 'Titan orbit 02',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 486,
	y: 198,
	scale: 1,
	rotation: 0,
	opacity: 0.61,
}
const titanOrbit03 = {
	name: 'Titan orbit 03',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 434,
	y: 220,
	scale: 1,
	rotation: 0,
	opacity: 0.67,
}
const titanOrbit04 = {
	name: 'Titan orbit 04',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 364,
	y: 237,
	scale: 1,
	rotation: 0,
	opacity: 0.7,
}
const titanOrbit05 = {
	name: 'Titan orbit 05',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 288,
	y: 245,
	scale: 1,
	rotation: 0,
	opacity: 0.7,
}
const titanOrbit06 = {
	name: 'Titan orbit 06',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 217,
	y: 243,
	scale: 1,
	rotation: 0,
	opacity: 0.67,
}
const titanOrbit07 = {
	name: 'Titan orbit 07',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 162,
	y: 232,
	scale: 1,
	rotation: 0,
	opacity: 0.61,
}
const titanOrbit08 = {
	name: 'Titan orbit 08',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 130,
	y: 212,
	scale: 1,
	rotation: 0,
	opacity: 0.54,
}
const planetShine = {
	name: 'Planet shine',
	shape: 'circle',
	color: '#ffffff',
	width: 28,
	height: 28,
	x: 303,
	y: 161,
	scale: 1,
	rotation: 0,
	opacity: 0.22,
}
const planet = {
	name: 'Planet',
	shape: 'circle',
	color: '#ffa94d',
	width: 84,
	height: 84,
	x: 320,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const planetGlow = {
	name: 'Planet glow',
	shape: 'circle',
	color: '#ffa94d',
	width: 136,
	height: 136,
	x: 320,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 0.14,
}
const ioBack = {
	name: 'Io (back)',
	shape: 'circle',
	color: '#ffd43b',
	width: 15,
	height: 15,
	x: 396.134,
	y: 178.711,
	scale: 1.152,
	rotation: 0,
	opacity: 0,
}
const ioOrbit09 = {
	name: 'Io orbit 09',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 228,
	y: 200,
	scale: 1,
	rotation: 0,
	opacity: 0.46,
}
const ioOrbit10 = {
	name: 'Io orbit 10',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 239,
	y: 186,
	scale: 1,
	rotation: 0,
	opacity: 0.39,
}
const ioOrbit11 = {
	name: 'Io orbit 11',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 262,
	y: 170,
	scale: 1,
	rotation: 0,
	opacity: 0.33,
}
const ioOrbit12 = {
	name: 'Io orbit 12',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 294,
	y: 156,
	scale: 1,
	rotation: 0,
	opacity: 0.3,
}
const ioOrbit13 = {
	name: 'Io orbit 13',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 330,
	y: 146,
	scale: 1,
	rotation: 0,
	opacity: 0.3,
}
const ioOrbit14 = {
	name: 'Io orbit 14',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 364,
	y: 141,
	scale: 1,
	rotation: 0,
	opacity: 0.33,
}
const ioOrbit15 = {
	name: 'Io orbit 15',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 392,
	y: 142,
	scale: 1,
	rotation: 0,
	opacity: 0.39,
}
const ioOrbit16 = {
	name: 'Io orbit 16',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 409,
	y: 148,
	scale: 1,
	rotation: 0,
	opacity: 0.46,
}
const europaBack = {
	name: 'Europa (back)',
	shape: 'circle',
	color: '#74c0fc',
	width: 22,
	height: 22,
	x: 221.364,
	y: 198.95,
	scale: 1.186,
	rotation: 0,
	opacity: 0,
}
const europaOrbit09 = {
	name: 'Europa orbit 09',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 181,
	y: 146,
	scale: 1,
	rotation: 0,
	opacity: 0.46,
}
const europaOrbit10 = {
	name: 'Europa orbit 10',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 205,
	y: 133,
	scale: 1,
	rotation: 0,
	opacity: 0.39,
}
const europaOrbit11 = {
	name: 'Europa orbit 11',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 247,
	y: 128,
	scale: 1,
	rotation: 0,
	opacity: 0.33,
}
const europaOrbit12 = {
	name: 'Europa orbit 12',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 300,
	y: 130,
	scale: 1,
	rotation: 0,
	opacity: 0.3,
}
const europaOrbit13 = {
	name: 'Europa orbit 13',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 356,
	y: 140,
	scale: 1,
	rotation: 0,
	opacity: 0.3,
}
const europaOrbit14 = {
	name: 'Europa orbit 14',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 407,
	y: 156,
	scale: 1,
	rotation: 0,
	opacity: 0.33,
}
const europaOrbit15 = {
	name: 'Europa orbit 15',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 444,
	y: 176,
	scale: 1,
	rotation: 0,
	opacity: 0.39,
}
const europaOrbit16 = {
	name: 'Europa orbit 16',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 463,
	y: 196,
	scale: 1,
	rotation: 0,
	opacity: 0.46,
}
const titanBack = {
	name: 'Titan (back)',
	shape: 'circle',
	color: '#b197fc',
	width: 12,
	height: 12,
	x: 247.171,
	y: 128.393,
	scale: 0.717,
	rotation: 0,
	opacity: 1,
}
const titanOrbit09 = {
	name: 'Titan orbit 09',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 128,
	y: 188,
	scale: 1,
	rotation: 0,
	opacity: 0.46,
}
const titanOrbit10 = {
	name: 'Titan orbit 10',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 154,
	y: 162,
	scale: 1,
	rotation: 0,
	opacity: 0.39,
}
const titanOrbit11 = {
	name: 'Titan orbit 11',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 206,
	y: 140,
	scale: 1,
	rotation: 0,
	opacity: 0.33,
}
const titanOrbit12 = {
	name: 'Titan orbit 12',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 276,
	y: 123,
	scale: 1,
	rotation: 0,
	opacity: 0.3,
}
const titanOrbit13 = {
	name: 'Titan orbit 13',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 352,
	y: 115,
	scale: 1,
	rotation: 0,
	opacity: 0.3,
}
const titanOrbit14 = {
	name: 'Titan orbit 14',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 423,
	y: 117,
	scale: 1,
	rotation: 0,
	opacity: 0.33,
}
const titanOrbit15 = {
	name: 'Titan orbit 15',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 478,
	y: 128,
	scale: 1,
	rotation: 0,
	opacity: 0.39,
}
const titanOrbit16 = {
	name: 'Titan orbit 16',
	shape: 'circle',
	color: '#8a909c',
	width: 4,
	height: 4,
	x: 510,
	y: 148,
	scale: 1,
	rotation: 0,
	opacity: 0.46,
}
const star01 = {
	name: 'Star 01',
	shape: 'circle',
	color: '#d7dae0',
	width: 2,
	height: 2,
	x: 24,
	y: 18,
	scale: 1,
	rotation: 0,
	opacity: 0.9,
}
const star02 = {
	name: 'Star 02',
	shape: 'circle',
	color: '#d7dae0',
	width: 3,
	height: 3,
	x: 235,
	y: 145,
	scale: 1,
	rotation: 0,
	opacity: 0.757,
}
const star03 = {
	name: 'Star 03',
	shape: 'circle',
	color: '#d7dae0',
	width: 4,
	height: 4,
	x: 446,
	y: 272,
	scale: 1,
	rotation: 0,
	opacity: 0.226,
}
const star04 = {
	name: 'Star 04',
	shape: 'circle',
	color: '#d7dae0',
	width: 2,
	height: 2,
	x: 65,
	y: 75,
	scale: 1,
	rotation: 0,
	opacity: 0.431,
}
const star05 = {
	name: 'Star 05',
	shape: 'circle',
	color: '#d7dae0',
	width: 3,
	height: 3,
	x: 276,
	y: 202,
	scale: 1,
	rotation: 0,
	opacity: 0.124,
}
const star06 = {
	name: 'Star 06',
	shape: 'circle',
	color: '#d7dae0',
	width: 4,
	height: 4,
	x: 487,
	y: 329,
	scale: 1,
	rotation: 0,
	opacity: 0.856,
}
const star07 = {
	name: 'Star 07',
	shape: 'circle',
	color: '#d7dae0',
	width: 2,
	height: 2,
	x: 106,
	y: 132,
	scale: 1,
	rotation: 0,
	opacity: 0.124,
}
const star08 = {
	name: 'Star 08',
	shape: 'circle',
	color: '#d7dae0',
	width: 3,
	height: 3,
	x: 317,
	y: 259,
	scale: 1,
	rotation: 0,
	opacity: 0.893,
}
const star09 = {
	name: 'Star 09',
	shape: 'circle',
	color: '#d7dae0',
	width: 4,
	height: 4,
	x: 528,
	y: 62,
	scale: 1,
	rotation: 0,
	opacity: 0.103,
}
const star10 = {
	name: 'Star 10',
	shape: 'circle',
	color: '#d7dae0',
	width: 2,
	height: 2,
	x: 147,
	y: 189,
	scale: 1,
	rotation: 0,
	opacity: 0.698,
}
const star11 = {
	name: 'Star 11',
	shape: 'circle',
	color: '#d7dae0',
	width: 3,
	height: 3,
	x: 358,
	y: 316,
	scale: 1,
	rotation: 0,
	opacity: 0.196,
}
const star12 = {
	name: 'Star 12',
	shape: 'circle',
	color: '#d7dae0',
	width: 4,
	height: 4,
	x: 569,
	y: 119,
	scale: 1,
	rotation: 0,
	opacity: 0.89,
}
const star13 = {
	name: 'Star 13',
	shape: 'circle',
	color: '#d7dae0',
	width: 2,
	height: 2,
	x: 188,
	y: 246,
	scale: 1,
	rotation: 0,
	opacity: 0.808,
}
const star14 = {
	name: 'Star 14',
	shape: 'circle',
	color: '#d7dae0',
	width: 3,
	height: 3,
	x: 399,
	y: 49,
	scale: 1,
	rotation: 0,
	opacity: 0.633,
}

export const layers = [
	ioFront,
	ioOrbit01,
	ioOrbit02,
	ioOrbit03,
	ioOrbit04,
	ioOrbit05,
	ioOrbit06,
	ioOrbit07,
	ioOrbit08,
	europaFront,
	europaOrbit01,
	europaOrbit02,
	europaOrbit03,
	europaOrbit04,
	europaOrbit05,
	europaOrbit06,
	europaOrbit07,
	europaOrbit08,
	titanFront,
	titanOrbit01,
	titanOrbit02,
	titanOrbit03,
	titanOrbit04,
	titanOrbit05,
	titanOrbit06,
	titanOrbit07,
	titanOrbit08,
	planetShine,
	planet,
	planetGlow,
	ioBack,
	ioOrbit09,
	ioOrbit10,
	ioOrbit11,
	ioOrbit12,
	ioOrbit13,
	ioOrbit14,
	ioOrbit15,
	ioOrbit16,
	europaBack,
	europaOrbit09,
	europaOrbit10,
	europaOrbit11,
	europaOrbit12,
	europaOrbit13,
	europaOrbit14,
	europaOrbit15,
	europaOrbit16,
	titanBack,
	titanOrbit09,
	titanOrbit10,
	titanOrbit11,
	titanOrbit12,
	titanOrbit13,
	titanOrbit14,
	titanOrbit15,
	titanOrbit16,
	star01,
	star02,
	star03,
	star04,
	star05,
	star06,
	star07,
	star08,
	star09,
	star10,
	star11,
	star12,
	star13,
	star14,
]
export const duration = 8000

export const timeline = new Timeline()
	// Io (front)
	.add(new Tween(ioFront).to({x: 328.403}, 556).easing(cubicBezier(0.333, 0.227, 0.667, 0.603)), 0)
	.add(new Tween(ioFront).to({y: 209.548}, 556).easing(cubicBezier(0.333, 0.375, 0.667, 0.754)), 0)
	.add(new Tween(ioFront).to({scale: 1.25}, 556).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(ioFront).to({opacity: 1}, 556), 0)
	.add(
		new Tween(ioFront).to({x: 227.726}, 999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.259],
				[0.54, 0.715, -0.18, -0.188, 0.153, 0.16],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		556,
	)
	.add(new Tween(ioFront).to({y: 219.59}, 500).easing(Easing.Quadratic.Out), 556)
	.add(new Tween(ioFront).to({scale: 0.975}, 999).easing(Easing.Sinusoidal.In), 556)
	.add(new Tween(ioFront).to({opacity: 1}, 999), 556)
	.add(new Tween(ioFront).to({y: 206.487}, 499).easing(Easing.Sinusoidal.In), 1056)
	.add(new Tween(ioFront).to({x: 227.713, y: 206.441, scale: 0.975, opacity: 0}, 1), 1555)
	.add(
		new Tween(ioFront).to({x: 311.597}, 1000).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.023],
				[0.47, 0.219, -0.157, -0.165, 0.177, 0.186],
				[1, 1, -0.177, -0.305, 0, 0],
			]),
		),
		1556,
	)
	.add(new Tween(ioFront).to({y: 150.452}, 1000).easing(cubicBezier(0.333, 0.28, 0.667, 0.754)), 1556)
	.add(new Tween(ioFront).to({scale: 0.7}, 1000).easing(Easing.Sinusoidal.Out), 1556)
	.add(new Tween(ioFront).to({opacity: 0}, 1000), 1556)
	.add(
		new Tween(ioFront).to({x: 412.274}, 999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.259],
				[0.54, 0.715, -0.18, -0.188, 0.153, 0.16],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		2556,
	)
	.add(new Tween(ioFront).to({y: 140.41}, 500).easing(Easing.Quadratic.Out), 2556)
	.add(new Tween(ioFront).to({scale: 0.975}, 999).easing(Easing.Sinusoidal.In), 2556)
	.add(new Tween(ioFront).to({opacity: 0}, 999), 2556)
	.add(new Tween(ioFront).to({y: 153.513}, 499).easing(Easing.Sinusoidal.In), 3056)
	.add(new Tween(ioFront).to({x: 412.287, y: 153.559, scale: 0.975, opacity: 1}, 1), 3555)
	.add(
		new Tween(ioFront).to({x: 328.403}, 1000).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.023],
				[0.47, 0.219, -0.157, -0.165, 0.177, 0.186],
				[1, 1, -0.177, -0.305, 0, 0],
			]),
		),
		3556,
	)
	.add(new Tween(ioFront).to({y: 209.548}, 1000).easing(cubicBezier(0.333, 0.28, 0.667, 0.754)), 3556)
	.add(new Tween(ioFront).to({scale: 1.25}, 1000).easing(Easing.Sinusoidal.Out), 3556)
	.add(new Tween(ioFront).to({opacity: 1}, 1000), 3556)
	.add(
		new Tween(ioFront).to({x: 227.726}, 999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.259],
				[0.54, 0.715, -0.18, -0.188, 0.153, 0.16],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		4556,
	)
	.add(new Tween(ioFront).to({y: 219.59}, 500).easing(Easing.Quadratic.Out), 4556)
	.add(new Tween(ioFront).to({scale: 0.975}, 999).easing(Easing.Sinusoidal.In), 4556)
	.add(new Tween(ioFront).to({opacity: 1}, 999), 4556)
	.add(new Tween(ioFront).to({y: 206.487}, 499).easing(Easing.Sinusoidal.In), 5056)
	.add(new Tween(ioFront).to({x: 227.713, y: 206.441, scale: 0.975, opacity: 0}, 1), 5555)
	.add(
		new Tween(ioFront).to({x: 311.597}, 1000).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.023],
				[0.47, 0.219, -0.157, -0.165, 0.177, 0.186],
				[1, 1, -0.177, -0.305, 0, 0],
			]),
		),
		5556,
	)
	.add(new Tween(ioFront).to({y: 150.452}, 1000).easing(cubicBezier(0.333, 0.28, 0.667, 0.754)), 5556)
	.add(new Tween(ioFront).to({scale: 0.7}, 1000).easing(Easing.Sinusoidal.Out), 5556)
	.add(new Tween(ioFront).to({opacity: 0}, 1000), 5556)
	.add(
		new Tween(ioFront).to({x: 412.274}, 999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.259],
				[0.54, 0.715, -0.18, -0.188, 0.153, 0.16],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		6556,
	)
	.add(new Tween(ioFront).to({y: 140.41}, 500).easing(Easing.Quadratic.Out), 6556)
	.add(new Tween(ioFront).to({scale: 0.975}, 999).easing(Easing.Sinusoidal.In), 6556)
	.add(new Tween(ioFront).to({opacity: 0}, 999), 6556)
	.add(new Tween(ioFront).to({y: 153.513}, 499).easing(Easing.Sinusoidal.In), 7056)
	.add(new Tween(ioFront).to({x: 412.287, y: 153.559, scale: 0.975, opacity: 1}, 1), 7555)
	.add(new Tween(ioFront).to({x: 396.134}, 444).easing(cubicBezier(0.333, -0.118, 0.667, 0.237)), 7556)
	.add(new Tween(ioFront).to({y: 178.711}, 444).easing(cubicBezier(0.333, 0.28, 0.667, 0.634)), 7556)
	.add(new Tween(ioFront).to({scale: 1.152, opacity: 1}, 444), 7556)
	// Europa (front)
	.add(new Tween(europaFront).to({x: 176.217}, 1111).easing(cubicBezier(0.333, 0.674, 0.667, 1.046)), 0)
	.add(new Tween(europaFront).to({y: 154.651}, 1111).easing(cubicBezier(0.333, 0.326, 0.667, 0.694)), 0)
	.add(
		new Tween(europaFront).to({scale: 0.975}, 1111).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.084],
				[0.108, 0.084, -0.036, -0.029, 0.072, 0.058],
				[0.323, 0.274, -0.072, -0.068, 0.226, 0.213],
				[1, 1, -0.226, -0.283, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(europaFront).to({opacity: 1}, 1111), 0)
	.add(new Tween(europaFront).to({x: 176.224, y: 154.615, scale: 0.975, opacity: 0}, 1), 1111)
	.add(
		new Tween(europaFront).to({x: 328.1}, 1999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, 0.014],
				[0.47, 0.283, -0.157, -0.167, 0.177, 0.189],
				[1, 1, -0.177, -0.262, 0, 0],
			]),
		),
		1112,
	)
	.add(
		new Tween(europaFront).to({y: 133.988}, 1999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.167, 0.579],
				[0.5, 1.216, -0.167, -0.189, 0.086, 0.093],
				[0.757, 1.297, -0.086, 0.04, 0.081, -0.04],
				[1, 1, -0.081, 0.156, 0, 0],
			]),
		),
		1112,
	)
	.add(new Tween(europaFront).to({scale: 0.7}, 1999).easing(Easing.Sinusoidal.Out), 1112)
	.add(new Tween(europaFront).to({opacity: 0}, 1999), 1112)
	.add(
		new Tween(europaFront).to({x: 463.783}, 2000).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.296],
				[0.532, 0.767, -0.177, -0.185, 0.156, 0.162],
				[1, 1, -0.156, 0.013, 0, 0],
			]),
		),
		3111,
	)
	.add(new Tween(europaFront).to({y: 205.349}, 2000).easing(cubicBezier(0.333, 0.186, 0.667, 0.659)), 3111)
	.add(new Tween(europaFront).to({scale: 0.975}, 2000).easing(Easing.Sinusoidal.In), 3111)
	.add(new Tween(europaFront).to({opacity: 0}, 2000), 3111)
	.add(new Tween(europaFront).to({x: 463.776, y: 205.385, scale: 0.975, opacity: 1}, 1), 5111)
	.add(
		new Tween(europaFront).to({x: 311.9}, 1999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, 0.014],
				[0.47, 0.283, -0.157, -0.167, 0.177, 0.189],
				[1, 1, -0.177, -0.262, 0, 0],
			]),
		),
		5112,
	)
	.add(
		new Tween(europaFront).to({y: 226.012}, 1999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.167, 0.579],
				[0.5, 1.216, -0.167, -0.189, 0.086, 0.093],
				[0.757, 1.297, -0.086, 0.04, 0.081, -0.04],
				[1, 1, -0.081, 0.156, 0, 0],
			]),
		),
		5112,
	)
	.add(new Tween(europaFront).to({scale: 1.25}, 1999).easing(Easing.Sinusoidal.Out), 5112)
	.add(new Tween(europaFront).to({opacity: 1}, 1999), 5112)
	.add(new Tween(europaFront).to({x: 221.364}, 889).easing(cubicBezier(0.333, 0.371, 0.667, 0.73)), 7111)
	.add(new Tween(europaFront).to({y: 198.95}, 889).easing(cubicBezier(0.333, 0.214, 0.667, 0.585)), 7111)
	.add(new Tween(europaFront).to({scale: 1.186}, 889).easing(Easing.Sinusoidal.In), 7111)
	.add(new Tween(europaFront).to({opacity: 1}, 889), 7111)
	// Titan (front)
	.add(new Tween(titanFront).to({x: 313.376}, 148).easing(cubicBezier(0.333, 0.316, 0.667, 0.657)), 0)
	.add(new Tween(titanFront).to({y: 117.631}, 148).easing(cubicBezier(0.333, 0.453, 0.667, 0.786)), 0)
	.add(new Tween(titanFront).to({scale: 0.7, opacity: 0}, 148), 0)
	.add(
		new Tween(titanFront).to({x: 514.913}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.268],
				[0.53, 0.726, -0.177, -0.188, 0.157, 0.167],
				[1, 1, -0.157, -0.01, 0, 0],
			]),
		),
		148,
	)
	.add(
		new Tween(titanFront).to({y: 159.393}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, -0.064],
				[0.25, -0.074, -0.083, -0.014, 0.078, 0.016],
				[0.485, 0.073, -0.078, -0.083, 0.172, 0.184],
				[1, 1, -0.172, -0.402, 0, 0],
			]),
		),
		148,
	)
	.add(new Tween(titanFront).to({scale: 0.974}, 666).easing(Easing.Sinusoidal.In), 148)
	.add(new Tween(titanFront).to({opacity: 0}, 666), 148)
	.add(new Tween(titanFront).to({x: 514.929, y: 159.54, scale: 0.975, opacity: 1}, 1), 814)
	.add(
		new Tween(titanFront).to({x: 326.777}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.007],
				[0.47, 0.246, -0.157, -0.166, 0.177, 0.187],
				[1, 1, -0.177, -0.287, 0, 0],
			]),
		),
		815,
	)
	.add(
		new Tween(titanFront).to({y: 242.353}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.182, 0.215],
				[0.547, 0.656, -0.182, -0.194, 0.151, 0.16],
				[1, 1, -0.151, -0.06, 0, 0],
			]),
		),
		815,
	)
	.add(new Tween(titanFront).to({scale: 1.25}, 666).easing(Easing.Sinusoidal.Out), 815)
	.add(new Tween(titanFront).to({opacity: 1}, 666), 815)
	.add(
		new Tween(titanFront).to({x: 125.076}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.269],
				[0.532, 0.729, -0.177, -0.187, 0.156, 0.164],
				[1, 1, -0.156, -0.01, 0, 0],
			]),
		),
		1481,
	)
	.add(
		new Tween(titanFront).to({y: 200.509}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.081, -0.062],
				[0.243, -0.076, -0.081, -0.012, 0.078, 0.013],
				[0.478, 0.065, -0.078, -0.082, 0.174, 0.182],
				[1, 1, -0.174, -0.409, 0, 0],
			]),
		),
		1481,
	)
	.add(new Tween(titanFront).to({scale: 0.975}, 667).easing(Easing.Sinusoidal.In), 1481)
	.add(new Tween(titanFront).to({opacity: 1}, 667), 1481)
	.add(new Tween(titanFront).to({x: 125.061, y: 200.362, scale: 0.974, opacity: 0}, 1), 2148)
	.add(
		new Tween(titanFront).to({x: 313.529}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.007],
				[0.47, 0.247, -0.157, -0.166, 0.177, 0.187],
				[1, 1, -0.177, -0.287, 0, 0],
			]),
		),
		2149,
	)
	.add(
		new Tween(titanFront).to({y: 117.615}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.213],
				[0.54, 0.649, -0.18, -0.193, 0.153, 0.164],
				[1, 1, -0.153, -0.06, 0, 0],
			]),
		),
		2149,
	)
	.add(new Tween(titanFront).to({scale: 0.7}, 666).easing(Easing.Sinusoidal.Out), 2149)
	.add(new Tween(titanFront).to({opacity: 0}, 666), 2149)
	.add(
		new Tween(titanFront).to({x: 514.919}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.27],
				[0.532, 0.728, -0.177, -0.187, 0.156, 0.164],
				[1, 1, -0.156, -0.01, 0, 0],
			]),
		),
		2815,
	)
	.add(
		new Tween(titanFront).to({y: 159.442}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, -0.063],
				[0.25, -0.074, -0.083, -0.014, 0.078, 0.016],
				[0.485, 0.074, -0.078, -0.083, 0.172, 0.184],
				[1, 1, -0.172, -0.402, 0, 0],
			]),
		),
		2815,
	)
	.add(new Tween(titanFront).to({scale: 0.975}, 666).easing(Easing.Sinusoidal.In), 2815)
	.add(new Tween(titanFront).to({opacity: 0}, 666), 2815)
	.add(new Tween(titanFront).to({x: 514.934, y: 159.589, scale: 0.975, opacity: 1}, 1), 3481)
	.add(
		new Tween(titanFront).to({x: 326.624}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.007],
				[0.47, 0.246, -0.157, -0.166, 0.177, 0.187],
				[1, 1, -0.177, -0.287, 0, 0],
			]),
		),
		3482,
	)
	.add(
		new Tween(titanFront).to({y: 242.369}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.213],
				[0.54, 0.648, -0.18, -0.193, 0.153, 0.164],
				[1, 1, -0.153, -0.06, 0, 0],
			]),
		),
		3482,
	)
	.add(new Tween(titanFront).to({scale: 1.25}, 666).easing(Easing.Sinusoidal.Out), 3482)
	.add(new Tween(titanFront).to({opacity: 1}, 666), 3482)
	.add(
		new Tween(titanFront).to({x: 125.087}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.268],
				[0.53, 0.726, -0.177, -0.188, 0.157, 0.167],
				[1, 1, -0.157, -0.01, 0, 0],
			]),
		),
		4148,
	)
	.add(
		new Tween(titanFront).to({y: 200.607}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, -0.064],
				[0.25, -0.074, -0.083, -0.014, 0.078, 0.016],
				[0.485, 0.073, -0.078, -0.083, 0.172, 0.184],
				[1, 1, -0.172, -0.402, 0, 0],
			]),
		),
		4148,
	)
	.add(new Tween(titanFront).to({scale: 0.976}, 666).easing(Easing.Sinusoidal.In), 4148)
	.add(new Tween(titanFront).to({opacity: 1}, 666), 4148)
	.add(new Tween(titanFront).to({x: 125.071, y: 200.46, scale: 0.975, opacity: 0}, 1), 4814)
	.add(
		new Tween(titanFront).to({x: 313.223}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.007],
				[0.47, 0.246, -0.157, -0.166, 0.177, 0.187],
				[1, 1, -0.177, -0.287, 0, 0],
			]),
		),
		4815,
	)
	.add(
		new Tween(titanFront).to({y: 117.647}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.182, 0.215],
				[0.547, 0.656, -0.182, -0.194, 0.151, 0.16],
				[1, 1, -0.151, -0.06, 0, 0],
			]),
		),
		4815,
	)
	.add(new Tween(titanFront).to({scale: 0.7}, 666).easing(Easing.Sinusoidal.Out), 4815)
	.add(new Tween(titanFront).to({opacity: 0}, 666), 4815)
	.add(
		new Tween(titanFront).to({x: 514.924}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.269],
				[0.532, 0.729, -0.177, -0.187, 0.156, 0.164],
				[1, 1, -0.156, -0.01, 0, 0],
			]),
		),
		5481,
	)
	.add(
		new Tween(titanFront).to({y: 159.491}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.081, -0.062],
				[0.243, -0.076, -0.081, -0.012, 0.078, 0.013],
				[0.478, 0.065, -0.078, -0.082, 0.174, 0.182],
				[1, 1, -0.174, -0.409, 0, 0],
			]),
		),
		5481,
	)
	.add(new Tween(titanFront).to({scale: 0.975}, 667).easing(Easing.Sinusoidal.In), 5481)
	.add(new Tween(titanFront).to({opacity: 0}, 667), 5481)
	.add(new Tween(titanFront).to({x: 514.939, y: 159.638, scale: 0.976, opacity: 1}, 1), 6148)
	.add(
		new Tween(titanFront).to({x: 326.471}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.007],
				[0.47, 0.247, -0.157, -0.166, 0.177, 0.187],
				[1, 1, -0.177, -0.287, 0, 0],
			]),
		),
		6149,
	)
	.add(
		new Tween(titanFront).to({y: 242.385}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.213],
				[0.54, 0.649, -0.18, -0.193, 0.153, 0.164],
				[1, 1, -0.153, -0.06, 0, 0],
			]),
		),
		6149,
	)
	.add(new Tween(titanFront).to({scale: 1.25}, 666).easing(Easing.Sinusoidal.Out), 6149)
	.add(new Tween(titanFront).to({opacity: 1}, 666), 6149)
	.add(
		new Tween(titanFront).to({x: 125.081}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.27],
				[0.532, 0.728, -0.177, -0.187, 0.156, 0.164],
				[1, 1, -0.156, -0.01, 0, 0],
			]),
		),
		6815,
	)
	.add(
		new Tween(titanFront).to({y: 200.558}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, -0.063],
				[0.25, -0.074, -0.083, -0.014, 0.078, 0.016],
				[0.485, 0.074, -0.078, -0.083, 0.172, 0.184],
				[1, 1, -0.172, -0.402, 0, 0],
			]),
		),
		6815,
	)
	.add(new Tween(titanFront).to({scale: 0.975}, 666).easing(Easing.Sinusoidal.In), 6815)
	.add(new Tween(titanFront).to({opacity: 1}, 666), 6815)
	.add(new Tween(titanFront).to({x: 125.066, y: 200.411, scale: 0.975, opacity: 0}, 1), 7481)
	.add(
		new Tween(titanFront).to({x: 247.171}, 518).easing(
			curveEasing([
				[0, 0, 0, 0, 0.159, -0.009],
				[0.478, 0.235, -0.159, -0.163, 0.174, 0.179],
				[1, 1, -0.174, -0.315, 0, 0],
			]),
		),
		7482,
	)
	.add(new Tween(titanFront).to({y: 128.393}, 518).easing(cubicBezier(0.333, 0.351, 0.667, 0.772)), 7482)
	.add(
		new Tween(titanFront).to({scale: 0.717}, 518).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.152],
				[0.175, 0.227, -0.058, -0.074, 0.117, 0.149],
				[0.527, 0.641, -0.117, -0.122, 0.104, 0.108],
				[0.84, 0.912, -0.104, -0.07, 0.053, 0.036],
				[1, 1, -0.053, 0.062, 0, 0],
			]),
		),
		7482,
	)
	.add(new Tween(titanFront).to({opacity: 0}, 518), 7482)
	// Planet glow
	.add(new Tween(planetGlow).to({scale: 1.14, opacity: 0.26}, 2000).easing(Easing.Sinusoidal.InOut), 0)
	.add(new Tween(planetGlow).to({scale: 1, opacity: 0.14}, 2000).easing(Easing.Sinusoidal.InOut), 2000)
	.add(new Tween(planetGlow).to({scale: 1.14, opacity: 0.26}, 2000).easing(Easing.Sinusoidal.InOut), 4000)
	.add(new Tween(planetGlow).to({scale: 1, opacity: 0.14}, 2000).easing(Easing.Sinusoidal.InOut), 6000)
	// Io (back)
	.add(new Tween(ioBack).to({x: 328.403}, 556).easing(cubicBezier(0.333, 0.227, 0.667, 0.603)), 0)
	.add(new Tween(ioBack).to({y: 209.548}, 556).easing(cubicBezier(0.333, 0.375, 0.667, 0.754)), 0)
	.add(new Tween(ioBack).to({scale: 1.25}, 556).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(ioBack).to({opacity: 0}, 556), 0)
	.add(
		new Tween(ioBack).to({x: 227.726}, 999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.259],
				[0.54, 0.715, -0.18, -0.188, 0.153, 0.16],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		556,
	)
	.add(new Tween(ioBack).to({y: 219.59}, 500).easing(Easing.Quadratic.Out), 556)
	.add(new Tween(ioBack).to({scale: 0.975}, 999).easing(Easing.Sinusoidal.In), 556)
	.add(new Tween(ioBack).to({opacity: 0}, 999), 556)
	.add(new Tween(ioBack).to({y: 206.487}, 499).easing(Easing.Sinusoidal.In), 1056)
	.add(new Tween(ioBack).to({x: 227.713, y: 206.441, scale: 0.975, opacity: 1}, 1), 1555)
	.add(
		new Tween(ioBack).to({x: 311.597}, 1000).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.023],
				[0.47, 0.219, -0.157, -0.165, 0.177, 0.186],
				[1, 1, -0.177, -0.305, 0, 0],
			]),
		),
		1556,
	)
	.add(new Tween(ioBack).to({y: 150.452}, 1000).easing(cubicBezier(0.333, 0.28, 0.667, 0.754)), 1556)
	.add(new Tween(ioBack).to({scale: 0.7}, 1000).easing(Easing.Sinusoidal.Out), 1556)
	.add(new Tween(ioBack).to({opacity: 1}, 1000), 1556)
	.add(
		new Tween(ioBack).to({x: 412.274}, 999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.259],
				[0.54, 0.715, -0.18, -0.188, 0.153, 0.16],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		2556,
	)
	.add(new Tween(ioBack).to({y: 140.41}, 500).easing(Easing.Quadratic.Out), 2556)
	.add(new Tween(ioBack).to({scale: 0.975}, 999).easing(Easing.Sinusoidal.In), 2556)
	.add(new Tween(ioBack).to({opacity: 1}, 999), 2556)
	.add(new Tween(ioBack).to({y: 153.513}, 499).easing(Easing.Sinusoidal.In), 3056)
	.add(new Tween(ioBack).to({x: 412.287, y: 153.559, scale: 0.975, opacity: 0}, 1), 3555)
	.add(
		new Tween(ioBack).to({x: 328.403}, 1000).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.023],
				[0.47, 0.219, -0.157, -0.165, 0.177, 0.186],
				[1, 1, -0.177, -0.305, 0, 0],
			]),
		),
		3556,
	)
	.add(new Tween(ioBack).to({y: 209.548}, 1000).easing(cubicBezier(0.333, 0.28, 0.667, 0.754)), 3556)
	.add(new Tween(ioBack).to({scale: 1.25}, 1000).easing(Easing.Sinusoidal.Out), 3556)
	.add(new Tween(ioBack).to({opacity: 0}, 1000), 3556)
	.add(
		new Tween(ioBack).to({x: 227.726}, 999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.259],
				[0.54, 0.715, -0.18, -0.188, 0.153, 0.16],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		4556,
	)
	.add(new Tween(ioBack).to({y: 219.59}, 500).easing(Easing.Quadratic.Out), 4556)
	.add(new Tween(ioBack).to({scale: 0.975}, 999).easing(Easing.Sinusoidal.In), 4556)
	.add(new Tween(ioBack).to({opacity: 0}, 999), 4556)
	.add(new Tween(ioBack).to({y: 206.487}, 499).easing(Easing.Sinusoidal.In), 5056)
	.add(new Tween(ioBack).to({x: 227.713, y: 206.441, scale: 0.975, opacity: 1}, 1), 5555)
	.add(
		new Tween(ioBack).to({x: 311.597}, 1000).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.023],
				[0.47, 0.219, -0.157, -0.165, 0.177, 0.186],
				[1, 1, -0.177, -0.305, 0, 0],
			]),
		),
		5556,
	)
	.add(new Tween(ioBack).to({y: 150.452}, 1000).easing(cubicBezier(0.333, 0.28, 0.667, 0.754)), 5556)
	.add(new Tween(ioBack).to({scale: 0.7}, 1000).easing(Easing.Sinusoidal.Out), 5556)
	.add(new Tween(ioBack).to({opacity: 1}, 1000), 5556)
	.add(
		new Tween(ioBack).to({x: 412.274}, 999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.259],
				[0.54, 0.715, -0.18, -0.188, 0.153, 0.16],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		6556,
	)
	.add(new Tween(ioBack).to({y: 140.41}, 500).easing(Easing.Quadratic.Out), 6556)
	.add(new Tween(ioBack).to({scale: 0.975}, 999).easing(Easing.Sinusoidal.In), 6556)
	.add(new Tween(ioBack).to({opacity: 1}, 999), 6556)
	.add(new Tween(ioBack).to({y: 153.513}, 499).easing(Easing.Sinusoidal.In), 7056)
	.add(new Tween(ioBack).to({x: 412.287, y: 153.559, scale: 0.975, opacity: 0}, 1), 7555)
	.add(new Tween(ioBack).to({x: 396.134}, 444).easing(cubicBezier(0.333, -0.118, 0.667, 0.237)), 7556)
	.add(new Tween(ioBack).to({y: 178.711}, 444).easing(cubicBezier(0.333, 0.28, 0.667, 0.634)), 7556)
	.add(new Tween(ioBack).to({scale: 1.152, opacity: 0}, 444), 7556)
	// Europa (back)
	.add(new Tween(europaBack).to({x: 176.217}, 1111).easing(cubicBezier(0.333, 0.674, 0.667, 1.046)), 0)
	.add(new Tween(europaBack).to({y: 154.651}, 1111).easing(cubicBezier(0.333, 0.326, 0.667, 0.694)), 0)
	.add(
		new Tween(europaBack).to({scale: 0.975}, 1111).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.084],
				[0.108, 0.084, -0.036, -0.029, 0.072, 0.058],
				[0.323, 0.274, -0.072, -0.068, 0.226, 0.213],
				[1, 1, -0.226, -0.283, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(europaBack).to({opacity: 0}, 1111), 0)
	.add(new Tween(europaBack).to({x: 176.224, y: 154.615, scale: 0.975, opacity: 1}, 1), 1111)
	.add(
		new Tween(europaBack).to({x: 328.1}, 1999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, 0.014],
				[0.47, 0.283, -0.157, -0.167, 0.177, 0.189],
				[1, 1, -0.177, -0.262, 0, 0],
			]),
		),
		1112,
	)
	.add(
		new Tween(europaBack).to({y: 133.988}, 1999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.167, 0.579],
				[0.5, 1.216, -0.167, -0.189, 0.086, 0.093],
				[0.757, 1.297, -0.086, 0.04, 0.081, -0.04],
				[1, 1, -0.081, 0.156, 0, 0],
			]),
		),
		1112,
	)
	.add(new Tween(europaBack).to({scale: 0.7}, 1999).easing(Easing.Sinusoidal.Out), 1112)
	.add(new Tween(europaBack).to({opacity: 1}, 1999), 1112)
	.add(
		new Tween(europaBack).to({x: 463.783}, 2000).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.296],
				[0.532, 0.767, -0.177, -0.185, 0.156, 0.162],
				[1, 1, -0.156, 0.013, 0, 0],
			]),
		),
		3111,
	)
	.add(new Tween(europaBack).to({y: 205.349}, 2000).easing(cubicBezier(0.333, 0.186, 0.667, 0.659)), 3111)
	.add(new Tween(europaBack).to({scale: 0.975}, 2000).easing(Easing.Sinusoidal.In), 3111)
	.add(new Tween(europaBack).to({opacity: 1}, 2000), 3111)
	.add(new Tween(europaBack).to({x: 463.776, y: 205.385, scale: 0.975, opacity: 0}, 1), 5111)
	.add(
		new Tween(europaBack).to({x: 311.9}, 1999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, 0.014],
				[0.47, 0.283, -0.157, -0.167, 0.177, 0.189],
				[1, 1, -0.177, -0.262, 0, 0],
			]),
		),
		5112,
	)
	.add(
		new Tween(europaBack).to({y: 226.012}, 1999).easing(
			curveEasing([
				[0, 0, 0, 0, 0.167, 0.579],
				[0.5, 1.216, -0.167, -0.189, 0.086, 0.093],
				[0.757, 1.297, -0.086, 0.04, 0.081, -0.04],
				[1, 1, -0.081, 0.156, 0, 0],
			]),
		),
		5112,
	)
	.add(new Tween(europaBack).to({scale: 1.25}, 1999).easing(Easing.Sinusoidal.Out), 5112)
	.add(new Tween(europaBack).to({opacity: 0}, 1999), 5112)
	.add(new Tween(europaBack).to({x: 221.364}, 889).easing(cubicBezier(0.333, 0.371, 0.667, 0.73)), 7111)
	.add(new Tween(europaBack).to({y: 198.95}, 889).easing(cubicBezier(0.333, 0.214, 0.667, 0.585)), 7111)
	.add(new Tween(europaBack).to({scale: 1.186}, 889).easing(Easing.Sinusoidal.In), 7111)
	.add(new Tween(europaBack).to({opacity: 0}, 889), 7111)
	// Titan (back)
	.add(new Tween(titanBack).to({x: 313.376}, 148).easing(cubicBezier(0.333, 0.316, 0.667, 0.657)), 0)
	.add(new Tween(titanBack).to({y: 117.631}, 148).easing(cubicBezier(0.333, 0.453, 0.667, 0.786)), 0)
	.add(new Tween(titanBack).to({scale: 0.7, opacity: 1}, 148), 0)
	.add(
		new Tween(titanBack).to({x: 514.913}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.268],
				[0.53, 0.726, -0.177, -0.188, 0.157, 0.167],
				[1, 1, -0.157, -0.01, 0, 0],
			]),
		),
		148,
	)
	.add(
		new Tween(titanBack).to({y: 159.393}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, -0.064],
				[0.25, -0.074, -0.083, -0.014, 0.078, 0.016],
				[0.485, 0.073, -0.078, -0.083, 0.172, 0.184],
				[1, 1, -0.172, -0.402, 0, 0],
			]),
		),
		148,
	)
	.add(new Tween(titanBack).to({scale: 0.974}, 666).easing(Easing.Sinusoidal.In), 148)
	.add(new Tween(titanBack).to({opacity: 1}, 666), 148)
	.add(new Tween(titanBack).to({x: 514.929, y: 159.54, scale: 0.975, opacity: 0}, 1), 814)
	.add(
		new Tween(titanBack).to({x: 326.777}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.007],
				[0.47, 0.246, -0.157, -0.166, 0.177, 0.187],
				[1, 1, -0.177, -0.287, 0, 0],
			]),
		),
		815,
	)
	.add(
		new Tween(titanBack).to({y: 242.353}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.182, 0.215],
				[0.547, 0.656, -0.182, -0.194, 0.151, 0.16],
				[1, 1, -0.151, -0.06, 0, 0],
			]),
		),
		815,
	)
	.add(new Tween(titanBack).to({scale: 1.25}, 666).easing(Easing.Sinusoidal.Out), 815)
	.add(new Tween(titanBack).to({opacity: 0}, 666), 815)
	.add(
		new Tween(titanBack).to({x: 125.076}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.269],
				[0.532, 0.729, -0.177, -0.187, 0.156, 0.164],
				[1, 1, -0.156, -0.01, 0, 0],
			]),
		),
		1481,
	)
	.add(
		new Tween(titanBack).to({y: 200.509}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.081, -0.062],
				[0.243, -0.076, -0.081, -0.012, 0.078, 0.013],
				[0.478, 0.065, -0.078, -0.082, 0.174, 0.182],
				[1, 1, -0.174, -0.409, 0, 0],
			]),
		),
		1481,
	)
	.add(new Tween(titanBack).to({scale: 0.975}, 667).easing(Easing.Sinusoidal.In), 1481)
	.add(new Tween(titanBack).to({opacity: 0}, 667), 1481)
	.add(new Tween(titanBack).to({x: 125.061, y: 200.362, scale: 0.974, opacity: 1}, 1), 2148)
	.add(
		new Tween(titanBack).to({x: 313.529}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.007],
				[0.47, 0.247, -0.157, -0.166, 0.177, 0.187],
				[1, 1, -0.177, -0.287, 0, 0],
			]),
		),
		2149,
	)
	.add(
		new Tween(titanBack).to({y: 117.615}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.213],
				[0.54, 0.649, -0.18, -0.193, 0.153, 0.164],
				[1, 1, -0.153, -0.06, 0, 0],
			]),
		),
		2149,
	)
	.add(new Tween(titanBack).to({scale: 0.7}, 666).easing(Easing.Sinusoidal.Out), 2149)
	.add(new Tween(titanBack).to({opacity: 1}, 666), 2149)
	.add(
		new Tween(titanBack).to({x: 514.919}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.27],
				[0.532, 0.728, -0.177, -0.187, 0.156, 0.164],
				[1, 1, -0.156, -0.01, 0, 0],
			]),
		),
		2815,
	)
	.add(
		new Tween(titanBack).to({y: 159.442}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, -0.063],
				[0.25, -0.074, -0.083, -0.014, 0.078, 0.016],
				[0.485, 0.074, -0.078, -0.083, 0.172, 0.184],
				[1, 1, -0.172, -0.402, 0, 0],
			]),
		),
		2815,
	)
	.add(new Tween(titanBack).to({scale: 0.975}, 666).easing(Easing.Sinusoidal.In), 2815)
	.add(new Tween(titanBack).to({opacity: 1}, 666), 2815)
	.add(new Tween(titanBack).to({x: 514.934, y: 159.589, scale: 0.975, opacity: 0}, 1), 3481)
	.add(
		new Tween(titanBack).to({x: 326.624}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.007],
				[0.47, 0.246, -0.157, -0.166, 0.177, 0.187],
				[1, 1, -0.177, -0.287, 0, 0],
			]),
		),
		3482,
	)
	.add(
		new Tween(titanBack).to({y: 242.369}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.213],
				[0.54, 0.648, -0.18, -0.193, 0.153, 0.164],
				[1, 1, -0.153, -0.06, 0, 0],
			]),
		),
		3482,
	)
	.add(new Tween(titanBack).to({scale: 1.25}, 666).easing(Easing.Sinusoidal.Out), 3482)
	.add(new Tween(titanBack).to({opacity: 0}, 666), 3482)
	.add(
		new Tween(titanBack).to({x: 125.087}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.268],
				[0.53, 0.726, -0.177, -0.188, 0.157, 0.167],
				[1, 1, -0.157, -0.01, 0, 0],
			]),
		),
		4148,
	)
	.add(
		new Tween(titanBack).to({y: 200.607}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, -0.064],
				[0.25, -0.074, -0.083, -0.014, 0.078, 0.016],
				[0.485, 0.073, -0.078, -0.083, 0.172, 0.184],
				[1, 1, -0.172, -0.402, 0, 0],
			]),
		),
		4148,
	)
	.add(new Tween(titanBack).to({scale: 0.976}, 666).easing(Easing.Sinusoidal.In), 4148)
	.add(new Tween(titanBack).to({opacity: 0}, 666), 4148)
	.add(new Tween(titanBack).to({x: 125.071, y: 200.46, scale: 0.975, opacity: 1}, 1), 4814)
	.add(
		new Tween(titanBack).to({x: 313.223}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.007],
				[0.47, 0.246, -0.157, -0.166, 0.177, 0.187],
				[1, 1, -0.177, -0.287, 0, 0],
			]),
		),
		4815,
	)
	.add(
		new Tween(titanBack).to({y: 117.647}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.182, 0.215],
				[0.547, 0.656, -0.182, -0.194, 0.151, 0.16],
				[1, 1, -0.151, -0.06, 0, 0],
			]),
		),
		4815,
	)
	.add(new Tween(titanBack).to({scale: 0.7}, 666).easing(Easing.Sinusoidal.Out), 4815)
	.add(new Tween(titanBack).to({opacity: 1}, 666), 4815)
	.add(
		new Tween(titanBack).to({x: 514.924}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.269],
				[0.532, 0.729, -0.177, -0.187, 0.156, 0.164],
				[1, 1, -0.156, -0.01, 0, 0],
			]),
		),
		5481,
	)
	.add(
		new Tween(titanBack).to({y: 159.491}, 667).easing(
			curveEasing([
				[0, 0, 0, 0, 0.081, -0.062],
				[0.243, -0.076, -0.081, -0.012, 0.078, 0.013],
				[0.478, 0.065, -0.078, -0.082, 0.174, 0.182],
				[1, 1, -0.174, -0.409, 0, 0],
			]),
		),
		5481,
	)
	.add(new Tween(titanBack).to({scale: 0.975}, 667).easing(Easing.Sinusoidal.In), 5481)
	.add(new Tween(titanBack).to({opacity: 1}, 667), 5481)
	.add(new Tween(titanBack).to({x: 514.939, y: 159.638, scale: 0.976, opacity: 0}, 1), 6148)
	.add(
		new Tween(titanBack).to({x: 326.471}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.157, -0.007],
				[0.47, 0.247, -0.157, -0.166, 0.177, 0.187],
				[1, 1, -0.177, -0.287, 0, 0],
			]),
		),
		6149,
	)
	.add(
		new Tween(titanBack).to({y: 242.385}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.213],
				[0.54, 0.649, -0.18, -0.193, 0.153, 0.164],
				[1, 1, -0.153, -0.06, 0, 0],
			]),
		),
		6149,
	)
	.add(new Tween(titanBack).to({scale: 1.25}, 666).easing(Easing.Sinusoidal.Out), 6149)
	.add(new Tween(titanBack).to({opacity: 0}, 666), 6149)
	.add(
		new Tween(titanBack).to({x: 125.081}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.177, 0.27],
				[0.532, 0.728, -0.177, -0.187, 0.156, 0.164],
				[1, 1, -0.156, -0.01, 0, 0],
			]),
		),
		6815,
	)
	.add(
		new Tween(titanBack).to({y: 200.558}, 666).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, -0.063],
				[0.25, -0.074, -0.083, -0.014, 0.078, 0.016],
				[0.485, 0.074, -0.078, -0.083, 0.172, 0.184],
				[1, 1, -0.172, -0.402, 0, 0],
			]),
		),
		6815,
	)
	.add(new Tween(titanBack).to({scale: 0.975}, 666).easing(Easing.Sinusoidal.In), 6815)
	.add(new Tween(titanBack).to({opacity: 0}, 666), 6815)
	.add(new Tween(titanBack).to({x: 125.066, y: 200.411, scale: 0.975, opacity: 1}, 1), 7481)
	.add(
		new Tween(titanBack).to({x: 247.171}, 518).easing(
			curveEasing([
				[0, 0, 0, 0, 0.159, -0.009],
				[0.478, 0.235, -0.159, -0.163, 0.174, 0.179],
				[1, 1, -0.174, -0.315, 0, 0],
			]),
		),
		7482,
	)
	.add(new Tween(titanBack).to({y: 128.393}, 518).easing(cubicBezier(0.333, 0.351, 0.667, 0.772)), 7482)
	.add(
		new Tween(titanBack).to({scale: 0.717}, 518).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.152],
				[0.175, 0.227, -0.058, -0.074, 0.117, 0.149],
				[0.527, 0.641, -0.117, -0.122, 0.104, 0.108],
				[0.84, 0.912, -0.104, -0.07, 0.053, 0.036],
				[1, 1, -0.053, 0.062, 0, 0],
			]),
		),
		7482,
	)
	.add(new Tween(titanBack).to({opacity: 1}, 518), 7482)
	// Star 01
	.add(new Tween(star01).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(star01).to({opacity: 0.1}, 1000).easing(Easing.Sinusoidal.Out), 1000)
	.add(new Tween(star01).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 2000)
	.add(new Tween(star01).to({opacity: 0.9}, 1000).easing(Easing.Sinusoidal.Out), 3000)
	.add(new Tween(star01).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 4000)
	.add(new Tween(star01).to({opacity: 0.1}, 1000).easing(Easing.Sinusoidal.Out), 5000)
	.add(new Tween(star01).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 6000)
	.add(new Tween(star01).to({opacity: 0.9}, 1000).easing(Easing.Sinusoidal.Out), 7000)
	// Star 02
	.add(new Tween(star02).to({opacity: 0.5}, 297), 0)
	.add(new Tween(star02).to({opacity: 0.1}, 666).easing(Easing.Sinusoidal.Out), 297)
	.add(new Tween(star02).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 963)
	.add(new Tween(star02).to({opacity: 0.9}, 667).easing(Easing.Sinusoidal.Out), 1630)
	.add(new Tween(star02).to({opacity: 0.5}, 666).easing(Easing.Sinusoidal.In), 2297)
	.add(new Tween(star02).to({opacity: 0.1}, 667).easing(Easing.Sinusoidal.Out), 2963)
	.add(new Tween(star02).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 3630)
	.add(new Tween(star02).to({opacity: 0.9}, 666).easing(Easing.Sinusoidal.Out), 4297)
	.add(new Tween(star02).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 4963)
	.add(new Tween(star02).to({opacity: 0.1}, 667).easing(Easing.Sinusoidal.Out), 5630)
	.add(new Tween(star02).to({opacity: 0.5}, 666).easing(Easing.Sinusoidal.In), 6297)
	.add(new Tween(star02).to({opacity: 0.9}, 667).easing(Easing.Sinusoidal.Out), 6963)
	.add(new Tween(star02).to({opacity: 0.757}, 370).easing(Easing.Sinusoidal.In), 7630)
	// Star 03
	.add(new Tween(star03).to({opacity: 0.1}, 260).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(star03).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 260)
	.add(new Tween(star03).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 760)
	.add(new Tween(star03).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 1260)
	.add(new Tween(star03).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 1760)
	.add(new Tween(star03).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 2260)
	.add(new Tween(star03).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 2760)
	.add(new Tween(star03).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 3260)
	.add(new Tween(star03).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 3760)
	.add(new Tween(star03).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 4260)
	.add(new Tween(star03).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 4760)
	.add(new Tween(star03).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 5260)
	.add(new Tween(star03).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 5760)
	.add(new Tween(star03).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 6260)
	.add(new Tween(star03).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 6760)
	.add(new Tween(star03).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 7260)
	.add(new Tween(star03).to({opacity: 0.226}, 240), 7760)
	// Star 04
	.add(new Tween(star04).to({opacity: 0.1}, 890).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(star04).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 890)
	.add(new Tween(star04).to({opacity: 0.9}, 1000).easing(Easing.Sinusoidal.Out), 1890)
	.add(new Tween(star04).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 2890)
	.add(new Tween(star04).to({opacity: 0.1}, 1000).easing(Easing.Sinusoidal.Out), 3890)
	.add(new Tween(star04).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 4890)
	.add(new Tween(star04).to({opacity: 0.9}, 1000).easing(Easing.Sinusoidal.Out), 5890)
	.add(new Tween(star04).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 6890)
	.add(new Tween(star04).to({opacity: 0.431}, 110), 7890)
	// Star 05
	.add(
		new Tween(star05).to({opacity: 0.5}, 520).easing(
			curveEasing([
				[0, 0, 0, 0, 0.037, -0.018],
				[0.11, 0.057, -0.037, -0.022, 0.073, 0.045],
				[0.33, 0.222, -0.073, -0.065, 0.223, 0.199],
				[1, 1, -0.223, -0.291, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(star05).to({opacity: 0.9}, 667).easing(Easing.Sinusoidal.Out), 520)
	.add(new Tween(star05).to({opacity: 0.5}, 666).easing(Easing.Sinusoidal.In), 1187)
	.add(new Tween(star05).to({opacity: 0.1}, 667).easing(Easing.Sinusoidal.Out), 1853)
	.add(new Tween(star05).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 2520)
	.add(new Tween(star05).to({opacity: 0.9}, 666).easing(Easing.Sinusoidal.Out), 3187)
	.add(new Tween(star05).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 3853)
	.add(new Tween(star05).to({opacity: 0.1}, 667).easing(Easing.Sinusoidal.Out), 4520)
	.add(new Tween(star05).to({opacity: 0.5}, 666).easing(Easing.Sinusoidal.In), 5187)
	.add(new Tween(star05).to({opacity: 0.9}, 667).easing(Easing.Sinusoidal.Out), 5853)
	.add(new Tween(star05).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 6520)
	.add(new Tween(star05).to({opacity: 0.1}, 666).easing(Easing.Sinusoidal.Out), 7187)
	.add(new Tween(star05).to({opacity: 0.124}, 147), 7853)
	// Star 06
	.add(new Tween(star06).to({opacity: 0.9}, 150), 0)
	.add(new Tween(star06).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 150)
	.add(new Tween(star06).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 650)
	.add(new Tween(star06).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 1150)
	.add(new Tween(star06).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 1650)
	.add(new Tween(star06).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 2150)
	.add(new Tween(star06).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 2650)
	.add(new Tween(star06).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 3150)
	.add(new Tween(star06).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 3650)
	.add(new Tween(star06).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 4150)
	.add(new Tween(star06).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 4650)
	.add(new Tween(star06).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 5150)
	.add(new Tween(star06).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 5650)
	.add(new Tween(star06).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 6150)
	.add(new Tween(star06).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 6650)
	.add(new Tween(star06).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 7150)
	.add(
		new Tween(star06).to({opacity: 0.856}, 350).easing(
			curveEasing([
				[0, 0, 0, 0, 0.222, 0.275],
				[0.667, 0.753, -0.222, -0.204, 0.073, 0.067],
				[0.887, 0.931, -0.073, -0.051, 0.038, 0.026],
				[1, 1, -0.038, 0.021, 0, 0],
			]),
		),
		7650,
	)
	// Star 07
	.add(
		new Tween(star07).to({opacity: 0.5}, 780).easing(
			curveEasing([
				[0, 0, 0, 0, 0.037, -0.018],
				[0.11, 0.057, -0.037, -0.022, 0.073, 0.045],
				[0.33, 0.222, -0.073, -0.065, 0.223, 0.199],
				[1, 1, -0.223, -0.291, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(star07).to({opacity: 0.9}, 1000).easing(Easing.Sinusoidal.Out), 780)
	.add(new Tween(star07).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 1780)
	.add(new Tween(star07).to({opacity: 0.1}, 1000).easing(Easing.Sinusoidal.Out), 2780)
	.add(new Tween(star07).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 3780)
	.add(new Tween(star07).to({opacity: 0.9}, 1000).easing(Easing.Sinusoidal.Out), 4780)
	.add(new Tween(star07).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 5780)
	.add(new Tween(star07).to({opacity: 0.1}, 1000).easing(Easing.Sinusoidal.Out), 6780)
	.add(new Tween(star07).to({opacity: 0.124}, 220), 7780)
	// Star 08
	.add(new Tween(star08).to({opacity: 0.9}, 77), 0)
	.add(new Tween(star08).to({opacity: 0.5}, 666).easing(Easing.Sinusoidal.In), 77)
	.add(new Tween(star08).to({opacity: 0.1}, 667).easing(Easing.Sinusoidal.Out), 743)
	.add(new Tween(star08).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 1410)
	.add(new Tween(star08).to({opacity: 0.9}, 666).easing(Easing.Sinusoidal.Out), 2077)
	.add(new Tween(star08).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 2743)
	.add(new Tween(star08).to({opacity: 0.1}, 667).easing(Easing.Sinusoidal.Out), 3410)
	.add(new Tween(star08).to({opacity: 0.5}, 666).easing(Easing.Sinusoidal.In), 4077)
	.add(new Tween(star08).to({opacity: 0.9}, 667).easing(Easing.Sinusoidal.Out), 4743)
	.add(new Tween(star08).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 5410)
	.add(new Tween(star08).to({opacity: 0.1}, 666).easing(Easing.Sinusoidal.Out), 6077)
	.add(new Tween(star08).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 6743)
	.add(
		new Tween(star08).to({opacity: 0.893}, 590).easing(
			curveEasing([
				[0, 0, 0, 0, 0.224, 0.317],
				[0.672, 0.819, -0.224, -0.188, 0.072, 0.061],
				[0.89, 0.962, -0.072, -0.034, 0.037, 0.017],
				[1, 1, -0.037, 0.036, 0, 0],
			]),
		),
		7410,
	)
	// Star 09
	.add(new Tween(star09).to({opacity: 0.1}, 40), 0)
	.add(new Tween(star09).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 40)
	.add(new Tween(star09).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 540)
	.add(new Tween(star09).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 1040)
	.add(new Tween(star09).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 1540)
	.add(new Tween(star09).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 2040)
	.add(new Tween(star09).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 2540)
	.add(new Tween(star09).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 3040)
	.add(new Tween(star09).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 3540)
	.add(new Tween(star09).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 4040)
	.add(new Tween(star09).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 4540)
	.add(new Tween(star09).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 5040)
	.add(new Tween(star09).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 5540)
	.add(new Tween(star09).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 6040)
	.add(new Tween(star09).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 6540)
	.add(new Tween(star09).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 7040)
	.add(
		new Tween(star09).to({opacity: 0.103}, 460).easing(
			curveEasing([
				[0, 0, 0, 0, 0.216, 0.314],
				[0.647, 0.811, -0.216, -0.188, 0.118, 0.102],
				[1, 1, -0.118, -0.068, 0, 0],
			]),
		),
		7540,
	)
	// Star 10
	.add(new Tween(star10).to({opacity: 0.9}, 670).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(star10).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 670)
	.add(new Tween(star10).to({opacity: 0.1}, 1000).easing(Easing.Sinusoidal.Out), 1670)
	.add(new Tween(star10).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 2670)
	.add(new Tween(star10).to({opacity: 0.9}, 1000).easing(Easing.Sinusoidal.Out), 3670)
	.add(new Tween(star10).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 4670)
	.add(new Tween(star10).to({opacity: 0.1}, 1000).easing(Easing.Sinusoidal.Out), 5670)
	.add(new Tween(star10).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 6670)
	.add(new Tween(star10).to({opacity: 0.698}, 330), 7670)
	// Star 11
	.add(new Tween(star11).to({opacity: 0.1}, 300).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(star11).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 300)
	.add(new Tween(star11).to({opacity: 0.9}, 666).easing(Easing.Sinusoidal.Out), 967)
	.add(new Tween(star11).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 1633)
	.add(new Tween(star11).to({opacity: 0.1}, 667).easing(Easing.Sinusoidal.Out), 2300)
	.add(new Tween(star11).to({opacity: 0.5}, 666).easing(Easing.Sinusoidal.In), 2967)
	.add(new Tween(star11).to({opacity: 0.9}, 667).easing(Easing.Sinusoidal.Out), 3633)
	.add(new Tween(star11).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 4300)
	.add(new Tween(star11).to({opacity: 0.1}, 666).easing(Easing.Sinusoidal.Out), 4967)
	.add(new Tween(star11).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 5633)
	.add(new Tween(star11).to({opacity: 0.9}, 667).easing(Easing.Sinusoidal.Out), 6300)
	.add(new Tween(star11).to({opacity: 0.5}, 666).easing(Easing.Sinusoidal.In), 6967)
	.add(
		new Tween(star11).to({opacity: 0.196}, 367).easing(
			curveEasing([
				[0, 0, 0, 0, 0.03, 0.003],
				[0.09, 0.101, -0.03, -0.034, 0.058, 0.065],
				[0.263, 0.295, -0.058, -0.064, 0.164, 0.182],
				[0.755, 0.798, -0.164, -0.149, 0.082, 0.074],
				[1, 1, -0.082, -0.017, 0, 0],
			]),
		),
		7633,
	)
	// Star 12
	.add(
		new Tween(star12).to({opacity: 0.5}, 430).easing(
			curveEasing([
				[0, 0, 0, 0, 0.037, -0.023],
				[0.11, 0.043, -0.037, -0.018, 0.072, 0.036],
				[0.325, 0.189, -0.072, -0.061, 0.225, 0.191],
				[1, 1, -0.225, -0.312, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(star12).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 430)
	.add(new Tween(star12).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 930)
	.add(new Tween(star12).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 1430)
	.add(new Tween(star12).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 1930)
	.add(new Tween(star12).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 2430)
	.add(new Tween(star12).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 2930)
	.add(new Tween(star12).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 3430)
	.add(new Tween(star12).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 3930)
	.add(new Tween(star12).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 4430)
	.add(new Tween(star12).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 4930)
	.add(new Tween(star12).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 5430)
	.add(new Tween(star12).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 5930)
	.add(new Tween(star12).to({opacity: 0.1}, 500).easing(Easing.Sinusoidal.Out), 6430)
	.add(new Tween(star12).to({opacity: 0.5}, 500).easing(Easing.Sinusoidal.In), 6930)
	.add(new Tween(star12).to({opacity: 0.9}, 500).easing(Easing.Sinusoidal.Out), 7430)
	.add(new Tween(star12).to({opacity: 0.89}, 70), 7930)
	// Star 13
	.add(
		new Tween(star13).to({opacity: 0.5}, 560).easing(
			curveEasing([
				[0, 0, 0, 0, 0.038, 0.002],
				[0.113, 0.086, -0.038, -0.03, 0.073, 0.06],
				[0.333, 0.281, -0.073, -0.07, 0.222, 0.212],
				[1, 1, -0.222, -0.254, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(star13).to({opacity: 0.1}, 1000).easing(Easing.Sinusoidal.Out), 560)
	.add(new Tween(star13).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 1560)
	.add(new Tween(star13).to({opacity: 0.9}, 1000).easing(Easing.Sinusoidal.Out), 2560)
	.add(new Tween(star13).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 3560)
	.add(new Tween(star13).to({opacity: 0.1}, 1000).easing(Easing.Sinusoidal.Out), 4560)
	.add(new Tween(star13).to({opacity: 0.5}, 1000).easing(Easing.Sinusoidal.In), 5560)
	.add(new Tween(star13).to({opacity: 0.9}, 1000).easing(Easing.Sinusoidal.Out), 6560)
	.add(new Tween(star13).to({opacity: 0.808}, 440).easing(Easing.Sinusoidal.In), 7560)
	// Star 14
	.add(new Tween(star14).to({opacity: 0.9}, 523).easing(Easing.Sinusoidal.Out), 0)
	.add(new Tween(star14).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 523)
	.add(new Tween(star14).to({opacity: 0.1}, 667).easing(Easing.Sinusoidal.Out), 1190)
	.add(new Tween(star14).to({opacity: 0.5}, 666).easing(Easing.Sinusoidal.In), 1857)
	.add(new Tween(star14).to({opacity: 0.9}, 667).easing(Easing.Sinusoidal.Out), 2523)
	.add(new Tween(star14).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 3190)
	.add(new Tween(star14).to({opacity: 0.1}, 666).easing(Easing.Sinusoidal.Out), 3857)
	.add(new Tween(star14).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 4523)
	.add(new Tween(star14).to({opacity: 0.9}, 667).easing(Easing.Sinusoidal.Out), 5190)
	.add(new Tween(star14).to({opacity: 0.5}, 666).easing(Easing.Sinusoidal.In), 5857)
	.add(new Tween(star14).to({opacity: 0.1}, 667).easing(Easing.Sinusoidal.Out), 6523)
	.add(new Tween(star14).to({opacity: 0.5}, 667).easing(Easing.Sinusoidal.In), 7190)
	.add(new Tween(star14).to({opacity: 0.633}, 143), 7857)
