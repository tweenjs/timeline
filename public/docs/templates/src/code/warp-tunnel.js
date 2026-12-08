// Warp tunnel: rings of light in perspective.
// A template for the tween.js timeline editor: it comes in a templates pack (File › Import templates).

import {Easing, cubicBezier, curveEasing, Timeline, Tween} from '@tweenjs/tween.js'

const light101 = {
	name: 'Light 1.01',
	shape: 'circle',
	color: '#4dabf7',
	width: 10,
	height: 10,
	x: 384.498,
	y: 545.786,
	scale: 4.286,
	rotation: 0,
	opacity: 0,
}
const light102 = {
	name: 'Light 1.02',
	shape: 'circle',
	color: '#4dabf7',
	width: 10,
	height: 10,
	x: 157.176,
	y: 513.838,
	scale: 4.286,
	rotation: 0,
	opacity: 0,
}
const light103 = {
	name: 'Light 1.03',
	shape: 'circle',
	color: '#4dabf7',
	width: 10,
	height: 10,
	x: -7.952,
	y: 354.375,
	scale: 4.286,
	rotation: 0,
	opacity: 0,
}
const light104 = {
	name: 'Light 1.04',
	shape: 'circle',
	color: '#4dabf7',
	width: 10,
	height: 10,
	x: -47.814,
	y: 128.307,
	scale: 4.286,
	rotation: 0,
	opacity: 0,
}
const light105 = {
	name: 'Light 1.05',
	shape: 'circle',
	color: '#4dabf7',
	width: 10,
	height: 10,
	x: 52.817,
	y: -78.016,
	scale: 4.286,
	rotation: 0,
	opacity: 0,
}
const light106 = {
	name: 'Light 1.06',
	shape: 'circle',
	color: '#4dabf7',
	width: 10,
	height: 10,
	x: 255.502,
	y: -185.786,
	scale: 4.286,
	rotation: 0,
	opacity: 0,
}
const light107 = {
	name: 'Light 1.07',
	shape: 'circle',
	color: '#4dabf7',
	width: 10,
	height: 10,
	x: 482.824,
	y: -153.838,
	scale: 4.286,
	rotation: 0,
	opacity: 0,
}
const light108 = {
	name: 'Light 1.08',
	shape: 'circle',
	color: '#4dabf7',
	width: 10,
	height: 10,
	x: 647.952,
	y: 5.625,
	scale: 4.286,
	rotation: 0,
	opacity: 0,
}
const light109 = {
	name: 'Light 1.09',
	shape: 'circle',
	color: '#4dabf7',
	width: 10,
	height: 10,
	x: 687.814,
	y: 231.693,
	scale: 4.286,
	rotation: 0,
	opacity: 0,
}
const light110 = {
	name: 'Light 1.10',
	shape: 'circle',
	color: '#4dabf7',
	width: 10,
	height: 10,
	x: 587.183,
	y: 438.016,
	scale: 4.286,
	rotation: 0,
	opacity: 0,
}
const light201 = {
	name: 'Light 2.01',
	shape: 'circle',
	color: '#74c0fc',
	width: 10,
	height: 10,
	x: 347.913,
	y: 201.808,
	scale: 0.409,
	rotation: 0,
	opacity: 1,
}
const light202 = {
	name: 'Light 2.02',
	shape: 'circle',
	color: '#74c0fc',
	width: 10,
	height: 10,
	x: 329.764,
	y: 214.05,
	scale: 0.409,
	rotation: 0,
	opacity: 1,
}
const light203 = {
	name: 'Light 2.03',
	shape: 'circle',
	color: '#74c0fc',
	width: 10,
	height: 10,
	x: 307.885,
	y: 213.286,
	scale: 0.409,
	rotation: 0,
	opacity: 1,
}
const light204 = {
	name: 'Light 2.04',
	shape: 'circle',
	color: '#74c0fc',
	width: 10,
	height: 10,
	x: 290.634,
	y: 199.808,
	scale: 0.409,
	rotation: 0,
	opacity: 1,
}
const light205 = {
	name: 'Light 2.05',
	shape: 'circle',
	color: '#74c0fc',
	width: 10,
	height: 10,
	x: 284.599,
	y: 178.764,
	scale: 0.409,
	rotation: 0,
	opacity: 1,
}
const light206 = {
	name: 'Light 2.06',
	shape: 'circle',
	color: '#74c0fc',
	width: 10,
	height: 10,
	x: 292.087,
	y: 158.192,
	scale: 0.409,
	rotation: 0,
	opacity: 1,
}
const light207 = {
	name: 'Light 2.07',
	shape: 'circle',
	color: '#74c0fc',
	width: 10,
	height: 10,
	x: 310.236,
	y: 145.95,
	scale: 0.409,
	rotation: 0,
	opacity: 1,
}
const light208 = {
	name: 'Light 2.08',
	shape: 'circle',
	color: '#74c0fc',
	width: 10,
	height: 10,
	x: 332.115,
	y: 146.714,
	scale: 0.409,
	rotation: 0,
	opacity: 1,
}
const light209 = {
	name: 'Light 2.09',
	shape: 'circle',
	color: '#74c0fc',
	width: 10,
	height: 10,
	x: 349.366,
	y: 160.192,
	scale: 0.409,
	rotation: 0,
	opacity: 1,
}
const light210 = {
	name: 'Light 2.10',
	shape: 'circle',
	color: '#74c0fc',
	width: 10,
	height: 10,
	x: 355.401,
	y: 181.236,
	scale: 0.409,
	rotation: 0,
	opacity: 1,
}
const light301 = {
	name: 'Light 3.01',
	shape: 'circle',
	color: '#b197fc',
	width: 10,
	height: 10,
	x: 331.074,
	y: 224.415,
	scale: 0.528,
	rotation: 0,
	opacity: 1,
}
const light302 = {
	name: 'Light 3.02',
	shape: 'circle',
	color: '#b197fc',
	width: 10,
	height: 10,
	x: 302.853,
	y: 222.442,
	scale: 0.528,
	rotation: 0,
	opacity: 1,
}
const light303 = {
	name: 'Light 3.03',
	shape: 'circle',
	color: '#b197fc',
	width: 10,
	height: 10,
	x: 281.181,
	y: 204.257,
	scale: 0.528,
	rotation: 0,
	opacity: 1,
}
const light304 = {
	name: 'Light 3.04',
	shape: 'circle',
	color: '#b197fc',
	width: 10,
	height: 10,
	x: 274.337,
	y: 176.807,
	scale: 0.528,
	rotation: 0,
	opacity: 1,
}
const light305 = {
	name: 'Light 3.05',
	shape: 'circle',
	color: '#b197fc',
	width: 10,
	height: 10,
	x: 284.935,
	y: 150.577,
	scale: 0.528,
	rotation: 0,
	opacity: 1,
}
const light306 = {
	name: 'Light 3.06',
	shape: 'circle',
	color: '#b197fc',
	width: 10,
	height: 10,
	x: 308.926,
	y: 135.585,
	scale: 0.528,
	rotation: 0,
	opacity: 1,
}
const light307 = {
	name: 'Light 3.07',
	shape: 'circle',
	color: '#b197fc',
	width: 10,
	height: 10,
	x: 337.147,
	y: 137.558,
	scale: 0.528,
	rotation: 0,
	opacity: 1,
}
const light308 = {
	name: 'Light 3.08',
	shape: 'circle',
	color: '#b197fc',
	width: 10,
	height: 10,
	x: 358.819,
	y: 155.743,
	scale: 0.528,
	rotation: 0,
	opacity: 1,
}
const light309 = {
	name: 'Light 3.09',
	shape: 'circle',
	color: '#b197fc',
	width: 10,
	height: 10,
	x: 365.663,
	y: 183.193,
	scale: 0.528,
	rotation: 0,
	opacity: 1,
}
const light310 = {
	name: 'Light 3.10',
	shape: 'circle',
	color: '#b197fc',
	width: 10,
	height: 10,
	x: 355.065,
	y: 209.423,
	scale: 0.528,
	rotation: 0,
	opacity: 1,
}
const light401 = {
	name: 'Light 4.01',
	shape: 'circle',
	color: '#f783ac',
	width: 10,
	height: 10,
	x: 293.694,
	y: 239.085,
	scale: 0.746,
	rotation: 0,
	opacity: 1,
}
const light402 = {
	name: 'Light 4.02',
	shape: 'circle',
	color: '#f783ac',
	width: 10,
	height: 10,
	x: 263.988,
	y: 212.338,
	scale: 0.746,
	rotation: 0,
	opacity: 1,
}
const light403 = {
	name: 'Light 4.03',
	shape: 'circle',
	color: '#f783ac',
	width: 10,
	height: 10,
	x: 255.678,
	y: 173.239,
	scale: 0.746,
	rotation: 0,
	opacity: 1,
}
const light404 = {
	name: 'Light 4.04',
	shape: 'circle',
	color: '#f783ac',
	width: 10,
	height: 10,
	x: 271.936,
	y: 136.723,
	scale: 0.746,
	rotation: 0,
	opacity: 1,
}
const light405 = {
	name: 'Light 4.05',
	shape: 'circle',
	color: '#f783ac',
	width: 10,
	height: 10,
	x: 306.553,
	y: 116.737,
	scale: 0.746,
	rotation: 0,
	opacity: 1,
}
const light406 = {
	name: 'Light 4.06',
	shape: 'circle',
	color: '#f783ac',
	width: 10,
	height: 10,
	x: 346.306,
	y: 120.915,
	scale: 0.746,
	rotation: 0,
	opacity: 1,
}
const light407 = {
	name: 'Light 4.07',
	shape: 'circle',
	color: '#f783ac',
	width: 10,
	height: 10,
	x: 376.012,
	y: 147.662,
	scale: 0.746,
	rotation: 0,
	opacity: 1,
}
const light408 = {
	name: 'Light 4.08',
	shape: 'circle',
	color: '#f783ac',
	width: 10,
	height: 10,
	x: 384.322,
	y: 186.761,
	scale: 0.746,
	rotation: 0,
	opacity: 1,
}
const light409 = {
	name: 'Light 4.09',
	shape: 'circle',
	color: '#f783ac',
	width: 10,
	height: 10,
	x: 368.064,
	y: 223.277,
	scale: 0.746,
	rotation: 0,
	opacity: 1,
}
const light410 = {
	name: 'Light 4.10',
	shape: 'circle',
	color: '#f783ac',
	width: 10,
	height: 10,
	x: 333.447,
	y: 243.263,
	scale: 0.746,
	rotation: 0,
	opacity: 1,
}
const light501 = {
	name: 'Light 5.01',
	shape: 'circle',
	color: '#ffd43b',
	width: 10,
	height: 10,
	x: 222.726,
	y: 231.721,
	scale: 1.271,
	rotation: 0,
	opacity: 1,
}
const light502 = {
	name: 'Light 5.02',
	shape: 'circle',
	color: '#ffd43b',
	width: 10,
	height: 10,
	x: 210.903,
	y: 164.667,
	scale: 1.271,
	rotation: 0,
	opacity: 1,
}
const light503 = {
	name: 'Light 5.03',
	shape: 'circle',
	color: '#ffd43b',
	width: 10,
	height: 10,
	x: 240.751,
	y: 103.47,
	scale: 1.271,
	rotation: 0,
	opacity: 1,
}
const light504 = {
	name: 'Light 5.04',
	shape: 'circle',
	color: '#ffd43b',
	width: 10,
	height: 10,
	x: 300.869,
	y: 71.504,
	scale: 1.271,
	rotation: 0,
	opacity: 1,
}
const light505 = {
	name: 'Light 5.05',
	shape: 'circle',
	color: '#ffd43b',
	width: 10,
	height: 10,
	x: 368.295,
	y: 80.98,
	scale: 1.271,
	rotation: 0,
	opacity: 1,
}
const light506 = {
	name: 'Light 5.06',
	shape: 'circle',
	color: '#ffd43b',
	width: 10,
	height: 10,
	x: 417.274,
	y: 128.279,
	scale: 1.271,
	rotation: 0,
	opacity: 1,
}
const light507 = {
	name: 'Light 5.07',
	shape: 'circle',
	color: '#ffd43b',
	width: 10,
	height: 10,
	x: 429.097,
	y: 195.333,
	scale: 1.271,
	rotation: 0,
	opacity: 1,
}
const light508 = {
	name: 'Light 5.08',
	shape: 'circle',
	color: '#ffd43b',
	width: 10,
	height: 10,
	x: 399.249,
	y: 256.53,
	scale: 1.271,
	rotation: 0,
	opacity: 1,
}
const light509 = {
	name: 'Light 5.09',
	shape: 'circle',
	color: '#ffd43b',
	width: 10,
	height: 10,
	x: 339.131,
	y: 288.496,
	scale: 1.271,
	rotation: 0,
	opacity: 1,
}
const light510 = {
	name: 'Light 5.10',
	shape: 'circle',
	color: '#ffd43b',
	width: 10,
	height: 10,
	x: 271.705,
	y: 279.02,
	scale: 1.271,
	rotation: 0,
	opacity: 1,
}
const core = {
	name: 'Core',
	shape: 'circle',
	color: '#74c0fc',
	width: 46,
	height: 46,
	x: 320,
	y: 180,
	scale: 0.8,
	rotation: 0,
	opacity: 0.18,
}

export const layers = [
	light101,
	light102,
	light103,
	light104,
	light105,
	light106,
	light107,
	light108,
	light109,
	light110,
	light201,
	light202,
	light203,
	light204,
	light205,
	light206,
	light207,
	light208,
	light209,
	light210,
	light301,
	light302,
	light303,
	light304,
	light305,
	light306,
	light307,
	light308,
	light309,
	light310,
	light401,
	light402,
	light403,
	light404,
	light405,
	light406,
	light407,
	light408,
	light409,
	light410,
	light501,
	light502,
	light503,
	light504,
	light505,
	light506,
	light507,
	light508,
	light509,
	light510,
	core,
]
export const duration = 3600

export const timeline = new Timeline()
	// Light 1.01
	.add(new Tween(light101).to({x: 348.896, y: 180.011, scale: 0.333, opacity: 0.002}, 1), 0)
	.add(new Tween(light101).to({x: 361.999}, 1951), 1)
	.add(
		new Tween(light101).to({y: 219.686}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.101],
				[0.542, 0.399, -0.181, -0.175, 0.153, 0.148],
				[1, 1, -0.153, -0.273, 0, 0],
			]),
		),
		1,
	)
	.add(
		new Tween(light101).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1,
	)
	.add(new Tween(light101).to({opacity: 1}, 503), 1)
	.add(new Tween(light101).to({opacity: 1}, 1448), 504)
	.add(new Tween(light101).to({x: 368.728, opacity: 1}, 976), 1952)
	.add(
		new Tween(light101).to({y: 284.817}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.098],
				[0.535, 0.383, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.292, 0, 0],
			]),
		),
		1952,
	)
	.add(
		new Tween(light101).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light101).to({x: 376.298}, 488).easing(cubicBezier(0.333, 0.219, 0.667, 0.375)), 2928)
	.add(
		new Tween(light101).to({y: 404.314}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.091],
				[0.527, 0.364, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light101).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2928,
	)
	.add(new Tween(light101).to({opacity: 1}, 312), 2928)
	.add(new Tween(light101).to({opacity: 0.511}, 176), 3240)
	.add(new Tween(light101).to({x: 384.498}, 184).easing(cubicBezier(0.333, 0.197, 0.667, 0.47)), 3416)
	.add(
		new Tween(light101).to({y: 545.786}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.411, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		3416,
	)
	.add(
		new Tween(light101).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light101).to({opacity: 0}, 184), 3416)
	// Light 1.02
	.add(new Tween(light102).to({x: 343.371, y: 196.994, scale: 0.333, opacity: 0.002}, 1), 0)
	.add(new Tween(light102).to({x: 330.651}, 1951).easing(cubicBezier(0.333, 0.032, 0.667, 0.15)), 1)
	.add(new Tween(light102).to({y: 236.793}, 1951).easing(cubicBezier(0.333, 0.219, 0.667, 0.463)), 1)
	.add(
		new Tween(light102).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1,
	)
	.add(new Tween(light102).to({opacity: 1}, 503), 1)
	.add(new Tween(light102).to({opacity: 1}, 1448), 504)
	.add(
		new Tween(light102).to({x: 297.812}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.086],
				[0.535, 0.365, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.307, 0, 0],
			]),
		),
		1952,
	)
	.add(
		new Tween(light102).to({y: 293.44}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.103],
				[0.535, 0.39, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.285, 0, 0],
			]),
		),
		1952,
	)
	.add(
		new Tween(light102).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light102).to({opacity: 1}, 976), 1952)
	.add(
		new Tween(light102).to({x: 233.697}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.089],
				[0.527, 0.361, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.31, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light102).to({y: 394.565}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.094],
				[0.535, 0.372, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light102).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2928,
	)
	.add(new Tween(light102).to({opacity: 1}, 312), 2928)
	.add(new Tween(light102).to({opacity: 0.511}, 176), 3240)
	.add(new Tween(light102).to({x: 157.176}, 184).easing(cubicBezier(0.333, 0.209, 0.667, 0.467)), 3416)
	.add(
		new Tween(light102).to({y: 513.838}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		3416,
	)
	.add(
		new Tween(light102).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light102).to({opacity: 0}, 184), 3416)
	// Light 1.03
	.add(new Tween(light103).to({x: 328.919, y: 207.485, scale: 0.333, opacity: 0.002}, 1), 0)
	.add(new Tween(light103).to({x: 295.235}, 1951).easing(cubicBezier(0.333, 0.165, 0.667, 0.37)), 1)
	.add(new Tween(light103).to({y: 232.207}, 1951).easing(cubicBezier(0.333, 0.283, 0.667, 0.557)), 1)
	.add(
		new Tween(light103).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1,
	)
	.add(new Tween(light103).to({opacity: 1}, 503), 1)
	.add(new Tween(light103).to({opacity: 1}, 1448), 504)
	.add(
		new Tween(light103).to({x: 235.371}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.098],
				[0.542, 0.386, -0.181, -0.172, 0.153, 0.145],
				[1, 1, -0.153, -0.29, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light103).to({y: 258.734}, 976).easing(cubicBezier(0.333, 0.217, 0.667, 0.412)), 1952)
	.add(
		new Tween(light103).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light103).to({opacity: 1}, 976), 1952)
	.add(
		new Tween(light103).to({x: 124.061}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.304, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light103).to({y: 302.859}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.092],
				[0.527, 0.368, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.304, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light103).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2928,
	)
	.add(new Tween(light103).to({opacity: 1}, 312), 2928)
	.add(new Tween(light103).to({opacity: 0.511}, 176), 3240)
	.add(
		new Tween(light103).to({x: -7.952}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.259, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light103).to({y: 354.375}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.471)), 3416)
	.add(
		new Tween(light103).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light103).to({opacity: 0}, 184), 3416)
	// Light 1.04
	.add(new Tween(light104).to({x: 311.06, y: 207.479, scale: 0.333, opacity: 0.002}, 1), 0)
	.add(new Tween(light104).to({x: 269.278}, 1951).easing(cubicBezier(0.333, 0.203, 0.667, 0.433)), 1)
	.add(new Tween(light104).to({y: 209.642}, 976), 1)
	.add(
		new Tween(light104).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1,
	)
	.add(new Tween(light104).to({opacity: 1}, 503), 1)
	.add(new Tween(light104).to({opacity: 1}, 1448), 504)
	.add(new Tween(light104).to({y: 207.68}, 975).easing(Easing.Sinusoidal.In), 977)
	.add(
		new Tween(light104).to({x: 205.255}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.102],
				[0.542, 0.393, -0.181, -0.172, 0.153, 0.145],
				[1, 1, -0.153, -0.285, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light104).to({y: 193.953}, 976).easing(cubicBezier(0.333, 0.127, 0.667, 0.281)), 1952)
	.add(
		new Tween(light104).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light104).to({opacity: 1}, 976), 1952)
	.add(
		new Tween(light104).to({x: 89.268}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.091],
				[0.527, 0.364, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light104).to({y: 164.225}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.085],
				[0.527, 0.358, -0.176, -0.162, 0.158, 0.145],
				[1, 1, -0.158, -0.314, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light104).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2928,
	)
	.add(new Tween(light104).to({opacity: 1}, 312), 2928)
	.add(new Tween(light104).to({opacity: 0.511}, 176), 3240)
	.add(
		new Tween(light104).to({x: -47.814}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.411, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light104).to({y: 128.307}, 184).easing(cubicBezier(0.333, 0.206, 0.667, 0.467)), 3416)
	.add(
		new Tween(light104).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light104).to({opacity: 0}, 184), 3416)
	// Light 1.05
	.add(new Tween(light105).to({x: 296.616, y: 196.976, scale: 0.333, opacity: 0.002}, 1), 0)
	.add(new Tween(light105).to({x: 262.695}, 1951).easing(cubicBezier(0.333, 0.243, 0.667, 0.496)), 1)
	.add(new Tween(light105).to({y: 172.58}, 1951).easing(cubicBezier(0.333, 0.13, 0.667, 0.312)), 1)
	.add(
		new Tween(light105).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1,
	)
	.add(new Tween(light105).to({opacity: 1}, 503), 1)
	.add(new Tween(light105).to({opacity: 1}, 1448), 504)
	.add(
		new Tween(light105).to({x: 218.968}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.108],
				[0.542, 0.403, -0.181, -0.172, 0.153, 0.145],
				[1, 1, -0.153, -0.277, 0, 0],
			]),
		),
		1952,
	)
	.add(
		new Tween(light105).to({y: 123.843}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.095],
				[0.542, 0.381, -0.181, -0.172, 0.153, 0.145],
				[1, 1, -0.153, -0.294, 0, 0],
			]),
		),
		1952,
	)
	.add(
		new Tween(light105).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light105).to({opacity: 1}, 976), 1952)
	.add(
		new Tween(light105).to({x: 142.606}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.092],
				[0.527, 0.366, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.305, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light105).to({y: 31.617}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.09],
				[0.527, 0.362, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.308, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light105).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2928,
	)
	.add(new Tween(light105).to({opacity: 1}, 312), 2928)
	.add(new Tween(light105).to({opacity: 0.511}, 176), 3240)
	.add(new Tween(light105).to({x: 52.817}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.471)), 3416)
	.add(
		new Tween(light105).to({y: -78.016}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		3416,
	)
	.add(
		new Tween(light105).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light105).to({opacity: 0}, 184), 3416)
	// Light 1.06
	.add(new Tween(light106).to({x: 291.104, y: 179.989, scale: 0.333, opacity: 0.002}, 1), 0)
	.add(new Tween(light106).to({x: 278.001}, 1951), 1)
	.add(
		new Tween(light106).to({y: 140.314}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.101],
				[0.542, 0.399, -0.181, -0.175, 0.153, 0.148],
				[1, 1, -0.153, -0.273, 0, 0],
			]),
		),
		1,
	)
	.add(
		new Tween(light106).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1,
	)
	.add(new Tween(light106).to({opacity: 1}, 503), 1)
	.add(new Tween(light106).to({opacity: 1}, 1448), 504)
	.add(new Tween(light106).to({x: 271.272, opacity: 1}, 976), 1952)
	.add(
		new Tween(light106).to({y: 75.183}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.098],
				[0.535, 0.383, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.292, 0, 0],
			]),
		),
		1952,
	)
	.add(
		new Tween(light106).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light106).to({x: 263.702}, 488).easing(cubicBezier(0.333, 0.219, 0.667, 0.375)), 2928)
	.add(
		new Tween(light106).to({y: -44.314}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.091],
				[0.527, 0.364, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light106).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2928,
	)
	.add(new Tween(light106).to({opacity: 1}, 312), 2928)
	.add(new Tween(light106).to({opacity: 0.511}, 176), 3240)
	.add(new Tween(light106).to({x: 255.502}, 184).easing(cubicBezier(0.333, 0.197, 0.667, 0.47)), 3416)
	.add(
		new Tween(light106).to({y: -185.786}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.411, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		3416,
	)
	.add(
		new Tween(light106).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light106).to({opacity: 0}, 184), 3416)
	// Light 1.07
	.add(new Tween(light107).to({x: 296.629, y: 163.006, scale: 0.333, opacity: 0.002}, 1), 0)
	.add(new Tween(light107).to({x: 309.349}, 1951).easing(cubicBezier(0.333, 0.032, 0.667, 0.15)), 1)
	.add(new Tween(light107).to({y: 123.207}, 1951).easing(cubicBezier(0.333, 0.219, 0.667, 0.463)), 1)
	.add(
		new Tween(light107).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1,
	)
	.add(new Tween(light107).to({opacity: 1}, 503), 1)
	.add(new Tween(light107).to({opacity: 1}, 1448), 504)
	.add(
		new Tween(light107).to({x: 342.188}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.086],
				[0.535, 0.365, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.307, 0, 0],
			]),
		),
		1952,
	)
	.add(
		new Tween(light107).to({y: 66.56}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.103],
				[0.535, 0.39, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.285, 0, 0],
			]),
		),
		1952,
	)
	.add(
		new Tween(light107).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light107).to({opacity: 1}, 976), 1952)
	.add(
		new Tween(light107).to({x: 406.303}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.089],
				[0.527, 0.361, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.31, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light107).to({y: -34.565}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.094],
				[0.535, 0.372, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light107).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2928,
	)
	.add(new Tween(light107).to({opacity: 1}, 312), 2928)
	.add(new Tween(light107).to({opacity: 0.511}, 176), 3240)
	.add(new Tween(light107).to({x: 482.824}, 184).easing(cubicBezier(0.333, 0.209, 0.667, 0.467)), 3416)
	.add(
		new Tween(light107).to({y: -153.838}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		3416,
	)
	.add(
		new Tween(light107).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light107).to({opacity: 0}, 184), 3416)
	// Light 1.08
	.add(new Tween(light108).to({x: 311.081, y: 152.515, scale: 0.333, opacity: 0.002}, 1), 0)
	.add(new Tween(light108).to({x: 344.765}, 1951).easing(cubicBezier(0.333, 0.165, 0.667, 0.37)), 1)
	.add(new Tween(light108).to({y: 127.793}, 1951).easing(cubicBezier(0.333, 0.283, 0.667, 0.557)), 1)
	.add(
		new Tween(light108).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1,
	)
	.add(new Tween(light108).to({opacity: 1}, 503), 1)
	.add(new Tween(light108).to({opacity: 1}, 1448), 504)
	.add(
		new Tween(light108).to({x: 404.629}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.098],
				[0.542, 0.386, -0.181, -0.172, 0.153, 0.145],
				[1, 1, -0.153, -0.29, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light108).to({y: 101.266}, 976).easing(cubicBezier(0.333, 0.217, 0.667, 0.412)), 1952)
	.add(
		new Tween(light108).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light108).to({opacity: 1}, 976), 1952)
	.add(
		new Tween(light108).to({x: 515.939}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.304, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light108).to({y: 57.141}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.092],
				[0.527, 0.368, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.304, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light108).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2928,
	)
	.add(new Tween(light108).to({opacity: 1}, 312), 2928)
	.add(new Tween(light108).to({opacity: 0.511}, 176), 3240)
	.add(
		new Tween(light108).to({x: 647.952}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.259, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light108).to({y: 5.625}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.471)), 3416)
	.add(
		new Tween(light108).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light108).to({opacity: 0}, 184), 3416)
	// Light 1.09
	.add(new Tween(light109).to({x: 328.94, y: 152.521, scale: 0.333, opacity: 0.002}, 1), 0)
	.add(new Tween(light109).to({x: 370.722}, 1951).easing(cubicBezier(0.333, 0.203, 0.667, 0.433)), 1)
	.add(new Tween(light109).to({y: 150.358}, 976), 1)
	.add(
		new Tween(light109).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1,
	)
	.add(new Tween(light109).to({opacity: 1}, 503), 1)
	.add(new Tween(light109).to({opacity: 1}, 1448), 504)
	.add(new Tween(light109).to({y: 152.32}, 975).easing(Easing.Sinusoidal.In), 977)
	.add(
		new Tween(light109).to({x: 434.745}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.102],
				[0.542, 0.393, -0.181, -0.172, 0.153, 0.145],
				[1, 1, -0.153, -0.285, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light109).to({y: 166.047}, 976).easing(cubicBezier(0.333, 0.127, 0.667, 0.281)), 1952)
	.add(
		new Tween(light109).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light109).to({opacity: 1}, 976), 1952)
	.add(
		new Tween(light109).to({x: 550.732}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.091],
				[0.527, 0.364, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light109).to({y: 195.775}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.085],
				[0.527, 0.358, -0.176, -0.162, 0.158, 0.145],
				[1, 1, -0.158, -0.314, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light109).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2928,
	)
	.add(new Tween(light109).to({opacity: 1}, 312), 2928)
	.add(new Tween(light109).to({opacity: 0.511}, 176), 3240)
	.add(
		new Tween(light109).to({x: 687.814}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.411, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light109).to({y: 231.693}, 184).easing(cubicBezier(0.333, 0.206, 0.667, 0.467)), 3416)
	.add(
		new Tween(light109).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light109).to({opacity: 0}, 184), 3416)
	// Light 1.10
	.add(new Tween(light110).to({x: 343.384, y: 163.024, scale: 0.333, opacity: 0.002}, 1), 0)
	.add(new Tween(light110).to({x: 377.305}, 1951).easing(cubicBezier(0.333, 0.243, 0.667, 0.496)), 1)
	.add(new Tween(light110).to({y: 187.42}, 1951).easing(cubicBezier(0.333, 0.13, 0.667, 0.312)), 1)
	.add(
		new Tween(light110).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1,
	)
	.add(new Tween(light110).to({opacity: 1}, 503), 1)
	.add(new Tween(light110).to({opacity: 1}, 1448), 504)
	.add(
		new Tween(light110).to({x: 421.032}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.108],
				[0.542, 0.403, -0.181, -0.172, 0.153, 0.145],
				[1, 1, -0.153, -0.277, 0, 0],
			]),
		),
		1952,
	)
	.add(
		new Tween(light110).to({y: 236.157}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.095],
				[0.542, 0.381, -0.181, -0.172, 0.153, 0.145],
				[1, 1, -0.153, -0.294, 0, 0],
			]),
		),
		1952,
	)
	.add(
		new Tween(light110).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1952,
	)
	.add(new Tween(light110).to({opacity: 1}, 976), 1952)
	.add(
		new Tween(light110).to({x: 497.394}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.092],
				[0.527, 0.366, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.305, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light110).to({y: 328.383}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.09],
				[0.527, 0.362, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.308, 0, 0],
			]),
		),
		2928,
	)
	.add(
		new Tween(light110).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2928,
	)
	.add(new Tween(light110).to({opacity: 1}, 312), 2928)
	.add(new Tween(light110).to({opacity: 0.511}, 176), 3240)
	.add(new Tween(light110).to({x: 587.183}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.471)), 3416)
	.add(
		new Tween(light110).to({y: 438.016}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		3416,
	)
	.add(
		new Tween(light110).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		3416,
	)
	.add(new Tween(light110).to({opacity: 0}, 184), 3416)
	// Light 2.01
	.add(new Tween(light201).to({x: 344.075}, 1232).easing(Easing.Quadratic.In), 0)
	.add(new Tween(light201).to({y: 232.529}, 1232).easing(cubicBezier(0.333, 0.239, 0.667, 0.523)), 0)
	.add(
		new Tween(light201).to({scale: 0.667}, 1232).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, -0.026],
				[0.168, 0.109, -0.056, -0.039, 0.109, 0.077],
				[0.495, 0.374, -0.109, -0.103, 0.112, 0.105],
				[0.83, 0.749, -0.112, -0.149, 0.057, 0.076],
				[1, 1, -0.057, -0.151, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light201).to({opacity: 1}, 1232), 0)
	.add(new Tween(light201).to({x: 325.915}, 976).easing(cubicBezier(0.333, 0.153, 0.667, 0.309)), 1232)
	.add(
		new Tween(light201).to({y: 295.438}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.102],
				[0.535, 0.387, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.287, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light201).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1232,
	)
	.add(new Tween(light201).to({opacity: 1}, 976), 1232)
	.add(
		new Tween(light201).to({x: 288.169}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.086],
				[0.52, 0.352, -0.173, -0.158, 0.16, 0.146],
				[1, 1, -0.16, -0.315, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light201).to({y: 409.07}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light201).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light201).to({opacity: 1}, 312), 2208)
	.add(new Tween(light201).to({opacity: 0.511}, 176), 2520)
	.add(new Tween(light201).to({x: 242.776}, 184).easing(cubicBezier(0.333, 0.212, 0.667, 0.471)), 2696)
	.add(
		new Tween(light201).to({y: 543.312}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		2696,
	)
	.add(
		new Tween(light201).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light201).to({opacity: 0}, 184), 2696)
	.add(new Tween(light201).to({x: 346.788, y: 190.835, scale: 0.333, opacity: 0.002}, 1), 2880)
	.add(new Tween(light201).to({x: 347.913, y: 201.808, scale: 0.409}, 719), 2881)
	.add(new Tween(light201).to({opacity: 1}, 503), 2881)
	.add(new Tween(light201).to({opacity: 1}, 216), 3384)
	// Light 2.02
	.add(new Tween(light202).to({x: 308.601}, 1232).easing(cubicBezier(0.333, 0.202, 0.667, 0.468)), 0)
	.add(new Tween(light202).to({y: 236.648}, 1232).easing(cubicBezier(0.333, 0.266, 0.667, 0.553)), 0)
	.add(
		new Tween(light202).to({scale: 0.667}, 1232).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, -0.026],
				[0.168, 0.109, -0.056, -0.039, 0.109, 0.077],
				[0.495, 0.374, -0.109, -0.103, 0.112, 0.105],
				[0.83, 0.749, -0.112, -0.149, 0.057, 0.076],
				[1, 1, -0.057, -0.151, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light202).to({opacity: 1}, 1232), 0)
	.add(
		new Tween(light202).to({x: 256.933}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.095],
				[0.535, 0.376, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.296, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light202).to({y: 276.868}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.103],
				[0.52, 0.383, -0.173, -0.161, 0.16, 0.148],
				[1, 1, -0.16, -0.287, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light202).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1232,
	)
	.add(new Tween(light202).to({opacity: 1}, 976), 1232)
	.add(
		new Tween(light202).to({x: 159.604}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light202).to({y: 346.611}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.095],
				[0.535, 0.373, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.3, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light202).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light202).to({opacity: 1}, 312), 2208)
	.add(new Tween(light202).to({opacity: 0.511}, 176), 2520)
	.add(
		new Tween(light202).to({x: 43.975}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.258, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light202).to({y: 428.534}, 184).easing(cubicBezier(0.333, 0.212, 0.667, 0.471)), 2696)
	.add(
		new Tween(light202).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light202).to({opacity: 0}, 184), 2696)
	.add(new Tween(light202).to({x: 335.303, y: 204.511, scale: 0.333, opacity: 0.002}, 1), 2880)
	.add(new Tween(light202).to({x: 329.764, y: 214.05, scale: 0.409}, 719), 2881)
	.add(new Tween(light202).to({opacity: 1}, 503), 2881)
	.add(new Tween(light202).to({opacity: 1}, 216), 3384)
	// Light 2.03
	.add(new Tween(light203).to({x: 277.481}, 1232).easing(cubicBezier(0.333, 0.228, 0.667, 0.504)), 0)
	.add(new Tween(light203).to({y: 219.129, opacity: 1}, 1232), 0)
	.add(
		new Tween(light203).to({scale: 0.667}, 1232).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, -0.026],
				[0.168, 0.109, -0.056, -0.039, 0.109, 0.077],
				[0.495, 0.374, -0.109, -0.103, 0.112, 0.105],
				[0.83, 0.749, -0.112, -0.149, 0.057, 0.076],
				[1, 1, -0.057, -0.151, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(light203).to({x: 212.039}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.1],
				[0.542, 0.39, -0.181, -0.172, 0.153, 0.145],
				[1, 1, -0.153, -0.287, 0, 0],
			]),
		),
		1232,
	)
	.add(new Tween(light203).to({y: 221.298, opacity: 1}, 976), 1232)
	.add(
		new Tween(light203).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light203).to({x: 92.305}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light203).to({y: 220.513}, 488), 2208)
	.add(
		new Tween(light203).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light203).to({opacity: 1}, 312), 2208)
	.add(new Tween(light203).to({opacity: 0.511}, 176), 2520)
	.add(
		new Tween(light203).to({x: -49.394}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light203).to({y: 218.825, opacity: 0}, 184), 2696)
	.add(
		new Tween(light203).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light203).to({x: 317.973, y: 208.825, scale: 0.333, opacity: 0.002}, 1), 2880)
	.add(new Tween(light203).to({x: 307.885, y: 213.286, scale: 0.409}, 719), 2881)
	.add(new Tween(light203).to({opacity: 1}, 503), 2881)
	.add(new Tween(light203).to({opacity: 1}, 216), 3384)
	// Light 2.04
	.add(new Tween(light204).to({x: 262.602}, 1232).easing(cubicBezier(0.333, 0.254, 0.667, 0.532)), 0)
	.add(new Tween(light204).to({y: 186.664}, 1232).easing(cubicBezier(0.333, 0.164, 0.667, 0.421)), 0)
	.add(
		new Tween(light204).to({scale: 0.667}, 1232).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, -0.026],
				[0.168, 0.109, -0.056, -0.039, 0.109, 0.077],
				[0.495, 0.374, -0.109, -0.103, 0.112, 0.105],
				[0.83, 0.749, -0.112, -0.149, 0.057, 0.076],
				[1, 1, -0.057, -0.151, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light204).to({opacity: 1}, 1232), 0)
	.add(
		new Tween(light204).to({x: 208.384}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.101],
				[0.527, 0.384, -0.176, -0.164, 0.158, 0.147],
				[1, 1, -0.158, -0.288, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light204).to({y: 149.953}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.092],
				[0.542, 0.375, -0.181, -0.171, 0.153, 0.145],
				[1, 1, -0.153, -0.299, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light204).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1232,
	)
	.add(new Tween(light204).to({opacity: 1}, 976), 1232)
	.add(
		new Tween(light204).to({x: 111.978}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.094],
				[0.535, 0.372, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light204).to({y: 78.94}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.09],
				[0.535, 0.369, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.305, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light204).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light204).to({opacity: 1}, 312), 2208)
	.add(new Tween(light204).to({opacity: 0.511}, 176), 2520)
	.add(
		new Tween(light204).to({x: -1.667}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.412, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light204).to({y: -5.714}, 184).easing(cubicBezier(0.333, 0.209, 0.667, 0.47)), 2696)
	.add(
		new Tween(light204).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light204).to({opacity: 0}, 184), 2696)
	.add(new Tween(light204).to({x: 301.417, y: 202.129, scale: 0.333, opacity: 0.002}, 1), 2880)
	.add(new Tween(light204).to({x: 290.634, y: 199.808, scale: 0.409}, 719), 2881)
	.add(new Tween(light204).to({opacity: 1}, 503), 2881)
	.add(new Tween(light204).to({opacity: 1}, 216), 3384)
	// Light 2.05
	.add(new Tween(light205).to({x: 269.647}, 1232).easing(cubicBezier(0.333, 0.287, 0.667, 0.589)), 0)
	.add(new Tween(light205).to({y: 151.653}, 1232).easing(cubicBezier(0.333, 0.217, 0.667, 0.481)), 0)
	.add(
		new Tween(light205).to({scale: 0.667}, 1232).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, -0.026],
				[0.168, 0.109, -0.056, -0.039, 0.109, 0.077],
				[0.495, 0.374, -0.109, -0.103, 0.112, 0.105],
				[0.83, 0.749, -0.112, -0.149, 0.057, 0.076],
				[1, 1, -0.057, -0.151, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light205).to({opacity: 1}, 1232), 0)
	.add(new Tween(light205).to({x: 247.362}, 976).easing(cubicBezier(0.333, 0.213, 0.667, 0.433)), 1232)
	.add(
		new Tween(light205).to({y: 90.085}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.095],
				[0.535, 0.38, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.294, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light205).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1232,
	)
	.add(new Tween(light205).to({opacity: 1}, 976), 1232)
	.add(
		new Tween(light205).to({x: 211.108}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.183, 0.1],
				[0.55, 0.39, -0.183, -0.175, 0.15, 0.143],
				[1, 1, -0.15, -0.29, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light205).to({y: -24.031}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.09],
				[0.527, 0.363, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light205).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light205).to({opacity: 1}, 312), 2208)
	.add(new Tween(light205).to({opacity: 0.511}, 176), 2520)
	.add(new Tween(light205).to({x: 168.926}, 184).easing(cubicBezier(0.333, 0.209, 0.667, 0.467)), 2696)
	.add(
		new Tween(light205).to({y: -159.317}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.411, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		2696,
	)
	.add(
		new Tween(light205).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light205).to({opacity: 0}, 184), 2696)
	.add(new Tween(light205).to({x: 291.959, y: 186.98, scale: 0.333, opacity: 0.002}, 1), 2880)
	.add(new Tween(light205).to({x: 284.599, y: 178.764, scale: 0.409}, 719), 2881)
	.add(new Tween(light205).to({opacity: 1}, 503), 2881)
	.add(new Tween(light205).to({opacity: 1}, 216), 3384)
	// Light 2.06
	.add(new Tween(light206).to({x: 295.925}, 1232).easing(Easing.Quadratic.In), 0)
	.add(new Tween(light206).to({y: 127.471}, 1232).easing(cubicBezier(0.333, 0.239, 0.667, 0.523)), 0)
	.add(
		new Tween(light206).to({scale: 0.667}, 1232).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, -0.026],
				[0.168, 0.109, -0.056, -0.039, 0.109, 0.077],
				[0.495, 0.374, -0.109, -0.103, 0.112, 0.105],
				[0.83, 0.749, -0.112, -0.149, 0.057, 0.076],
				[1, 1, -0.057, -0.151, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light206).to({opacity: 1}, 1232), 0)
	.add(new Tween(light206).to({x: 314.085}, 976).easing(cubicBezier(0.333, 0.153, 0.667, 0.309)), 1232)
	.add(
		new Tween(light206).to({y: 64.562}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.102],
				[0.535, 0.387, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.287, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light206).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1232,
	)
	.add(new Tween(light206).to({opacity: 1}, 976), 1232)
	.add(
		new Tween(light206).to({x: 351.831}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.086],
				[0.52, 0.352, -0.173, -0.158, 0.16, 0.146],
				[1, 1, -0.16, -0.315, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light206).to({y: -49.07}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light206).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light206).to({opacity: 1}, 312), 2208)
	.add(new Tween(light206).to({opacity: 0.511}, 176), 2520)
	.add(new Tween(light206).to({x: 397.224}, 184).easing(cubicBezier(0.333, 0.212, 0.667, 0.471)), 2696)
	.add(
		new Tween(light206).to({y: -183.312}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		2696,
	)
	.add(
		new Tween(light206).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light206).to({opacity: 0}, 184), 2696)
	.add(new Tween(light206).to({x: 293.212, y: 169.165, scale: 0.333, opacity: 0.002}, 1), 2880)
	.add(new Tween(light206).to({x: 292.087, y: 158.192, scale: 0.409}, 719), 2881)
	.add(new Tween(light206).to({opacity: 1}, 503), 2881)
	.add(new Tween(light206).to({opacity: 1}, 216), 3384)
	// Light 2.07
	.add(new Tween(light207).to({x: 331.399}, 1232).easing(cubicBezier(0.333, 0.202, 0.667, 0.468)), 0)
	.add(new Tween(light207).to({y: 123.352}, 1232).easing(cubicBezier(0.333, 0.266, 0.667, 0.553)), 0)
	.add(
		new Tween(light207).to({scale: 0.667}, 1232).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, -0.026],
				[0.168, 0.109, -0.056, -0.039, 0.109, 0.077],
				[0.495, 0.374, -0.109, -0.103, 0.112, 0.105],
				[0.83, 0.749, -0.112, -0.149, 0.057, 0.076],
				[1, 1, -0.057, -0.151, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light207).to({opacity: 1}, 1232), 0)
	.add(
		new Tween(light207).to({x: 383.067}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.095],
				[0.535, 0.376, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.296, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light207).to({y: 83.132}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.103],
				[0.52, 0.383, -0.173, -0.161, 0.16, 0.148],
				[1, 1, -0.16, -0.287, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light207).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1232,
	)
	.add(new Tween(light207).to({opacity: 1}, 976), 1232)
	.add(
		new Tween(light207).to({x: 480.396}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light207).to({y: 13.389}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.095],
				[0.535, 0.373, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.3, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light207).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light207).to({opacity: 1}, 312), 2208)
	.add(new Tween(light207).to({opacity: 0.511}, 176), 2520)
	.add(
		new Tween(light207).to({x: 596.025}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.258, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light207).to({y: -68.534}, 184).easing(cubicBezier(0.333, 0.212, 0.667, 0.471)), 2696)
	.add(
		new Tween(light207).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light207).to({opacity: 0}, 184), 2696)
	.add(new Tween(light207).to({x: 304.697, y: 155.489, scale: 0.333, opacity: 0.002}, 1), 2880)
	.add(new Tween(light207).to({x: 310.236, y: 145.95, scale: 0.409}, 719), 2881)
	.add(new Tween(light207).to({opacity: 1}, 503), 2881)
	.add(new Tween(light207).to({opacity: 1}, 216), 3384)
	// Light 2.08
	.add(new Tween(light208).to({x: 362.519}, 1232).easing(cubicBezier(0.333, 0.228, 0.667, 0.504)), 0)
	.add(new Tween(light208).to({y: 140.871, opacity: 1}, 1232), 0)
	.add(
		new Tween(light208).to({scale: 0.667}, 1232).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, -0.026],
				[0.168, 0.109, -0.056, -0.039, 0.109, 0.077],
				[0.495, 0.374, -0.109, -0.103, 0.112, 0.105],
				[0.83, 0.749, -0.112, -0.149, 0.057, 0.076],
				[1, 1, -0.057, -0.151, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(light208).to({x: 427.961}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.1],
				[0.542, 0.39, -0.181, -0.172, 0.153, 0.145],
				[1, 1, -0.153, -0.287, 0, 0],
			]),
		),
		1232,
	)
	.add(new Tween(light208).to({y: 138.702, opacity: 1}, 976), 1232)
	.add(
		new Tween(light208).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light208).to({x: 547.695}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light208).to({y: 139.487}, 488), 2208)
	.add(
		new Tween(light208).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light208).to({opacity: 1}, 312), 2208)
	.add(new Tween(light208).to({opacity: 0.511}, 176), 2520)
	.add(
		new Tween(light208).to({x: 689.394}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light208).to({y: 141.175, opacity: 0}, 184), 2696)
	.add(
		new Tween(light208).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light208).to({x: 322.027, y: 151.175, scale: 0.333, opacity: 0.002}, 1), 2880)
	.add(new Tween(light208).to({x: 332.115, y: 146.714, scale: 0.409}, 719), 2881)
	.add(new Tween(light208).to({opacity: 1}, 503), 2881)
	.add(new Tween(light208).to({opacity: 1}, 216), 3384)
	// Light 2.09
	.add(new Tween(light209).to({x: 377.398}, 1232).easing(cubicBezier(0.333, 0.254, 0.667, 0.532)), 0)
	.add(new Tween(light209).to({y: 173.336}, 1232).easing(cubicBezier(0.333, 0.164, 0.667, 0.421)), 0)
	.add(
		new Tween(light209).to({scale: 0.667}, 1232).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, -0.026],
				[0.168, 0.109, -0.056, -0.039, 0.109, 0.077],
				[0.495, 0.374, -0.109, -0.103, 0.112, 0.105],
				[0.83, 0.749, -0.112, -0.149, 0.057, 0.076],
				[1, 1, -0.057, -0.151, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light209).to({opacity: 1}, 1232), 0)
	.add(
		new Tween(light209).to({x: 431.616}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.101],
				[0.527, 0.384, -0.176, -0.164, 0.158, 0.147],
				[1, 1, -0.158, -0.288, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light209).to({y: 210.047}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.092],
				[0.542, 0.375, -0.181, -0.171, 0.153, 0.145],
				[1, 1, -0.153, -0.299, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light209).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1232,
	)
	.add(new Tween(light209).to({opacity: 1}, 976), 1232)
	.add(
		new Tween(light209).to({x: 528.022}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.094],
				[0.535, 0.372, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light209).to({y: 281.06}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.09],
				[0.535, 0.369, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.305, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light209).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light209).to({opacity: 1}, 312), 2208)
	.add(new Tween(light209).to({opacity: 0.511}, 176), 2520)
	.add(
		new Tween(light209).to({x: 641.667}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.412, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light209).to({y: 365.714}, 184).easing(cubicBezier(0.333, 0.209, 0.667, 0.47)), 2696)
	.add(
		new Tween(light209).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light209).to({opacity: 0}, 184), 2696)
	.add(new Tween(light209).to({x: 338.583, y: 157.871, scale: 0.333, opacity: 0.002}, 1), 2880)
	.add(new Tween(light209).to({x: 349.366, y: 160.192, scale: 0.409}, 719), 2881)
	.add(new Tween(light209).to({opacity: 1}, 503), 2881)
	.add(new Tween(light209).to({opacity: 1}, 216), 3384)
	// Light 2.10
	.add(new Tween(light210).to({x: 370.353}, 1232).easing(cubicBezier(0.333, 0.287, 0.667, 0.589)), 0)
	.add(new Tween(light210).to({y: 208.347}, 1232).easing(cubicBezier(0.333, 0.217, 0.667, 0.481)), 0)
	.add(
		new Tween(light210).to({scale: 0.667}, 1232).easing(
			curveEasing([
				[0, 0, 0, 0, 0.056, -0.026],
				[0.168, 0.109, -0.056, -0.039, 0.109, 0.077],
				[0.495, 0.374, -0.109, -0.103, 0.112, 0.105],
				[0.83, 0.749, -0.112, -0.149, 0.057, 0.076],
				[1, 1, -0.057, -0.151, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light210).to({opacity: 1}, 1232), 0)
	.add(new Tween(light210).to({x: 392.638}, 976).easing(cubicBezier(0.333, 0.213, 0.667, 0.433)), 1232)
	.add(
		new Tween(light210).to({y: 269.915}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.095],
				[0.535, 0.38, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.294, 0, 0],
			]),
		),
		1232,
	)
	.add(
		new Tween(light210).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		1232,
	)
	.add(new Tween(light210).to({opacity: 1}, 976), 1232)
	.add(
		new Tween(light210).to({x: 428.892}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.183, 0.1],
				[0.55, 0.39, -0.183, -0.175, 0.15, 0.143],
				[1, 1, -0.15, -0.29, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light210).to({y: 384.031}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.09],
				[0.527, 0.363, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		2208,
	)
	.add(
		new Tween(light210).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		2208,
	)
	.add(new Tween(light210).to({opacity: 1}, 312), 2208)
	.add(new Tween(light210).to({opacity: 0.511}, 176), 2520)
	.add(new Tween(light210).to({x: 471.074}, 184).easing(cubicBezier(0.333, 0.209, 0.667, 0.467)), 2696)
	.add(
		new Tween(light210).to({y: 519.317}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.411, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		2696,
	)
	.add(
		new Tween(light210).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		2696,
	)
	.add(new Tween(light210).to({opacity: 0}, 184), 2696)
	.add(new Tween(light210).to({x: 348.041, y: 173.02, scale: 0.333, opacity: 0.002}, 1), 2880)
	.add(new Tween(light210).to({x: 355.401, y: 181.236, scale: 0.409}, 719), 2881)
	.add(new Tween(light210).to({opacity: 1}, 503), 2881)
	.add(new Tween(light210).to({opacity: 1}, 216), 3384)
	// Light 3.01
	.add(new Tween(light301).to({x: 322.644}, 512).easing(cubicBezier(0.333, 0.263, 0.667, 0.59)), 0)
	.add(new Tween(light301).to({y: 237.723}, 512).easing(cubicBezier(0.333, 0.285, 0.667, 0.608)), 0)
	.add(new Tween(light301).to({scale: 0.667, opacity: 1}, 512), 0)
	.add(
		new Tween(light301).to({x: 282.24}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.183, 0.095],
				[0.55, 0.384, -0.183, -0.176, 0.15, 0.144],
				[1, 1, -0.15, -0.293, 0, 0],
			]),
		),
		512,
	)
	.add(
		new Tween(light301).to({y: 289.248}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.102],
				[0.527, 0.385, -0.176, -0.164, 0.158, 0.147],
				[1, 1, -0.158, -0.287, 0, 0],
			]),
		),
		512,
	)
	.add(
		new Tween(light301).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light301).to({opacity: 1}, 976), 512)
	.add(
		new Tween(light301).to({x: 204.675}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.09],
				[0.535, 0.369, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.305, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light301).to({y: 380.466}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.095],
				[0.542, 0.379, -0.181, -0.171, 0.153, 0.144],
				[1, 1, -0.153, -0.297, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light301).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light301).to({opacity: 1}, 312), 1488)
	.add(new Tween(light301).to({opacity: 0.511}, 176), 1800)
	.add(
		new Tween(light301).to({x: 112.3}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.168, 0.104],
				[0.503, 0.387, -0.168, -0.159, 0.166, 0.158],
				[1, 1, -0.166, -0.264, 0, 0],
			]),
		),
		1976,
	)
	.add(
		new Tween(light301).to({y: 487.928}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.168, 0.105],
				[0.505, 0.39, -0.168, -0.16, 0.165, 0.157],
				[1, 1, -0.165, -0.262, 0, 0],
			]),
		),
		1976,
	)
	.add(
		new Tween(light301).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light301).to({opacity: 0}, 184), 1976)
	.add(new Tween(light301).to({x: 340.778, y: 200.081, scale: 0.333, opacity: 0.002}, 1), 2160)
	.add(new Tween(light301).to({x: 331.074}, 1439).easing(Easing.Sinusoidal.In), 2161)
	.add(new Tween(light301).to({y: 224.415}, 1439).easing(cubicBezier(0.333, 0.262, 0.667, 0.56)), 2161)
	.add(
		new Tween(light301).to({scale: 0.528}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.1],
				[0.125, 0.085, -0.042, -0.029, 0.093, 0.064],
				[0.403, 0.3, -0.093, -0.08, 0.133, 0.116],
				[0.802, 0.721, -0.133, -0.169, 0.066, 0.084],
				[1, 1, -0.066, -0.047, 0, 0],
			]),
		),
		2161,
	)
	.add(new Tween(light301).to({opacity: 1}, 503), 2161)
	.add(new Tween(light301).to({opacity: 1}, 936), 2664)
	// Light 3.02
	.add(new Tween(light302).to({x: 288.21}, 512).easing(cubicBezier(0.333, 0.284, 0.667, 0.592)), 0)
	.add(new Tween(light302).to({y: 228.253, scale: 0.667, opacity: 1}, 512), 0)
	.add(
		new Tween(light302).to({x: 225.237}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.097],
				[0.535, 0.381, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.294, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light302).to({y: 246.189}, 976).easing(cubicBezier(0.333, 0.221, 0.667, 0.447)), 512)
	.add(
		new Tween(light302).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light302).to({opacity: 1}, 976), 512)
	.add(
		new Tween(light302).to({x: 108.87}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.09],
				[0.527, 0.363, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light302).to({y: 274.394}, 488).easing(cubicBezier(0.333, 0.184, 0.667, 0.361)), 1488)
	.add(
		new Tween(light302).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light302).to({opacity: 1}, 312), 1488)
	.add(new Tween(light302).to({opacity: 0.511}, 176), 1800)
	.add(
		new Tween(light302).to({x: -29.029}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.411, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light302).to({y: 307.036}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.471)), 1976)
	.add(
		new Tween(light302).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light302).to({opacity: 0}, 184), 1976)
	.add(new Tween(light302).to({x: 325.007, y: 208.459, scale: 0.333, opacity: 0.002}, 1), 2160)
	.add(new Tween(light302).to({x: 302.853}, 1439).easing(cubicBezier(0.333, 0.216, 0.667, 0.502)), 2161)
	.add(new Tween(light302).to({y: 222.442}, 1439), 2161)
	.add(
		new Tween(light302).to({scale: 0.528}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.1],
				[0.125, 0.085, -0.042, -0.029, 0.093, 0.064],
				[0.403, 0.3, -0.093, -0.08, 0.133, 0.116],
				[0.802, 0.721, -0.133, -0.169, 0.066, 0.084],
				[1, 1, -0.066, -0.047, 0, 0],
			]),
		),
		2161,
	)
	.add(new Tween(light302).to({opacity: 1}, 503), 2161)
	.add(new Tween(light302).to({opacity: 1}, 936), 2664)
	// Light 3.03
	.add(new Tween(light303).to({x: 265.919}, 512).easing(cubicBezier(0.333, 0.284, 0.667, 0.6)), 0)
	.add(new Tween(light303).to({y: 200.352, scale: 0.667, opacity: 1}, 512), 0)
	.add(
		new Tween(light303).to({x: 204.43}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.101],
				[0.535, 0.388, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.288, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light303).to({y: 177.848}, 976).easing(cubicBezier(0.333, 0.159, 0.667, 0.322)), 512)
	.add(
		new Tween(light303).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light303).to({opacity: 1}, 976), 512)
	.add(
		new Tween(light303).to({x: 93.708}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light303).to({y: 132.267}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.089],
				[0.535, 0.367, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.306, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light303).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light303).to({opacity: 1}, 312), 1488)
	.add(new Tween(light303).to({opacity: 0.511}, 176), 1800)
	.add(
		new Tween(light303).to({x: -37.04}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.168, 0.105],
				[0.505, 0.39, -0.168, -0.16, 0.165, 0.157],
				[1, 1, -0.165, -0.263, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light303).to({y: 77.62}, 184).easing(cubicBezier(0.333, 0.209, 0.667, 0.466)), 1976)
	.add(
		new Tween(light303).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light303).to({opacity: 0}, 184), 1976)
	.add(new Tween(light303).to({x: 307.323, y: 205.967, scale: 0.333, opacity: 0.002}, 1), 2160)
	.add(new Tween(light303).to({x: 281.181}, 1439).easing(cubicBezier(0.333, 0.25, 0.667, 0.541)), 2161)
	.add(
		new Tween(light303).to({y: 204.257}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.091, -0.126],
				[0.273, -0.253, -0.091, 0.033, 0.094, -0.034],
				[0.555, -0.157, -0.093, -0.1, 0.148, 0.165],
				[1, 1, -0.148, -0.633, 0, 0],
			]),
		),
		2161,
	)
	.add(
		new Tween(light303).to({scale: 0.528}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.1],
				[0.125, 0.085, -0.042, -0.029, 0.093, 0.064],
				[0.403, 0.3, -0.093, -0.08, 0.133, 0.116],
				[0.802, 0.721, -0.133, -0.169, 0.066, 0.084],
				[1, 1, -0.066, -0.047, 0, 0],
			]),
		),
		2161,
	)
	.add(new Tween(light303).to({opacity: 1}, 503), 2161)
	.add(new Tween(light303).to({opacity: 1}, 936), 2664)
	// Light 3.04
	.add(new Tween(light304).to({x: 264.285, scale: 0.667, opacity: 1}, 512), 0)
	.add(new Tween(light304).to({y: 164.677}, 512).easing(cubicBezier(0.333, 0.27, 0.667, 0.59)), 0)
	.add(
		new Tween(light304).to({x: 227.767}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.105],
				[0.527, 0.392, -0.176, -0.165, 0.158, 0.147],
				[1, 1, -0.158, -0.282, 0, 0],
			]),
		),
		512,
	)
	.add(
		new Tween(light304).to({y: 110.329}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.095],
				[0.535, 0.377, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.296, 0, 0],
			]),
		),
		512,
	)
	.add(
		new Tween(light304).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light304).to({opacity: 1}, 976), 512)
	.add(
		new Tween(light304).to({x: 164.983}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.094],
				[0.535, 0.373, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.301, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light304).to({y: 8.372}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.304, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light304).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light304).to({opacity: 1}, 312), 1488)
	.add(new Tween(light304).to({opacity: 0.511}, 176), 1800)
	.add(new Tween(light304).to({x: 91.326}, 184).easing(cubicBezier(0.333, 0.21, 0.667, 0.471)), 1976)
	.add(
		new Tween(light304).to({y: -112.69}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.259, 0, 0],
			]),
		),
		1976,
	)
	.add(
		new Tween(light304).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light304).to({opacity: 0}, 184), 1976)
	.add(new Tween(light304).to({x: 294.481, y: 193.556, scale: 0.333, opacity: 0.002}, 1), 2160)
	.add(new Tween(light304).to({x: 274.337}, 1439).easing(cubicBezier(0.333, 0.284, 0.667, 0.591)), 2161)
	.add(new Tween(light304).to({y: 176.807}, 1439).easing(cubicBezier(0.333, 0.183, 0.667, 0.46)), 2161)
	.add(
		new Tween(light304).to({scale: 0.528}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.1],
				[0.125, 0.085, -0.042, -0.029, 0.093, 0.064],
				[0.403, 0.3, -0.093, -0.08, 0.133, 0.116],
				[0.802, 0.721, -0.133, -0.169, 0.066, 0.084],
				[1, 1, -0.066, -0.047, 0, 0],
			]),
		),
		2161,
	)
	.add(new Tween(light304).to({opacity: 1}, 503), 2161)
	.add(new Tween(light304).to({opacity: 1}, 936), 2664)
	// Light 3.05
	.add(new Tween(light305).to({x: 283.933, scale: 0.667, opacity: 1}, 512), 0)
	.add(new Tween(light305).to({y: 134.855}, 512).easing(cubicBezier(0.333, 0.286, 0.667, 0.598)), 0)
	.add(new Tween(light305).to({x: 286.333}, 976).easing(Easing.Quadratic.In), 512)
	.add(
		new Tween(light305).to({y: 69.422}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.098],
				[0.527, 0.377, -0.176, -0.164, 0.158, 0.147],
				[1, 1, -0.158, -0.294, 0, 0],
			]),
		),
		512,
	)
	.add(
		new Tween(light305).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light305).to({opacity: 1}, 976), 512)
	.add(new Tween(light305).to({x: 295.469}, 488).easing(cubicBezier(0.333, 0.166, 0.667, 0.306)), 1488)
	.add(
		new Tween(light305).to({y: -49.966}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light305).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light305).to({opacity: 1}, 312), 1488)
	.add(new Tween(light305).to({opacity: 0.511}, 176), 1800)
	.add(new Tween(light305).to({x: 307.037}, 184).easing(cubicBezier(0.333, 0.201, 0.667, 0.475)), 1976)
	.add(
		new Tween(light305).to({y: -191.202}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.254, 0, 0],
			]),
		),
		1976,
	)
	.add(
		new Tween(light305).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light305).to({opacity: 0}, 184), 1976)
	.add(new Tween(light305).to({x: 291.386, y: 175.967, scale: 0.333, opacity: 0.002}, 1), 2160)
	.add(new Tween(light305).to({x: 284.935}, 1439).easing(cubicBezier(0.333, 0.403, 0.667, 0.81)), 2161)
	.add(new Tween(light305).to({y: 150.577}, 1439).easing(cubicBezier(0.333, 0.226, 0.667, 0.524)), 2161)
	.add(
		new Tween(light305).to({scale: 0.528}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.1],
				[0.125, 0.085, -0.042, -0.029, 0.093, 0.064],
				[0.403, 0.3, -0.093, -0.08, 0.133, 0.116],
				[0.802, 0.721, -0.133, -0.169, 0.066, 0.084],
				[1, 1, -0.066, -0.047, 0, 0],
			]),
		),
		2161,
	)
	.add(new Tween(light305).to({opacity: 1}, 503), 2161)
	.add(new Tween(light305).to({opacity: 1}, 936), 2664)
	// Light 3.06
	.add(new Tween(light306).to({x: 317.356}, 512).easing(cubicBezier(0.333, 0.263, 0.667, 0.59)), 0)
	.add(new Tween(light306).to({y: 122.277}, 512).easing(cubicBezier(0.333, 0.285, 0.667, 0.608)), 0)
	.add(new Tween(light306).to({scale: 0.667, opacity: 1}, 512), 0)
	.add(
		new Tween(light306).to({x: 357.76}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.183, 0.095],
				[0.55, 0.384, -0.183, -0.176, 0.15, 0.144],
				[1, 1, -0.15, -0.293, 0, 0],
			]),
		),
		512,
	)
	.add(
		new Tween(light306).to({y: 70.752}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.102],
				[0.527, 0.385, -0.176, -0.164, 0.158, 0.147],
				[1, 1, -0.158, -0.287, 0, 0],
			]),
		),
		512,
	)
	.add(
		new Tween(light306).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light306).to({opacity: 1}, 976), 512)
	.add(
		new Tween(light306).to({x: 435.325}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.09],
				[0.535, 0.369, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.305, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light306).to({y: -20.466}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.095],
				[0.542, 0.379, -0.181, -0.171, 0.153, 0.144],
				[1, 1, -0.153, -0.297, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light306).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light306).to({opacity: 1}, 312), 1488)
	.add(new Tween(light306).to({opacity: 0.511}, 176), 1800)
	.add(
		new Tween(light306).to({x: 527.7}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.168, 0.104],
				[0.503, 0.387, -0.168, -0.159, 0.166, 0.158],
				[1, 1, -0.166, -0.264, 0, 0],
			]),
		),
		1976,
	)
	.add(
		new Tween(light306).to({y: -127.928}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.168, 0.105],
				[0.505, 0.39, -0.168, -0.16, 0.165, 0.157],
				[1, 1, -0.165, -0.262, 0, 0],
			]),
		),
		1976,
	)
	.add(
		new Tween(light306).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light306).to({opacity: 0}, 184), 1976)
	.add(new Tween(light306).to({x: 299.222, y: 159.919, scale: 0.333, opacity: 0.002}, 1), 2160)
	.add(new Tween(light306).to({x: 308.926}, 1439).easing(Easing.Sinusoidal.In), 2161)
	.add(new Tween(light306).to({y: 135.585}, 1439).easing(cubicBezier(0.333, 0.262, 0.667, 0.56)), 2161)
	.add(
		new Tween(light306).to({scale: 0.528}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.1],
				[0.125, 0.085, -0.042, -0.029, 0.093, 0.064],
				[0.403, 0.3, -0.093, -0.08, 0.133, 0.116],
				[0.802, 0.721, -0.133, -0.169, 0.066, 0.084],
				[1, 1, -0.066, -0.047, 0, 0],
			]),
		),
		2161,
	)
	.add(new Tween(light306).to({opacity: 1}, 503), 2161)
	.add(new Tween(light306).to({opacity: 1}, 936), 2664)
	// Light 3.07
	.add(new Tween(light307).to({x: 351.79}, 512).easing(cubicBezier(0.333, 0.284, 0.667, 0.592)), 0)
	.add(new Tween(light307).to({y: 131.747, scale: 0.667, opacity: 1}, 512), 0)
	.add(
		new Tween(light307).to({x: 414.763}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.097],
				[0.535, 0.381, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.294, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light307).to({y: 113.811}, 976).easing(cubicBezier(0.333, 0.221, 0.667, 0.447)), 512)
	.add(
		new Tween(light307).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light307).to({opacity: 1}, 976), 512)
	.add(
		new Tween(light307).to({x: 531.13}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.09],
				[0.527, 0.363, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light307).to({y: 85.606}, 488).easing(cubicBezier(0.333, 0.184, 0.667, 0.361)), 1488)
	.add(
		new Tween(light307).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light307).to({opacity: 1}, 312), 1488)
	.add(new Tween(light307).to({opacity: 0.511}, 176), 1800)
	.add(
		new Tween(light307).to({x: 669.029}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.411, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light307).to({y: 52.964}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.471)), 1976)
	.add(
		new Tween(light307).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light307).to({opacity: 0}, 184), 1976)
	.add(new Tween(light307).to({x: 314.993, y: 151.541, scale: 0.333, opacity: 0.002}, 1), 2160)
	.add(new Tween(light307).to({x: 337.147}, 1439).easing(cubicBezier(0.333, 0.216, 0.667, 0.502)), 2161)
	.add(new Tween(light307).to({y: 137.558}, 1439), 2161)
	.add(
		new Tween(light307).to({scale: 0.528}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.1],
				[0.125, 0.085, -0.042, -0.029, 0.093, 0.064],
				[0.403, 0.3, -0.093, -0.08, 0.133, 0.116],
				[0.802, 0.721, -0.133, -0.169, 0.066, 0.084],
				[1, 1, -0.066, -0.047, 0, 0],
			]),
		),
		2161,
	)
	.add(new Tween(light307).to({opacity: 1}, 503), 2161)
	.add(new Tween(light307).to({opacity: 1}, 936), 2664)
	// Light 3.08
	.add(new Tween(light308).to({x: 374.081}, 512).easing(cubicBezier(0.333, 0.284, 0.667, 0.6)), 0)
	.add(new Tween(light308).to({y: 159.648, scale: 0.667, opacity: 1}, 512), 0)
	.add(
		new Tween(light308).to({x: 435.57}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.101],
				[0.535, 0.388, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.288, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light308).to({y: 182.152}, 976).easing(cubicBezier(0.333, 0.159, 0.667, 0.322)), 512)
	.add(
		new Tween(light308).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light308).to({opacity: 1}, 976), 512)
	.add(
		new Tween(light308).to({x: 546.292}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light308).to({y: 227.733}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.089],
				[0.535, 0.367, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.306, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light308).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light308).to({opacity: 1}, 312), 1488)
	.add(new Tween(light308).to({opacity: 0.511}, 176), 1800)
	.add(
		new Tween(light308).to({x: 677.04}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.168, 0.105],
				[0.505, 0.39, -0.168, -0.16, 0.165, 0.157],
				[1, 1, -0.165, -0.263, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light308).to({y: 282.38}, 184).easing(cubicBezier(0.333, 0.209, 0.667, 0.466)), 1976)
	.add(
		new Tween(light308).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light308).to({opacity: 0}, 184), 1976)
	.add(new Tween(light308).to({x: 332.677, y: 154.033, scale: 0.333, opacity: 0.002}, 1), 2160)
	.add(new Tween(light308).to({x: 358.819}, 1439).easing(cubicBezier(0.333, 0.25, 0.667, 0.541)), 2161)
	.add(
		new Tween(light308).to({y: 155.743}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.091, -0.126],
				[0.273, -0.253, -0.091, 0.033, 0.094, -0.034],
				[0.555, -0.157, -0.093, -0.1, 0.148, 0.165],
				[1, 1, -0.148, -0.633, 0, 0],
			]),
		),
		2161,
	)
	.add(
		new Tween(light308).to({scale: 0.528}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.1],
				[0.125, 0.085, -0.042, -0.029, 0.093, 0.064],
				[0.403, 0.3, -0.093, -0.08, 0.133, 0.116],
				[0.802, 0.721, -0.133, -0.169, 0.066, 0.084],
				[1, 1, -0.066, -0.047, 0, 0],
			]),
		),
		2161,
	)
	.add(new Tween(light308).to({opacity: 1}, 503), 2161)
	.add(new Tween(light308).to({opacity: 1}, 936), 2664)
	// Light 3.09
	.add(new Tween(light309).to({x: 375.715, scale: 0.667, opacity: 1}, 512), 0)
	.add(new Tween(light309).to({y: 195.323}, 512).easing(cubicBezier(0.333, 0.27, 0.667, 0.59)), 0)
	.add(
		new Tween(light309).to({x: 412.233}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.105],
				[0.527, 0.392, -0.176, -0.165, 0.158, 0.147],
				[1, 1, -0.158, -0.282, 0, 0],
			]),
		),
		512,
	)
	.add(
		new Tween(light309).to({y: 249.671}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.095],
				[0.535, 0.377, -0.178, -0.168, 0.155, 0.146],
				[1, 1, -0.155, -0.296, 0, 0],
			]),
		),
		512,
	)
	.add(
		new Tween(light309).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light309).to({opacity: 1}, 976), 512)
	.add(
		new Tween(light309).to({x: 475.017}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.094],
				[0.535, 0.373, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.301, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light309).to({y: 351.628}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.304, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light309).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light309).to({opacity: 1}, 312), 1488)
	.add(new Tween(light309).to({opacity: 0.511}, 176), 1800)
	.add(new Tween(light309).to({x: 548.674}, 184).easing(cubicBezier(0.333, 0.21, 0.667, 0.471)), 1976)
	.add(
		new Tween(light309).to({y: 472.69}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.259, 0, 0],
			]),
		),
		1976,
	)
	.add(
		new Tween(light309).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light309).to({opacity: 0}, 184), 1976)
	.add(new Tween(light309).to({x: 345.519, y: 166.444, scale: 0.333, opacity: 0.002}, 1), 2160)
	.add(new Tween(light309).to({x: 365.663}, 1439).easing(cubicBezier(0.333, 0.284, 0.667, 0.591)), 2161)
	.add(new Tween(light309).to({y: 183.193}, 1439).easing(cubicBezier(0.333, 0.183, 0.667, 0.46)), 2161)
	.add(
		new Tween(light309).to({scale: 0.528}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.1],
				[0.125, 0.085, -0.042, -0.029, 0.093, 0.064],
				[0.403, 0.3, -0.093, -0.08, 0.133, 0.116],
				[0.802, 0.721, -0.133, -0.169, 0.066, 0.084],
				[1, 1, -0.066, -0.047, 0, 0],
			]),
		),
		2161,
	)
	.add(new Tween(light309).to({opacity: 1}, 503), 2161)
	.add(new Tween(light309).to({opacity: 1}, 936), 2664)
	// Light 3.10
	.add(new Tween(light310).to({x: 356.067, scale: 0.667, opacity: 1}, 512), 0)
	.add(new Tween(light310).to({y: 225.145}, 512).easing(cubicBezier(0.333, 0.286, 0.667, 0.598)), 0)
	.add(new Tween(light310).to({x: 353.667}, 976).easing(Easing.Quadratic.In), 512)
	.add(
		new Tween(light310).to({y: 290.578}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.098],
				[0.527, 0.377, -0.176, -0.164, 0.158, 0.147],
				[1, 1, -0.158, -0.294, 0, 0],
			]),
		),
		512,
	)
	.add(
		new Tween(light310).to({scale: 1.334}, 976).easing(
			curveEasing([
				[0, 0, 0, 0, 0.058, 0.006],
				[0.175, 0.095, -0.058, -0.035, 0.112, 0.068],
				[0.513, 0.344, -0.112, -0.102, 0.107, 0.096],
				[0.832, 0.713, -0.107, -0.156, 0.056, 0.082],
				[1, 1, -0.056, -0.134, 0, 0],
			]),
		),
		512,
	)
	.add(new Tween(light310).to({opacity: 1}, 976), 512)
	.add(new Tween(light310).to({x: 344.531}, 488).easing(cubicBezier(0.333, 0.166, 0.667, 0.306)), 1488)
	.add(
		new Tween(light310).to({y: 409.966}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		1488,
	)
	.add(
		new Tween(light310).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		1488,
	)
	.add(new Tween(light310).to({opacity: 1}, 312), 1488)
	.add(new Tween(light310).to({opacity: 0.511}, 176), 1800)
	.add(new Tween(light310).to({x: 332.963}, 184).easing(cubicBezier(0.333, 0.201, 0.667, 0.475)), 1976)
	.add(
		new Tween(light310).to({y: 551.202}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.254, 0, 0],
			]),
		),
		1976,
	)
	.add(
		new Tween(light310).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1976,
	)
	.add(new Tween(light310).to({opacity: 0}, 184), 1976)
	.add(new Tween(light310).to({x: 348.614, y: 184.033, scale: 0.333, opacity: 0.002}, 1), 2160)
	.add(new Tween(light310).to({x: 355.065}, 1439).easing(cubicBezier(0.333, 0.403, 0.667, 0.81)), 2161)
	.add(new Tween(light310).to({y: 209.423}, 1439).easing(cubicBezier(0.333, 0.226, 0.667, 0.524)), 2161)
	.add(
		new Tween(light310).to({scale: 0.528}, 1439).easing(
			curveEasing([
				[0, 0, 0, 0, 0.036, 0.1],
				[0.125, 0.085, -0.042, -0.029, 0.093, 0.064],
				[0.403, 0.3, -0.093, -0.08, 0.133, 0.116],
				[0.802, 0.721, -0.133, -0.169, 0.066, 0.084],
				[1, 1, -0.066, -0.047, 0, 0],
			]),
		),
		2161,
	)
	.add(new Tween(light310).to({opacity: 1}, 503), 2161)
	.add(new Tween(light310).to({opacity: 1}, 936), 2664)
	// Light 4.01
	.add(new Tween(light401).to({x: 244.065}, 768).easing(cubicBezier(0.333, 0.199, 0.667, 0.429)), 0)
	.add(new Tween(light401).to({y: 267.148}, 768).easing(cubicBezier(0.333, 0.217, 0.667, 0.462)), 0)
	.add(
		new Tween(light401).to({scale: 1.334}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, 0.085],
				[0.25, 0.158, -0.083, -0.059, 0.171, 0.121],
				[0.762, 0.642, -0.171, -0.216, 0.079, 0.1],
				[1, 1, -0.079, -0.177, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light401).to({opacity: 1}, 768), 0)
	.add(
		new Tween(light401).to({x: 137.977}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light401).to({y: 322.667}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.097],
				[0.542, 0.381, -0.181, -0.171, 0.153, 0.144],
				[1, 1, -0.153, -0.295, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light401).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light401).to({opacity: 1}, 312), 768)
	.add(new Tween(light401).to({opacity: 0.511}, 176), 1080)
	.add(
		new Tween(light401).to({x: 12.072}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.258, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light401).to({y: 387.7}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.471)), 1256)
	.add(
		new Tween(light401).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light401).to({opacity: 0}, 184), 1256)
	.add(new Tween(light401).to({x: 331.743, y: 206.403, scale: 0.333, opacity: 0.002}, 1), 1440)
	.add(new Tween(light401).to({x: 300.828}, 1951).easing(cubicBezier(0.333, 0.154, 0.667, 0.356)), 1441)
	.add(new Tween(light401).to({y: 234.51}, 1951).easing(cubicBezier(0.333, 0.258, 0.667, 0.53)), 1441)
	.add(
		new Tween(light401).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light401).to({opacity: 1}, 503), 1441)
	.add(new Tween(light401).to({opacity: 1}, 1448), 1944)
	.add(new Tween(light401).to({x: 293.694, y: 239.085, scale: 0.746, opacity: 1}, 208), 3392)
	// Light 4.02
	.add(
		new Tween(light402).to({x: 207.343}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.168, 0.101],
				[0.505, 0.379, -0.168, -0.157, 0.165, 0.154],
				[1, 1, -0.165, -0.278, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light402).to({y: 205.871}, 768).easing(Easing.Sinusoidal.In), 0)
	.add(
		new Tween(light402).to({scale: 1.334}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, 0.085],
				[0.25, 0.158, -0.083, -0.059, 0.171, 0.121],
				[0.762, 0.642, -0.171, -0.216, 0.079, 0.1],
				[1, 1, -0.079, -0.177, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light402).to({opacity: 1}, 768), 0)
	.add(
		new Tween(light402).to({x: 88.883}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light402).to({y: 188.43}, 488).easing(cubicBezier(0.333, 0.161, 0.667, 0.334)), 768)
	.add(
		new Tween(light402).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light402).to({opacity: 1}, 312), 768)
	.add(new Tween(light402).to({opacity: 0.511}, 176), 1080)
	.add(
		new Tween(light402).to({x: -51.202}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.254, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light402).to({y: 167.037}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.462)), 1256)
	.add(
		new Tween(light402).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light402).to({opacity: 0}, 184), 1256)
	.add(new Tween(light402).to({x: 313.981, y: 208.263, scale: 0.333, opacity: 0.002}, 1), 1440)
	.add(
		new Tween(light402).to({x: 272.449}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.104],
				[0.535, 0.403, -0.178, -0.171, 0.155, 0.149],
				[1, 1, -0.155, -0.269, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light402).to({y: 212.83}, 1951).easing(Easing.Quadratic.Out), 1441)
	.add(
		new Tween(light402).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light402).to({opacity: 1}, 503), 1441)
	.add(new Tween(light402).to({opacity: 1}, 1448), 1944)
	.add(new Tween(light402).to({x: 263.988, y: 212.338, scale: 0.746, opacity: 1}, 208), 3392)
	// Light 4.03
	.add(new Tween(light403).to({x: 213.652}, 768).easing(cubicBezier(0.333, 0.212, 0.667, 0.449)), 0)
	.add(new Tween(light403).to({y: 134.712}, 768).easing(cubicBezier(0.333, 0.188, 0.667, 0.424)), 0)
	.add(
		new Tween(light403).to({scale: 1.334}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, 0.085],
				[0.25, 0.158, -0.083, -0.059, 0.171, 0.121],
				[0.762, 0.642, -0.171, -0.216, 0.079, 0.1],
				[1, 1, -0.079, -0.177, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light403).to({opacity: 1}, 768), 0)
	.add(
		new Tween(light403).to({x: 128.067}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.095],
				[0.542, 0.379, -0.181, -0.171, 0.153, 0.144],
				[1, 1, -0.153, -0.297, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light403).to({y: 50.973}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.369, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light403).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light403).to({opacity: 1}, 312), 768)
	.add(new Tween(light403).to({opacity: 0.511}, 176), 1080)
	.add(
		new Tween(light403).to({x: 27.31}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light403).to({y: -48.674}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.47)), 1256)
	.add(
		new Tween(light403).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light403).to({opacity: 0}, 184), 1256)
	.add(new Tween(light403).to({x: 298.518, y: 199.327, scale: 0.333, opacity: 0.002}, 1), 1440)
	.add(new Tween(light403).to({x: 262.233}, 1951).easing(cubicBezier(0.333, 0.23, 0.667, 0.48)), 1441)
	.add(new Tween(light403).to({y: 178.611}, 1951).easing(cubicBezier(0.333, 0.106, 0.667, 0.286)), 1441)
	.add(
		new Tween(light403).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light403).to({opacity: 1}, 503), 1441)
	.add(new Tween(light403).to({opacity: 1}, 1448), 1944)
	.add(new Tween(light403).to({x: 255.678, y: 173.239, scale: 0.746, opacity: 1}, 208), 3392)
	// Light 4.04
	.add(new Tween(light404).to({x: 260.582}, 768).easing(cubicBezier(0.333, 0.246, 0.667, 0.491)), 0)
	.add(
		new Tween(light404).to({y: 80.851}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.106],
				[0.527, 0.397, -0.176, -0.168, 0.158, 0.15],
				[1, 1, -0.158, -0.268, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(light404).to({scale: 1.334}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, 0.085],
				[0.25, 0.158, -0.083, -0.059, 0.171, 0.121],
				[0.762, 0.642, -0.171, -0.216, 0.079, 0.1],
				[1, 1, -0.079, -0.177, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light404).to({opacity: 1}, 768), 0)
	.add(new Tween(light404).to({x: 240.564}, 488).easing(cubicBezier(0.333, 0.18, 0.667, 0.372)), 768)
	.add(
		new Tween(light404).to({y: -37.201}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light404).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light404).to({opacity: 1}, 312), 768)
	.add(new Tween(light404).to({opacity: 0.511}, 176), 1080)
	.add(new Tween(light404).to({x: 217.62}, 184).easing(cubicBezier(0.333, 0.217, 0.667, 0.465)), 1256)
	.add(
		new Tween(light404).to({y: -177.04}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.259, 0, 0],
			]),
		),
		1256,
	)
	.add(
		new Tween(light404).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light404).to({opacity: 0}, 184), 1256)
	.add(new Tween(light404).to({x: 291.261, y: 183.009, scale: 0.333, opacity: 0.002}, 1), 1440)
	.add(new Tween(light404).to({x: 274.082}, 1951), 1441)
	.add(
		new Tween(light404).to({y: 144.922}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.09],
				[0.513, 0.364, -0.171, -0.159, 0.162, 0.151],
				[1, 1, -0.162, -0.294, 0, 0],
			]),
		),
		1441,
	)
	.add(
		new Tween(light404).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light404).to({opacity: 1}, 503), 1441)
	.add(new Tween(light404).to({opacity: 1}, 1448), 1944)
	.add(new Tween(light404).to({x: 271.936, y: 136.723, scale: 0.746, opacity: 1}, 208), 3392)
	// Light 4.05
	.add(new Tween(light405).to({x: 330.208}, 768).easing(cubicBezier(0.333, 0.182, 0.667, 0.411)), 0)
	.add(new Tween(light405).to({y: 64.862}, 768).easing(cubicBezier(0.333, 0.207, 0.667, 0.441)), 0)
	.add(
		new Tween(light405).to({scale: 1.334}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, 0.085],
				[0.25, 0.158, -0.083, -0.059, 0.171, 0.121],
				[0.762, 0.642, -0.171, -0.216, 0.079, 0.1],
				[1, 1, -0.079, -0.177, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light405).to({opacity: 1}, 768), 0)
	.add(
		new Tween(light405).to({x: 383.402}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.093],
				[0.542, 0.375, -0.181, -0.171, 0.153, 0.144],
				[1, 1, -0.153, -0.3, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light405).to({y: -42.411}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.372, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light405).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light405).to({opacity: 1}, 312), 768)
	.add(new Tween(light405).to({opacity: 0.511}, 176), 1080)
	.add(new Tween(light405).to({x: 447.036}, 184).easing(cubicBezier(0.333, 0.209, 0.667, 0.469)), 1256)
	.add(
		new Tween(light405).to({y: -169.029}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.259, 0, 0],
			]),
		),
		1256,
	)
	.add(
		new Tween(light405).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light405).to({opacity: 0}, 184), 1256)
	.add(new Tween(light405).to({x: 294.981, y: 165.542, scale: 0.333, opacity: 0.002}, 1), 1440)
	.add(new Tween(light405).to({x: 303.47}, 1951).easing(Easing.Cubic.In), 1441)
	.add(
		new Tween(light405).to({y: 124.631}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.114],
				[0.535, 0.419, -0.178, -0.172, 0.155, 0.149],
				[1, 1, -0.155, -0.256, 0, 0],
			]),
		),
		1441,
	)
	.add(
		new Tween(light405).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light405).to({opacity: 1}, 503), 1441)
	.add(new Tween(light405).to({opacity: 1}, 1448), 1944)
	.add(new Tween(light405).to({x: 306.553, y: 116.737, scale: 0.746, opacity: 1}, 208), 3392)
	// Light 4.06
	.add(new Tween(light406).to({x: 395.935}, 768).easing(cubicBezier(0.333, 0.199, 0.667, 0.429)), 0)
	.add(new Tween(light406).to({y: 92.852}, 768).easing(cubicBezier(0.333, 0.217, 0.667, 0.462)), 0)
	.add(
		new Tween(light406).to({scale: 1.334}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, 0.085],
				[0.25, 0.158, -0.083, -0.059, 0.171, 0.121],
				[0.762, 0.642, -0.171, -0.216, 0.079, 0.1],
				[1, 1, -0.079, -0.177, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light406).to({opacity: 1}, 768), 0)
	.add(
		new Tween(light406).to({x: 502.023}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light406).to({y: 37.333}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.097],
				[0.542, 0.381, -0.181, -0.171, 0.153, 0.144],
				[1, 1, -0.153, -0.295, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light406).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light406).to({opacity: 1}, 312), 768)
	.add(new Tween(light406).to({opacity: 0.511}, 176), 1080)
	.add(
		new Tween(light406).to({x: 627.928}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.258, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light406).to({y: -27.7}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.471)), 1256)
	.add(
		new Tween(light406).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light406).to({opacity: 0}, 184), 1256)
	.add(new Tween(light406).to({x: 308.257, y: 153.597, scale: 0.333, opacity: 0.002}, 1), 1440)
	.add(new Tween(light406).to({x: 339.172}, 1951).easing(cubicBezier(0.333, 0.154, 0.667, 0.356)), 1441)
	.add(new Tween(light406).to({y: 125.49}, 1951).easing(cubicBezier(0.333, 0.258, 0.667, 0.53)), 1441)
	.add(
		new Tween(light406).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light406).to({opacity: 1}, 503), 1441)
	.add(new Tween(light406).to({opacity: 1}, 1448), 1944)
	.add(new Tween(light406).to({x: 346.306, y: 120.915, scale: 0.746, opacity: 1}, 208), 3392)
	// Light 4.07
	.add(
		new Tween(light407).to({x: 432.657}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.168, 0.101],
				[0.505, 0.379, -0.168, -0.157, 0.165, 0.154],
				[1, 1, -0.165, -0.278, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light407).to({y: 154.129}, 768).easing(Easing.Sinusoidal.In), 0)
	.add(
		new Tween(light407).to({scale: 1.334}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, 0.085],
				[0.25, 0.158, -0.083, -0.059, 0.171, 0.121],
				[0.762, 0.642, -0.171, -0.216, 0.079, 0.1],
				[1, 1, -0.079, -0.177, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light407).to({opacity: 1}, 768), 0)
	.add(
		new Tween(light407).to({x: 551.117}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light407).to({y: 171.57}, 488).easing(cubicBezier(0.333, 0.161, 0.667, 0.334)), 768)
	.add(
		new Tween(light407).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light407).to({opacity: 1}, 312), 768)
	.add(new Tween(light407).to({opacity: 0.511}, 176), 1080)
	.add(
		new Tween(light407).to({x: 691.202}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.254, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light407).to({y: 192.963}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.462)), 1256)
	.add(
		new Tween(light407).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light407).to({opacity: 0}, 184), 1256)
	.add(new Tween(light407).to({x: 326.019, y: 151.737, scale: 0.333, opacity: 0.002}, 1), 1440)
	.add(
		new Tween(light407).to({x: 367.551}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.104],
				[0.535, 0.403, -0.178, -0.171, 0.155, 0.149],
				[1, 1, -0.155, -0.269, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light407).to({y: 147.17}, 1951).easing(Easing.Quadratic.Out), 1441)
	.add(
		new Tween(light407).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light407).to({opacity: 1}, 503), 1441)
	.add(new Tween(light407).to({opacity: 1}, 1448), 1944)
	.add(new Tween(light407).to({x: 376.012, y: 147.662, scale: 0.746, opacity: 1}, 208), 3392)
	// Light 4.08
	.add(new Tween(light408).to({x: 426.348}, 768).easing(cubicBezier(0.333, 0.212, 0.667, 0.449)), 0)
	.add(new Tween(light408).to({y: 225.288}, 768).easing(cubicBezier(0.333, 0.188, 0.667, 0.424)), 0)
	.add(
		new Tween(light408).to({scale: 1.334}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, 0.085],
				[0.25, 0.158, -0.083, -0.059, 0.171, 0.121],
				[0.762, 0.642, -0.171, -0.216, 0.079, 0.1],
				[1, 1, -0.079, -0.177, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light408).to({opacity: 1}, 768), 0)
	.add(
		new Tween(light408).to({x: 511.933}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.095],
				[0.542, 0.379, -0.181, -0.171, 0.153, 0.144],
				[1, 1, -0.153, -0.297, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light408).to({y: 309.027}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.369, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light408).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light408).to({opacity: 1}, 312), 768)
	.add(new Tween(light408).to({opacity: 0.511}, 176), 1080)
	.add(
		new Tween(light408).to({x: 612.69}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light408).to({y: 408.674}, 184).easing(cubicBezier(0.333, 0.211, 0.667, 0.47)), 1256)
	.add(
		new Tween(light408).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light408).to({opacity: 0}, 184), 1256)
	.add(new Tween(light408).to({x: 341.482, y: 160.673, scale: 0.333, opacity: 0.002}, 1), 1440)
	.add(new Tween(light408).to({x: 377.767}, 1951).easing(cubicBezier(0.333, 0.23, 0.667, 0.48)), 1441)
	.add(new Tween(light408).to({y: 181.389}, 1951).easing(cubicBezier(0.333, 0.106, 0.667, 0.286)), 1441)
	.add(
		new Tween(light408).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light408).to({opacity: 1}, 503), 1441)
	.add(new Tween(light408).to({opacity: 1}, 1448), 1944)
	.add(new Tween(light408).to({x: 384.322, y: 186.761, scale: 0.746, opacity: 1}, 208), 3392)
	// Light 4.09
	.add(new Tween(light409).to({x: 379.418}, 768).easing(cubicBezier(0.333, 0.246, 0.667, 0.491)), 0)
	.add(
		new Tween(light409).to({y: 279.149}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.106],
				[0.527, 0.397, -0.176, -0.168, 0.158, 0.15],
				[1, 1, -0.158, -0.268, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(light409).to({scale: 1.334}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, 0.085],
				[0.25, 0.158, -0.083, -0.059, 0.171, 0.121],
				[0.762, 0.642, -0.171, -0.216, 0.079, 0.1],
				[1, 1, -0.079, -0.177, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light409).to({opacity: 1}, 768), 0)
	.add(new Tween(light409).to({x: 399.436}, 488).easing(cubicBezier(0.333, 0.18, 0.667, 0.372)), 768)
	.add(
		new Tween(light409).to({y: 397.201}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.092],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light409).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light409).to({opacity: 1}, 312), 768)
	.add(new Tween(light409).to({opacity: 0.511}, 176), 1080)
	.add(new Tween(light409).to({x: 422.38}, 184).easing(cubicBezier(0.333, 0.217, 0.667, 0.465)), 1256)
	.add(
		new Tween(light409).to({y: 537.04}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.259, 0, 0],
			]),
		),
		1256,
	)
	.add(
		new Tween(light409).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light409).to({opacity: 0}, 184), 1256)
	.add(new Tween(light409).to({x: 348.739, y: 176.991, scale: 0.333, opacity: 0.002}, 1), 1440)
	.add(new Tween(light409).to({x: 365.918}, 1951), 1441)
	.add(
		new Tween(light409).to({y: 215.078}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.09],
				[0.513, 0.364, -0.171, -0.159, 0.162, 0.151],
				[1, 1, -0.162, -0.294, 0, 0],
			]),
		),
		1441,
	)
	.add(
		new Tween(light409).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light409).to({opacity: 1}, 503), 1441)
	.add(new Tween(light409).to({opacity: 1}, 1448), 1944)
	.add(new Tween(light409).to({x: 368.064, y: 223.277, scale: 0.746, opacity: 1}, 208), 3392)
	// Light 4.10
	.add(new Tween(light410).to({x: 309.792}, 768).easing(cubicBezier(0.333, 0.182, 0.667, 0.411)), 0)
	.add(new Tween(light410).to({y: 295.138}, 768).easing(cubicBezier(0.333, 0.207, 0.667, 0.441)), 0)
	.add(
		new Tween(light410).to({scale: 1.334}, 768).easing(
			curveEasing([
				[0, 0, 0, 0, 0.083, 0.085],
				[0.25, 0.158, -0.083, -0.059, 0.171, 0.121],
				[0.762, 0.642, -0.171, -0.216, 0.079, 0.1],
				[1, 1, -0.079, -0.177, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(light410).to({opacity: 1}, 768), 0)
	.add(
		new Tween(light410).to({x: 256.598}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.093],
				[0.542, 0.375, -0.181, -0.171, 0.153, 0.144],
				[1, 1, -0.153, -0.3, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light410).to({y: 402.411}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.372, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		768,
	)
	.add(
		new Tween(light410).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		768,
	)
	.add(new Tween(light410).to({opacity: 1}, 312), 768)
	.add(new Tween(light410).to({opacity: 0.511}, 176), 1080)
	.add(new Tween(light410).to({x: 192.964}, 184).easing(cubicBezier(0.333, 0.209, 0.667, 0.469)), 1256)
	.add(
		new Tween(light410).to({y: 529.029}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.259, 0, 0],
			]),
		),
		1256,
	)
	.add(
		new Tween(light410).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		1256,
	)
	.add(new Tween(light410).to({opacity: 0}, 184), 1256)
	.add(new Tween(light410).to({x: 345.019, y: 194.458, scale: 0.333, opacity: 0.002}, 1), 1440)
	.add(new Tween(light410).to({x: 336.53}, 1951).easing(Easing.Cubic.In), 1441)
	.add(
		new Tween(light410).to({y: 235.369}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.114],
				[0.535, 0.419, -0.178, -0.172, 0.155, 0.149],
				[1, 1, -0.155, -0.256, 0, 0],
			]),
		),
		1441,
	)
	.add(
		new Tween(light410).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		1441,
	)
	.add(new Tween(light410).to({opacity: 1}, 503), 1441)
	.add(new Tween(light410).to({opacity: 1}, 1448), 1944)
	.add(new Tween(light410).to({x: 333.447, y: 243.263, scale: 0.746, opacity: 1}, 208), 3392)
	// Light 5.01
	.add(new Tween(light501).to({x: 216.948, y: 232.357, scale: 1.334, opacity: 1}, 48), 0)
	.add(
		new Tween(light501).to({x: 97.787}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light501).to({y: 244.092}, 488).easing(cubicBezier(0.333, 0.185, 0.667, 0.37)), 48)
	.add(
		new Tween(light501).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light501).to({opacity: 1}, 312), 48)
	.add(new Tween(light501).to({opacity: 0.511}, 176), 360)
	.add(
		new Tween(light501).to({x: -43.312}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.259, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light501).to({y: 257.224}, 184).easing(cubicBezier(0.333, 0.206, 0.667, 0.481)), 536)
	.add(
		new Tween(light501).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light501).to({opacity: 0}, 184), 536)
	.add(new Tween(light501).to({x: 320.997, y: 208.879, scale: 0.333, opacity: 0.002}, 1), 720)
	.add(
		new Tween(light501).to({x: 281.804}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.095],
				[0.527, 0.383, -0.176, -0.167, 0.158, 0.15],
				[1, 1, -0.158, -0.283, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light501).to({y: 223.359}, 1951), 721)
	.add(
		new Tween(light501).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light501).to({opacity: 1}, 503), 721)
	.add(new Tween(light501).to({opacity: 1}, 1448), 1224)
	.add(
		new Tween(light501).to({x: 222.726}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.103],
				[0.535, 0.393, -0.178, -0.17, 0.155, 0.147],
				[1, 1, -0.155, -0.279, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light501).to({y: 231.721}, 928).easing(cubicBezier(0.333, 0.268, 0.667, 0.546)), 2672)
	.add(
		new Tween(light501).to({scale: 1.271}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, 0.003],
				[0.093, 0.05, -0.031, -0.018, 0.062, 0.035],
				[0.278, 0.167, -0.062, -0.043, 0.168, 0.117],
				[0.782, 0.654, -0.168, -0.225, 0.073, 0.097],
				[1, 1, -0.073, -0.115, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light501).to({opacity: 1}, 928), 2672)
	// Light 5.02
	.add(new Tween(light502).to({x: 205.854, y: 161.785, scale: 1.334, opacity: 1}, 48), 0)
	.add(
		new Tween(light502).to({x: 102.554}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.091],
				[0.527, 0.365, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light502).to({y: 101.238}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.091],
				[0.535, 0.368, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.305, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light502).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light502).to({opacity: 1}, 312), 48)
	.add(new Tween(light502).to({opacity: 0.511}, 176), 360)
	.add(
		new Tween(light502).to({x: -19.317}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light502).to({y: 28.926}, 184).easing(cubicBezier(0.333, 0.21, 0.667, 0.467)), 536)
	.add(
		new Tween(light502).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light502).to({opacity: 0}, 184), 536)
	.add(new Tween(light502).to({x: 303.832, y: 203.95, scale: 0.333, opacity: 0.002}, 1), 720)
	.add(new Tween(light502).to({x: 263.613}, 1951).easing(cubicBezier(0.333, 0.217, 0.667, 0.457)), 721)
	.add(new Tween(light502).to({y: 192.627}, 1951).easing(cubicBezier(0.333, 0.014, 0.667, 0.125)), 721)
	.add(
		new Tween(light502).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light502).to({opacity: 1}, 503), 721)
	.add(new Tween(light502).to({opacity: 1}, 1448), 1224)
	.add(
		new Tween(light502).to({x: 210.903}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.105],
				[0.527, 0.393, -0.176, -0.166, 0.158, 0.149],
				[1, 1, -0.158, -0.276, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light502).to({y: 164.667}, 928).easing(cubicBezier(0.333, 0.172, 0.667, 0.366)), 2672)
	.add(
		new Tween(light502).to({scale: 1.271}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, 0.003],
				[0.093, 0.05, -0.031, -0.018, 0.062, 0.035],
				[0.278, 0.167, -0.062, -0.043, 0.168, 0.117],
				[0.782, 0.654, -0.168, -0.225, 0.073, 0.097],
				[1, 1, -0.073, -0.115, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light502).to({opacity: 1}, 928), 2672)
	// Light 5.03
	.add(new Tween(light503).to({x: 238.361, y: 98.171, scale: 1.334, opacity: 1}, 48), 0)
	.add(
		new Tween(light503).to({x: 190.378}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.095],
				[0.535, 0.374, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.298, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light503).to({y: -11.531}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light503).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light503).to({opacity: 1}, 312), 48)
	.add(new Tween(light503).to({opacity: 0.511}, 176), 360)
	.add(new Tween(light503).to({x: 134.286}, 184).easing(cubicBezier(0.333, 0.212, 0.667, 0.472)), 536)
	.add(
		new Tween(light503).to({y: -141.667}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.113],
				[0.535, 0.419, -0.178, -0.174, 0.155, 0.152],
				[1, 1, -0.155, -0.247, 0, 0],
			]),
		),
		536,
	)
	.add(
		new Tween(light503).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light503).to({opacity: 0}, 184), 536)
	.add(new Tween(light503).to({x: 292.843, y: 189.873, scale: 0.333, opacity: 0.002}, 1), 720)
	.add(new Tween(light503).to({x: 266.96}, 1951).easing(cubicBezier(0.333, 0.277, 0.667, 0.542)), 721)
	.add(new Tween(light503).to({y: 157.072}, 1951).easing(cubicBezier(0.333, 0.164, 0.667, 0.364)), 721)
	.add(
		new Tween(light503).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light503).to({opacity: 1}, 503), 721)
	.add(new Tween(light503).to({opacity: 1}, 1448), 1224)
	.add(new Tween(light503).to({x: 240.751}, 928).easing(cubicBezier(0.333, 0.216, 0.667, 0.444)), 2672)
	.add(
		new Tween(light503).to({y: 103.47}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.099],
				[0.527, 0.382, -0.176, -0.166, 0.158, 0.148],
				[1, 1, -0.158, -0.285, 0, 0],
			]),
		),
		2672,
	)
	.add(
		new Tween(light503).to({scale: 1.271}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, 0.003],
				[0.093, 0.05, -0.031, -0.018, 0.062, 0.035],
				[0.278, 0.167, -0.062, -0.043, 0.168, 0.117],
				[0.782, 0.654, -0.168, -0.225, 0.073, 0.097],
				[1, 1, -0.073, -0.115, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light503).to({opacity: 1}, 928), 2672)
	// Light 5.04
	.add(new Tween(light504).to({x: 302.051, y: 65.812, scale: 1.334, opacity: 1}, 48), 0)
	.add(
		new Tween(light504).to({x: 327.713}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.084],
				[0.527, 0.357, -0.176, -0.162, 0.158, 0.145],
				[1, 1, -0.158, -0.316, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light504).to({y: -51.142}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.091],
				[0.527, 0.364, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light504).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light504).to({opacity: 1}, 312), 48)
	.add(new Tween(light504).to({opacity: 0.511}, 176), 360)
	.add(new Tween(light504).to({x: 358.825}, 184).easing(cubicBezier(0.333, 0.205, 0.667, 0.466)), 536)
	.add(
		new Tween(light504).to({y: -189.394}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.411, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		536,
	)
	.add(
		new Tween(light504).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light504).to({opacity: 0}, 184), 536)
	.add(new Tween(light504).to({x: 292.226, y: 172.024, scale: 0.333, opacity: 0.002}, 1), 720)
	.add(new Tween(light504).to({x: 289.516}, 976), 721)
	.add(
		new Tween(light504).to({y: 130.275}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.103],
				[0.52, 0.392, -0.173, -0.164, 0.16, 0.151],
				[1, 1, -0.16, -0.273, 0, 0],
			]),
		),
		721,
	)
	.add(
		new Tween(light504).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light504).to({opacity: 1}, 503), 721)
	.add(new Tween(light504).to({opacity: 1}, 1448), 1224)
	.add(new Tween(light504).to({x: 290.567}, 975).easing(Easing.Sinusoidal.In), 1697)
	.add(new Tween(light504).to({x: 300.869}, 928).easing(Easing.Sinusoidal.In), 2672)
	.add(
		new Tween(light504).to({y: 71.504}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.106],
				[0.542, 0.403, -0.181, -0.174, 0.153, 0.146],
				[1, 1, -0.153, -0.272, 0, 0],
			]),
		),
		2672,
	)
	.add(
		new Tween(light504).to({scale: 1.271}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, 0.003],
				[0.093, 0.05, -0.031, -0.018, 0.062, 0.035],
				[0.278, 0.167, -0.062, -0.043, 0.168, 0.117],
				[0.782, 0.654, -0.168, -0.225, 0.073, 0.097],
				[1, 1, -0.073, -0.115, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light504).to({opacity: 1}, 928), 2672)
	// Light 5.05
	.add(new Tween(light505).to({x: 372.596, y: 77.07, scale: 1.334, opacity: 1}, 48), 0)
	.add(
		new Tween(light505).to({x: 462.102}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.094],
				[0.542, 0.376, -0.181, -0.171, 0.153, 0.144],
				[1, 1, -0.153, -0.299, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light505).to({y: -2.465}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.094],
				[0.535, 0.373, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light505).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light505).to({opacity: 1}, 312), 48)
	.add(new Tween(light505).to({opacity: 0.511}, 176), 360)
	.add(
		new Tween(light505).to({x: 568.534, y: -96.025}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.168, 0.105],
				[0.505, 0.39, -0.168, -0.16, 0.165, 0.157],
				[1, 1, -0.165, -0.262, 0, 0],
			]),
		),
		536,
	)
	.add(
		new Tween(light505).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light505).to({opacity: 0}, 184), 536)
	.add(new Tween(light505).to({x: 302.218, y: 157.223, scale: 0.333, opacity: 0.002}, 1), 720)
	.add(new Tween(light505).to({x: 325.416}, 1951).easing(cubicBezier(0.333, 0.128, 0.667, 0.296)), 721)
	.add(new Tween(light505).to({y: 122.471}, 1951).easing(cubicBezier(0.333, 0.243, 0.667, 0.492)), 721)
	.add(
		new Tween(light505).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light505).to({opacity: 1}, 503), 721)
	.add(new Tween(light505).to({opacity: 1}, 1448), 1224)
	.add(
		new Tween(light505).to({x: 368.295}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.093],
				[0.52, 0.37, -0.173, -0.162, 0.16, 0.149],
				[1, 1, -0.16, -0.294, 0, 0],
			]),
		),
		2672,
	)
	.add(
		new Tween(light505).to({y: 80.98}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.112],
				[0.542, 0.412, -0.181, -0.174, 0.153, 0.146],
				[1, 1, -0.153, -0.266, 0, 0],
			]),
		),
		2672,
	)
	.add(
		new Tween(light505).to({scale: 1.271}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, 0.003],
				[0.093, 0.05, -0.031, -0.018, 0.062, 0.035],
				[0.278, 0.167, -0.062, -0.043, 0.168, 0.117],
				[0.782, 0.654, -0.168, -0.225, 0.073, 0.097],
				[1, 1, -0.073, -0.115, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light505).to({opacity: 1}, 928), 2672)
	// Light 5.06
	.add(new Tween(light506).to({x: 423.052, y: 127.643, scale: 1.334, opacity: 1}, 48), 0)
	.add(
		new Tween(light506).to({x: 542.213}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.371, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.303, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light506).to({y: 115.908}, 488).easing(cubicBezier(0.333, 0.185, 0.667, 0.37)), 48)
	.add(
		new Tween(light506).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light506).to({opacity: 1}, 312), 48)
	.add(new Tween(light506).to({opacity: 0.511}, 176), 360)
	.add(
		new Tween(light506).to({x: 683.312}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.171, 0.107],
				[0.513, 0.397, -0.171, -0.163, 0.162, 0.155],
				[1, 1, -0.162, -0.259, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light506).to({y: 102.776}, 184).easing(cubicBezier(0.333, 0.206, 0.667, 0.481)), 536)
	.add(
		new Tween(light506).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light506).to({opacity: 0}, 184), 536)
	.add(new Tween(light506).to({x: 319.003, y: 151.121, scale: 0.333, opacity: 0.002}, 1), 720)
	.add(
		new Tween(light506).to({x: 358.196}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.095],
				[0.527, 0.383, -0.176, -0.167, 0.158, 0.15],
				[1, 1, -0.158, -0.283, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light506).to({y: 136.641}, 1951), 721)
	.add(
		new Tween(light506).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light506).to({opacity: 1}, 503), 721)
	.add(new Tween(light506).to({opacity: 1}, 1448), 1224)
	.add(
		new Tween(light506).to({x: 417.274}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.103],
				[0.535, 0.393, -0.178, -0.17, 0.155, 0.147],
				[1, 1, -0.155, -0.279, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light506).to({y: 128.279}, 928).easing(cubicBezier(0.333, 0.268, 0.667, 0.546)), 2672)
	.add(
		new Tween(light506).to({scale: 1.271}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, 0.003],
				[0.093, 0.05, -0.031, -0.018, 0.062, 0.035],
				[0.278, 0.167, -0.062, -0.043, 0.168, 0.117],
				[0.782, 0.654, -0.168, -0.225, 0.073, 0.097],
				[1, 1, -0.073, -0.115, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light506).to({opacity: 1}, 928), 2672)
	// Light 5.07
	.add(new Tween(light507).to({x: 434.146, y: 198.215, scale: 1.334, opacity: 1}, 48), 0)
	.add(
		new Tween(light507).to({x: 537.446}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.091],
				[0.527, 0.365, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light507).to({y: 258.762}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.091],
				[0.535, 0.368, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.305, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light507).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light507).to({opacity: 1}, 312), 48)
	.add(new Tween(light507).to({opacity: 0.511}, 176), 360)
	.add(
		new Tween(light507).to({x: 659.317}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.109],
				[0.52, 0.404, -0.173, -0.167, 0.16, 0.154],
				[1, 1, -0.16, -0.255, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light507).to({y: 331.074}, 184).easing(cubicBezier(0.333, 0.21, 0.667, 0.467)), 536)
	.add(
		new Tween(light507).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light507).to({opacity: 0}, 184), 536)
	.add(new Tween(light507).to({x: 336.168, y: 156.05, scale: 0.333, opacity: 0.002}, 1), 720)
	.add(new Tween(light507).to({x: 376.387}, 1951).easing(cubicBezier(0.333, 0.217, 0.667, 0.457)), 721)
	.add(new Tween(light507).to({y: 167.373}, 1951).easing(cubicBezier(0.333, 0.014, 0.667, 0.125)), 721)
	.add(
		new Tween(light507).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light507).to({opacity: 1}, 503), 721)
	.add(new Tween(light507).to({opacity: 1}, 1448), 1224)
	.add(
		new Tween(light507).to({x: 429.097}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.105],
				[0.527, 0.393, -0.176, -0.166, 0.158, 0.149],
				[1, 1, -0.158, -0.276, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light507).to({y: 195.333}, 928).easing(cubicBezier(0.333, 0.172, 0.667, 0.366)), 2672)
	.add(
		new Tween(light507).to({scale: 1.271}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, 0.003],
				[0.093, 0.05, -0.031, -0.018, 0.062, 0.035],
				[0.278, 0.167, -0.062, -0.043, 0.168, 0.117],
				[0.782, 0.654, -0.168, -0.225, 0.073, 0.097],
				[1, 1, -0.073, -0.115, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light507).to({opacity: 1}, 928), 2672)
	// Light 5.08
	.add(new Tween(light508).to({x: 401.639, y: 261.829, scale: 1.334, opacity: 1}, 48), 0)
	.add(
		new Tween(light508).to({x: 449.622}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.095],
				[0.535, 0.374, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.298, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light508).to({y: 371.531}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.093],
				[0.535, 0.37, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light508).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light508).to({opacity: 1}, 312), 48)
	.add(new Tween(light508).to({opacity: 0.511}, 176), 360)
	.add(new Tween(light508).to({x: 505.714}, 184).easing(cubicBezier(0.333, 0.212, 0.667, 0.472)), 536)
	.add(
		new Tween(light508).to({y: 501.667}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.113],
				[0.535, 0.419, -0.178, -0.174, 0.155, 0.152],
				[1, 1, -0.155, -0.247, 0, 0],
			]),
		),
		536,
	)
	.add(
		new Tween(light508).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light508).to({opacity: 0}, 184), 536)
	.add(new Tween(light508).to({x: 347.157, y: 170.127, scale: 0.333, opacity: 0.002}, 1), 720)
	.add(new Tween(light508).to({x: 373.04}, 1951).easing(cubicBezier(0.333, 0.277, 0.667, 0.542)), 721)
	.add(new Tween(light508).to({y: 202.928}, 1951).easing(cubicBezier(0.333, 0.164, 0.667, 0.364)), 721)
	.add(
		new Tween(light508).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light508).to({opacity: 1}, 503), 721)
	.add(new Tween(light508).to({opacity: 1}, 1448), 1224)
	.add(new Tween(light508).to({x: 399.249}, 928).easing(cubicBezier(0.333, 0.216, 0.667, 0.444)), 2672)
	.add(
		new Tween(light508).to({y: 256.53}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.099],
				[0.527, 0.382, -0.176, -0.166, 0.158, 0.148],
				[1, 1, -0.158, -0.285, 0, 0],
			]),
		),
		2672,
	)
	.add(
		new Tween(light508).to({scale: 1.271}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, 0.003],
				[0.093, 0.05, -0.031, -0.018, 0.062, 0.035],
				[0.278, 0.167, -0.062, -0.043, 0.168, 0.117],
				[0.782, 0.654, -0.168, -0.225, 0.073, 0.097],
				[1, 1, -0.073, -0.115, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light508).to({opacity: 1}, 928), 2672)
	// Light 5.09
	.add(new Tween(light509).to({x: 337.949, y: 294.188, scale: 1.334, opacity: 1}, 48), 0)
	.add(
		new Tween(light509).to({x: 312.287}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.084],
				[0.527, 0.357, -0.176, -0.162, 0.158, 0.145],
				[1, 1, -0.158, -0.316, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light509).to({y: 411.142}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.091],
				[0.527, 0.364, -0.176, -0.163, 0.158, 0.146],
				[1, 1, -0.158, -0.307, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light509).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light509).to({opacity: 1}, 312), 48)
	.add(new Tween(light509).to({opacity: 0.511}, 176), 360)
	.add(new Tween(light509).to({x: 281.175}, 184).easing(cubicBezier(0.333, 0.205, 0.667, 0.466)), 536)
	.add(
		new Tween(light509).to({y: 549.394}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.176, 0.111],
				[0.527, 0.411, -0.176, -0.171, 0.158, 0.153],
				[1, 1, -0.158, -0.251, 0, 0],
			]),
		),
		536,
	)
	.add(
		new Tween(light509).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light509).to({opacity: 0}, 184), 536)
	.add(new Tween(light509).to({x: 347.774, y: 187.976, scale: 0.333, opacity: 0.002}, 1), 720)
	.add(new Tween(light509).to({x: 350.484}, 976), 721)
	.add(
		new Tween(light509).to({y: 229.725}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.103],
				[0.52, 0.392, -0.173, -0.164, 0.16, 0.151],
				[1, 1, -0.16, -0.273, 0, 0],
			]),
		),
		721,
	)
	.add(
		new Tween(light509).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light509).to({opacity: 1}, 503), 721)
	.add(new Tween(light509).to({opacity: 1}, 1448), 1224)
	.add(new Tween(light509).to({x: 349.433}, 975).easing(Easing.Sinusoidal.In), 1697)
	.add(new Tween(light509).to({x: 339.131}, 928).easing(Easing.Sinusoidal.In), 2672)
	.add(
		new Tween(light509).to({y: 288.496}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.106],
				[0.542, 0.403, -0.181, -0.174, 0.153, 0.146],
				[1, 1, -0.153, -0.272, 0, 0],
			]),
		),
		2672,
	)
	.add(
		new Tween(light509).to({scale: 1.271}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, 0.003],
				[0.093, 0.05, -0.031, -0.018, 0.062, 0.035],
				[0.278, 0.167, -0.062, -0.043, 0.168, 0.117],
				[0.782, 0.654, -0.168, -0.225, 0.073, 0.097],
				[1, 1, -0.073, -0.115, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light509).to({opacity: 1}, 928), 2672)
	// Light 5.10
	.add(new Tween(light510).to({x: 267.404, y: 282.93, scale: 1.334, opacity: 1}, 48), 0)
	.add(
		new Tween(light510).to({x: 177.898}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.094],
				[0.542, 0.376, -0.181, -0.171, 0.153, 0.144],
				[1, 1, -0.153, -0.299, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light510).to({y: 362.465}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.178, 0.094],
				[0.535, 0.373, -0.178, -0.167, 0.155, 0.145],
				[1, 1, -0.155, -0.302, 0, 0],
			]),
		),
		48,
	)
	.add(
		new Tween(light510).to({scale: 2.669}, 488).easing(
			curveEasing([
				[0, 0, 0, 0, 0.064, 0.019],
				[0.193, 0.106, -0.064, -0.039, 0.122, 0.074],
				[0.557, 0.386, -0.122, -0.117, 0.097, 0.093],
				[0.847, 0.735, -0.097, -0.146, 0.051, 0.077],
				[1, 1, -0.051, -0.119, 0, 0],
			]),
		),
		48,
	)
	.add(new Tween(light510).to({opacity: 1}, 312), 48)
	.add(new Tween(light510).to({opacity: 0.511}, 176), 360)
	.add(
		new Tween(light510).to({x: 71.466, y: 456.025}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.168, 0.105],
				[0.505, 0.39, -0.168, -0.16, 0.165, 0.157],
				[1, 1, -0.165, -0.262, 0, 0],
			]),
		),
		536,
	)
	.add(
		new Tween(light510).to({scale: 4.286}, 184).easing(
			curveEasing([
				[0, 0, 0, 0, 0.051, 0.016],
				[0.153, 0.1, -0.051, -0.036, 0.099, 0.07],
				[0.45, 0.337, -0.099, -0.09, 0.12, 0.108],
				[0.81, 0.726, -0.12, -0.155, 0.063, 0.082],
				[1, 1, -0.063, -0.112, 0, 0],
			]),
		),
		536,
	)
	.add(new Tween(light510).to({opacity: 0}, 184), 536)
	.add(new Tween(light510).to({x: 337.782, y: 202.777, scale: 0.333, opacity: 0.002}, 1), 720)
	.add(new Tween(light510).to({x: 314.584}, 1951).easing(cubicBezier(0.333, 0.128, 0.667, 0.296)), 721)
	.add(new Tween(light510).to({y: 237.529}, 1951).easing(cubicBezier(0.333, 0.243, 0.667, 0.492)), 721)
	.add(
		new Tween(light510).to({scale: 0.667}, 1951).easing(
			curveEasing([
				[0, 0, 0, 0, 0.026, 0.045],
				[0.078, 0.041, -0.026, -0.014, 0.052, 0.028],
				[0.233, 0.133, -0.052, -0.033, 0.166, 0.106],
				[0.73, 0.575, -0.166, -0.205, 0.09, 0.111],
				[1, 1, -0.09, -0.25, 0, 0],
			]),
		),
		721,
	)
	.add(new Tween(light510).to({opacity: 1}, 503), 721)
	.add(new Tween(light510).to({opacity: 1}, 1448), 1224)
	.add(
		new Tween(light510).to({x: 271.705}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.173, 0.093],
				[0.52, 0.37, -0.173, -0.162, 0.16, 0.149],
				[1, 1, -0.16, -0.294, 0, 0],
			]),
		),
		2672,
	)
	.add(
		new Tween(light510).to({y: 279.02}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.181, 0.112],
				[0.542, 0.412, -0.181, -0.174, 0.153, 0.146],
				[1, 1, -0.153, -0.266, 0, 0],
			]),
		),
		2672,
	)
	.add(
		new Tween(light510).to({scale: 1.271}, 928).easing(
			curveEasing([
				[0, 0, 0, 0, 0.031, 0.003],
				[0.093, 0.05, -0.031, -0.018, 0.062, 0.035],
				[0.278, 0.167, -0.062, -0.043, 0.168, 0.117],
				[0.782, 0.654, -0.168, -0.225, 0.073, 0.097],
				[1, 1, -0.073, -0.115, 0, 0],
			]),
		),
		2672,
	)
	.add(new Tween(light510).to({opacity: 1}, 928), 2672)
	// Core
	.add(new Tween(core).to({scale: 1.25, opacity: 0.4}, 900).easing(Easing.Sinusoidal.InOut), 0)
	.add(new Tween(core).to({scale: 0.8, opacity: 0.18}, 900).easing(Easing.Sinusoidal.InOut), 900)
	.add(new Tween(core).to({scale: 1.25, opacity: 0.4}, 900).easing(Easing.Sinusoidal.InOut), 1800)
	.add(new Tween(core).to({scale: 0.8, opacity: 0.18}, 900).easing(Easing.Sinusoidal.InOut), 2700)
