// Card carousel: a ring of cards, one step at a time.
// A template for the tween.js timeline editor: it comes in a templates pack (File › Import templates).

import {Easing, cubicBezier, curveEasing, Timeline, Tween} from '@tweenjs/tween.js'

const pager01 = {
	name: 'Pager 01',
	shape: 'circle',
	color: '#ff6b6b',
	width: 8,
	height: 8,
	x: 280,
	y: 332,
	scale: 1.9,
	rotation: 0,
	opacity: 1,
}
const pager02 = {
	name: 'Pager 02',
	shape: 'circle',
	color: '#ffd43b',
	width: 8,
	height: 8,
	x: 300,
	y: 332,
	scale: 1,
	rotation: 0,
	opacity: 0.35,
}
const pager03 = {
	name: 'Pager 03',
	shape: 'circle',
	color: '#69db7c',
	width: 8,
	height: 8,
	x: 320,
	y: 332,
	scale: 1,
	rotation: 0,
	opacity: 0.35,
}
const pager04 = {
	name: 'Pager 04',
	shape: 'circle',
	color: '#4dabf7',
	width: 8,
	height: 8,
	x: 340,
	y: 332,
	scale: 1,
	rotation: 0,
	opacity: 0.35,
}
const pager05 = {
	name: 'Pager 05',
	shape: 'circle',
	color: '#b197fc',
	width: 8,
	height: 8,
	x: 360,
	y: 332,
	scale: 1,
	rotation: 0,
	opacity: 0.35,
}
const card01Front = {
	name: 'Card 01 (front)',
	shape: 'rect',
	color: '#ff6b6b',
	width: 104,
	height: 140,
	x: 320,
	y: 152,
	scale: 1.08,
	rotation: 0,
	opacity: 1,
}
const card02Front = {
	name: 'Card 02 (front)',
	shape: 'rect',
	color: '#ffd43b',
	width: 104,
	height: 140,
	x: 523.526,
	y: 163.056,
	scale: 0.88,
	rotation: 0,
	opacity: 1,
}
const card03Front = {
	name: 'Card 03 (front)',
	shape: 'rect',
	color: '#69db7c',
	width: 104,
	height: 140,
	x: 445.786,
	y: 180.944,
	scale: 0.555,
	rotation: 0,
	opacity: 0,
}
const card04Front = {
	name: 'Card 04 (front)',
	shape: 'rect',
	color: '#4dabf7',
	width: 104,
	height: 140,
	x: 194.214,
	y: 180.944,
	scale: 0.555,
	rotation: 0,
	opacity: 0,
}
const card05Front = {
	name: 'Card 05 (front)',
	shape: 'rect',
	color: '#b197fc',
	width: 104,
	height: 140,
	x: 116.474,
	y: 163.056,
	scale: 0.88,
	rotation: 0,
	opacity: 1,
}
const card01Back = {
	name: 'Card 01 (back)',
	shape: 'rect',
	color: '#ff6b6b',
	width: 104,
	height: 140,
	x: 320,
	y: 152,
	scale: 1.08,
	rotation: 0,
	opacity: 0,
}
const card02Back = {
	name: 'Card 02 (back)',
	shape: 'rect',
	color: '#ffd43b',
	width: 104,
	height: 140,
	x: 523.526,
	y: 163.056,
	scale: 0.88,
	rotation: 0,
	opacity: 0,
}
const card03Back = {
	name: 'Card 03 (back)',
	shape: 'rect',
	color: '#69db7c',
	width: 104,
	height: 140,
	x: 445.786,
	y: 180.944,
	scale: 0.555,
	rotation: 0,
	opacity: 0.393,
}
const card04Back = {
	name: 'Card 04 (back)',
	shape: 'rect',
	color: '#4dabf7',
	width: 104,
	height: 140,
	x: 194.214,
	y: 180.944,
	scale: 0.555,
	rotation: 0,
	opacity: 0.393,
}
const card05Back = {
	name: 'Card 05 (back)',
	shape: 'rect',
	color: '#b197fc',
	width: 104,
	height: 140,
	x: 116.474,
	y: 163.056,
	scale: 0.88,
	rotation: 0,
	opacity: 0,
}

export const layers = [
	pager01,
	pager02,
	pager03,
	pager04,
	pager05,
	card01Front,
	card02Front,
	card03Front,
	card04Front,
	card05Front,
	card01Back,
	card02Back,
	card03Back,
	card04Back,
	card05Back,
]
export const duration = 6000

export const timeline = new Timeline()
	// Pager 01
	.add(new Tween(pager01).to({scale: 1.45, opacity: 0.675}, 380).easing(Easing.Cubic.In), 0)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 380).easing(Easing.Cubic.Out), 380)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 440), 760)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 380), 1200)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 380), 1580)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 440), 1960)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 380), 2400)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 380), 2780)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 440), 3160)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 380), 3600)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 380), 3980)
	.add(new Tween(pager01).to({scale: 1, opacity: 0.35}, 440), 4360)
	.add(new Tween(pager01).to({scale: 1.45, opacity: 0.675}, 380).easing(Easing.Cubic.In), 4800)
	.add(new Tween(pager01).to({scale: 1.9, opacity: 1}, 380).easing(Easing.Cubic.Out), 5180)
	.add(new Tween(pager01).to({scale: 1.9, opacity: 1}, 440), 5560)
	// Pager 02
	.add(new Tween(pager02).to({scale: 1.45, opacity: 0.675}, 380).easing(Easing.Cubic.In), 0)
	.add(new Tween(pager02).to({scale: 1.9, opacity: 1}, 380).easing(Easing.Cubic.Out), 380)
	.add(new Tween(pager02).to({scale: 1.9, opacity: 1}, 440), 760)
	.add(new Tween(pager02).to({scale: 1.45, opacity: 0.675}, 380).easing(Easing.Cubic.In), 1200)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 380).easing(Easing.Cubic.Out), 1580)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 440), 1960)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 380), 2400)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 380), 2780)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 440), 3160)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 380), 3600)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 380), 3980)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 440), 4360)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 380), 4800)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 380), 5180)
	.add(new Tween(pager02).to({scale: 1, opacity: 0.35}, 440), 5560)
	// Pager 03
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 380), 0)
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 380), 380)
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 440), 760)
	.add(new Tween(pager03).to({scale: 1.45, opacity: 0.675}, 380).easing(Easing.Cubic.In), 1200)
	.add(new Tween(pager03).to({scale: 1.9, opacity: 1}, 380).easing(Easing.Cubic.Out), 1580)
	.add(new Tween(pager03).to({scale: 1.9, opacity: 1}, 440), 1960)
	.add(new Tween(pager03).to({scale: 1.45, opacity: 0.675}, 380).easing(Easing.Cubic.In), 2400)
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 380).easing(Easing.Cubic.Out), 2780)
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 440), 3160)
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 380), 3600)
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 380), 3980)
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 440), 4360)
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 380), 4800)
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 380), 5180)
	.add(new Tween(pager03).to({scale: 1, opacity: 0.35}, 440), 5560)
	// Pager 04
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 380), 0)
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 380), 380)
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 440), 760)
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 380), 1200)
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 380), 1580)
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 440), 1960)
	.add(new Tween(pager04).to({scale: 1.45, opacity: 0.675}, 380).easing(Easing.Cubic.In), 2400)
	.add(new Tween(pager04).to({scale: 1.9, opacity: 1}, 380).easing(Easing.Cubic.Out), 2780)
	.add(new Tween(pager04).to({scale: 1.9, opacity: 1}, 440), 3160)
	.add(new Tween(pager04).to({scale: 1.45, opacity: 0.675}, 380).easing(Easing.Cubic.In), 3600)
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 380).easing(Easing.Cubic.Out), 3980)
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 440), 4360)
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 380), 4800)
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 380), 5180)
	.add(new Tween(pager04).to({scale: 1, opacity: 0.35}, 440), 5560)
	// Pager 05
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 380), 0)
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 380), 380)
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 440), 760)
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 380), 1200)
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 380), 1580)
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 440), 1960)
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 380), 2400)
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 380), 2780)
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 440), 3160)
	.add(new Tween(pager05).to({scale: 1.45, opacity: 0.675}, 380).easing(Easing.Cubic.In), 3600)
	.add(new Tween(pager05).to({scale: 1.9, opacity: 1}, 380).easing(Easing.Cubic.Out), 3980)
	.add(new Tween(pager05).to({scale: 1.9, opacity: 1}, 440), 4360)
	.add(new Tween(pager05).to({scale: 1.45, opacity: 0.675}, 380).easing(Easing.Cubic.In), 4800)
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 380).easing(Easing.Cubic.Out), 5180)
	.add(new Tween(pager05).to({scale: 1, opacity: 0.35}, 440), 5560)
	// Card 01 (front)
	.add(
		new Tween(card01Front).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.192, 0],
				[0.577, 0.205, -0.192, -0.202, 0.076, 0.08],
				[0.805, 0.548, -0.076, -0.149, 0.065, 0.129],
				[1, 1, -0.065, -0.168, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(card01Front).to({y: 155.056}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.245, 0],
				[0.735, 0.162, -0.123, -0.162, 0.088, 0.119],
				[1, 1, -0.088, -0.511, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(card01Front).to({scale: 1.025}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.133, -0.121, -0.133, 0.064, 0.07],
				[0.902, 0.553, -0.064, -0.231, 0.022, 0.078],
				[0.967, 0.831, -0.022, -0.107, 0.011, 0.054],
				[1, 1, -0.011, 0.014, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(card01Front).to({opacity: 1}, 380), 0)
	.add(
		new Tween(card01Front).to({x: 116.474}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.097, 0.401],
				[0.29, 0.744, -0.097, -0.128, 0.193, 0.256],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		380,
	)
	.add(new Tween(card01Front).to({y: 163.056, scale: 0.88}, 380).easing(Easing.Cubic.Out), 380)
	.add(new Tween(card01Front).to({opacity: 1}, 380), 380)
	.add(new Tween(card01Front).to({x: 116.474, y: 163.056, scale: 0.88, opacity: 1}, 440), 760)
	.add(
		new Tween(card01Front).to({x: 106}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.002],
				[0.54, 0.287, -0.18, -0.265, 0.153, 0.226],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		1200,
	)
	.add(new Tween(card01Front).to({y: 167.97, scale: 0.791}, 301).easing(Easing.Cubic.In), 1200)
	.add(new Tween(card01Front).to({opacity: 1}, 301), 1200)
	.add(new Tween(card01Front).to({x: 106, y: 168.02, scale: 0.79, opacity: 0}, 1), 1501)
	.add(new Tween(card01Front).to({x: 116.474}, 78).easing(cubicBezier(0.333, 0.009, 0.667, 0.188)), 1502)
	.add(new Tween(card01Front).to({y: 172.944, scale: 0.7, opacity: 0}, 78), 1502)
	.add(
		new Tween(card01Front).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.073, 0.119],
				[0.22, 0.417, -0.073, -0.139, 0.075, 0.142],
				[0.445, 0.771, -0.075, -0.09, 0.185, 0.218],
				[1, 1, -0.185, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(new Tween(card01Front).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Cubic.Out), 1580)
	.add(new Tween(card01Front).to({opacity: 0}, 380), 1580)
	.add(new Tween(card01Front).to({x: 194.214, y: 180.944, scale: 0.555, opacity: 0}, 440), 1960)
	.add(
		new Tween(card01Front).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0],
				[0.695, 0.31, -0.222, -0.31, 0.102, 0.145],
				[1, 1, -0.102, -0.323, 0, 0],
			]),
		),
		2400,
	)
	.add(new Tween(card01Front).to({y: 184, scale: 0.5}, 380).easing(Easing.Sinusoidal.In), 2400)
	.add(new Tween(card01Front).to({opacity: 0}, 380), 2400)
	.add(
		new Tween(card01Front).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.102, 0.323],
				[0.305, 0.69, -0.102, -0.145, 0.222, 0.31],
				[1, 1, -0.232, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(new Tween(card01Front).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Sinusoidal.Out), 2780)
	.add(new Tween(card01Front).to({opacity: 0}, 380), 2780)
	.add(new Tween(card01Front).to({x: 445.786, y: 180.944, scale: 0.555, opacity: 0}, 440), 3160)
	.add(
		new Tween(card01Front).to({x: 523.526}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.185, 0],
				[0.555, 0.229, -0.185, -0.218, 0.075, 0.09],
				[0.78, 0.583, -0.075, -0.142, 0.073, 0.139],
				[1, 1, -0.073, -0.119, 0, 0],
			]),
		),
		3600,
	)
	.add(new Tween(card01Front).to({y: 172.944, scale: 0.7}, 380).easing(Easing.Cubic.In), 3600)
	.add(new Tween(card01Front).to({opacity: 0}, 380), 3600)
	.add(new Tween(card01Front).to({x: 534}, 78).easing(cubicBezier(0.333, 0.812, 0.667, 0.991)), 3980)
	.add(new Tween(card01Front).to({y: 168.02, scale: 0.79, opacity: 0}, 78), 3980)
	.add(new Tween(card01Front).to({x: 534, y: 167.97, scale: 0.791, opacity: 1}, 1), 4058)
	.add(
		new Tween(card01Front).to({x: 523.526}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.713, -0.153, -0.226, 0.18, 0.265],
				[1, 1, -0.18, -0.002, 0, 0],
			]),
		),
		4059,
	)
	.add(new Tween(card01Front).to({y: 163.056, scale: 0.88}, 301).easing(Easing.Cubic.Out), 4059)
	.add(new Tween(card01Front).to({opacity: 1}, 301), 4059)
	.add(new Tween(card01Front).to({x: 523.526, y: 163.056, scale: 0.88, opacity: 1}, 440), 4360)
	.add(
		new Tween(card01Front).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.256, -0.193, -0.256, 0.097, 0.128],
				[1, 1, -0.097, -0.401, 0, 0],
			]),
		),
		4800,
	)
	.add(new Tween(card01Front).to({y: 155.056, scale: 1.025}, 380).easing(Easing.Cubic.In), 4800)
	.add(new Tween(card01Front).to({opacity: 1}, 380), 4800)
	.add(
		new Tween(card01Front).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.065, 0.168],
				[0.195, 0.452, -0.065, -0.129, 0.076, 0.149],
				[0.423, 0.795, -0.076, -0.08, 0.192, 0.202],
				[1, 1, -0.192, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(
		new Tween(card01Front).to({y: 152}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.088, 0.511],
				[0.265, 0.838, -0.088, -0.119, 0.123, 0.162],
				[1, 1, -0.245, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(
		new Tween(card01Front).to({scale: 1.08}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.011, -0.014],
				[0.032, 0.169, -0.011, -0.054, 0.022, 0.107],
				[0.098, 0.447, -0.022, -0.078, 0.064, 0.231],
				[0.29, 0.867, -0.064, -0.07, 0.121, 0.133],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(new Tween(card01Front).to({opacity: 1}, 380), 5180)
	.add(new Tween(card01Front).to({x: 320, y: 152, scale: 1.08, opacity: 1}, 440), 5560)
	// Card 02 (front)
	.add(
		new Tween(card02Front).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.256, -0.193, -0.256, 0.097, 0.128],
				[1, 1, -0.097, -0.401, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(card02Front).to({y: 155.056, scale: 1.025}, 380).easing(Easing.Cubic.In), 0)
	.add(new Tween(card02Front).to({opacity: 1}, 380), 0)
	.add(
		new Tween(card02Front).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.065, 0.168],
				[0.195, 0.452, -0.065, -0.129, 0.076, 0.149],
				[0.423, 0.795, -0.076, -0.08, 0.192, 0.202],
				[1, 1, -0.192, 0, 0, 0],
			]),
		),
		380,
	)
	.add(
		new Tween(card02Front).to({y: 152}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.088, 0.511],
				[0.265, 0.838, -0.088, -0.119, 0.123, 0.162],
				[1, 1, -0.245, 0, 0, 0],
			]),
		),
		380,
	)
	.add(
		new Tween(card02Front).to({scale: 1.08}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.011, -0.014],
				[0.032, 0.169, -0.011, -0.054, 0.022, 0.107],
				[0.098, 0.447, -0.022, -0.078, 0.064, 0.231],
				[0.29, 0.867, -0.064, -0.07, 0.121, 0.133],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		380,
	)
	.add(new Tween(card02Front).to({opacity: 1}, 380), 380)
	.add(new Tween(card02Front).to({x: 320, y: 152, scale: 1.08, opacity: 1}, 440), 760)
	.add(
		new Tween(card02Front).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.192, 0],
				[0.577, 0.205, -0.192, -0.202, 0.076, 0.08],
				[0.805, 0.548, -0.076, -0.149, 0.065, 0.129],
				[1, 1, -0.065, -0.168, 0, 0],
			]),
		),
		1200,
	)
	.add(
		new Tween(card02Front).to({y: 155.056}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.245, 0],
				[0.735, 0.162, -0.123, -0.162, 0.088, 0.119],
				[1, 1, -0.088, -0.511, 0, 0],
			]),
		),
		1200,
	)
	.add(
		new Tween(card02Front).to({scale: 1.025}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.133, -0.121, -0.133, 0.064, 0.07],
				[0.902, 0.553, -0.064, -0.231, 0.022, 0.078],
				[0.967, 0.831, -0.022, -0.107, 0.011, 0.054],
				[1, 1, -0.011, 0.014, 0, 0],
			]),
		),
		1200,
	)
	.add(new Tween(card02Front).to({opacity: 1}, 380), 1200)
	.add(
		new Tween(card02Front).to({x: 116.474}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.097, 0.401],
				[0.29, 0.744, -0.097, -0.128, 0.193, 0.256],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(new Tween(card02Front).to({y: 163.056, scale: 0.88}, 380).easing(Easing.Cubic.Out), 1580)
	.add(new Tween(card02Front).to({opacity: 1}, 380), 1580)
	.add(new Tween(card02Front).to({x: 116.474, y: 163.056, scale: 0.88, opacity: 1}, 440), 1960)
	.add(
		new Tween(card02Front).to({x: 106}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.002],
				[0.54, 0.287, -0.18, -0.265, 0.153, 0.226],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		2400,
	)
	.add(new Tween(card02Front).to({y: 167.97, scale: 0.791}, 301).easing(Easing.Cubic.In), 2400)
	.add(new Tween(card02Front).to({opacity: 1}, 301), 2400)
	.add(new Tween(card02Front).to({x: 106, y: 168.02, scale: 0.79, opacity: 0}, 1), 2701)
	.add(new Tween(card02Front).to({x: 116.474}, 78).easing(cubicBezier(0.333, 0.009, 0.667, 0.188)), 2702)
	.add(new Tween(card02Front).to({y: 172.944, scale: 0.7, opacity: 0}, 78), 2702)
	.add(
		new Tween(card02Front).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.073, 0.119],
				[0.22, 0.417, -0.073, -0.139, 0.075, 0.142],
				[0.445, 0.771, -0.075, -0.09, 0.185, 0.218],
				[1, 1, -0.185, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(new Tween(card02Front).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Cubic.Out), 2780)
	.add(new Tween(card02Front).to({opacity: 0}, 380), 2780)
	.add(new Tween(card02Front).to({x: 194.214, y: 180.944, scale: 0.555, opacity: 0}, 440), 3160)
	.add(
		new Tween(card02Front).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0],
				[0.695, 0.31, -0.222, -0.31, 0.102, 0.145],
				[1, 1, -0.102, -0.323, 0, 0],
			]),
		),
		3600,
	)
	.add(new Tween(card02Front).to({y: 184, scale: 0.5}, 380).easing(Easing.Sinusoidal.In), 3600)
	.add(new Tween(card02Front).to({opacity: 0}, 380), 3600)
	.add(
		new Tween(card02Front).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.102, 0.323],
				[0.305, 0.69, -0.102, -0.145, 0.222, 0.31],
				[1, 1, -0.232, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(new Tween(card02Front).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Sinusoidal.Out), 3980)
	.add(new Tween(card02Front).to({opacity: 0}, 380), 3980)
	.add(new Tween(card02Front).to({x: 445.786, y: 180.944, scale: 0.555, opacity: 0}, 440), 4360)
	.add(
		new Tween(card02Front).to({x: 523.526}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.185, 0],
				[0.555, 0.229, -0.185, -0.218, 0.075, 0.09],
				[0.78, 0.583, -0.075, -0.142, 0.073, 0.139],
				[1, 1, -0.073, -0.119, 0, 0],
			]),
		),
		4800,
	)
	.add(new Tween(card02Front).to({y: 172.944, scale: 0.7}, 380).easing(Easing.Cubic.In), 4800)
	.add(new Tween(card02Front).to({opacity: 0}, 380), 4800)
	.add(new Tween(card02Front).to({x: 534}, 78).easing(cubicBezier(0.333, 0.812, 0.667, 0.991)), 5180)
	.add(new Tween(card02Front).to({y: 168.02, scale: 0.79, opacity: 0}, 78), 5180)
	.add(new Tween(card02Front).to({x: 534, y: 167.97, scale: 0.791, opacity: 1}, 1), 5258)
	.add(
		new Tween(card02Front).to({x: 523.526}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.713, -0.153, -0.226, 0.18, 0.265],
				[1, 1, -0.18, -0.002, 0, 0],
			]),
		),
		5259,
	)
	.add(new Tween(card02Front).to({y: 163.056, scale: 0.88}, 301).easing(Easing.Cubic.Out), 5259)
	.add(new Tween(card02Front).to({opacity: 1}, 301), 5259)
	.add(new Tween(card02Front).to({x: 523.526, y: 163.056, scale: 0.88, opacity: 1}, 440), 5560)
	// Card 03 (front)
	.add(
		new Tween(card03Front).to({x: 523.526}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.185, 0],
				[0.555, 0.229, -0.185, -0.218, 0.075, 0.09],
				[0.78, 0.583, -0.075, -0.142, 0.073, 0.139],
				[1, 1, -0.073, -0.119, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(card03Front).to({y: 172.944, scale: 0.7}, 380).easing(Easing.Cubic.In), 0)
	.add(new Tween(card03Front).to({opacity: 0}, 380), 0)
	.add(new Tween(card03Front).to({x: 534}, 78).easing(cubicBezier(0.333, 0.812, 0.667, 0.991)), 380)
	.add(new Tween(card03Front).to({y: 168.02, scale: 0.79, opacity: 0}, 78), 380)
	.add(new Tween(card03Front).to({x: 534, y: 167.97, scale: 0.791, opacity: 1}, 1), 458)
	.add(
		new Tween(card03Front).to({x: 523.526}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.713, -0.153, -0.226, 0.18, 0.265],
				[1, 1, -0.18, -0.002, 0, 0],
			]),
		),
		459,
	)
	.add(new Tween(card03Front).to({y: 163.056, scale: 0.88}, 301).easing(Easing.Cubic.Out), 459)
	.add(new Tween(card03Front).to({opacity: 1}, 301), 459)
	.add(new Tween(card03Front).to({x: 523.526, y: 163.056, scale: 0.88, opacity: 1}, 440), 760)
	.add(
		new Tween(card03Front).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.256, -0.193, -0.256, 0.097, 0.128],
				[1, 1, -0.097, -0.401, 0, 0],
			]),
		),
		1200,
	)
	.add(new Tween(card03Front).to({y: 155.056, scale: 1.025}, 380).easing(Easing.Cubic.In), 1200)
	.add(new Tween(card03Front).to({opacity: 1}, 380), 1200)
	.add(
		new Tween(card03Front).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.065, 0.168],
				[0.195, 0.452, -0.065, -0.129, 0.076, 0.149],
				[0.423, 0.795, -0.076, -0.08, 0.192, 0.202],
				[1, 1, -0.192, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(
		new Tween(card03Front).to({y: 152}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.088, 0.511],
				[0.265, 0.838, -0.088, -0.119, 0.123, 0.162],
				[1, 1, -0.245, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(
		new Tween(card03Front).to({scale: 1.08}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.011, -0.014],
				[0.032, 0.169, -0.011, -0.054, 0.022, 0.107],
				[0.098, 0.447, -0.022, -0.078, 0.064, 0.231],
				[0.29, 0.867, -0.064, -0.07, 0.121, 0.133],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(new Tween(card03Front).to({opacity: 1}, 380), 1580)
	.add(new Tween(card03Front).to({x: 320, y: 152, scale: 1.08, opacity: 1}, 440), 1960)
	.add(
		new Tween(card03Front).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.192, 0],
				[0.577, 0.205, -0.192, -0.202, 0.076, 0.08],
				[0.805, 0.548, -0.076, -0.149, 0.065, 0.129],
				[1, 1, -0.065, -0.168, 0, 0],
			]),
		),
		2400,
	)
	.add(
		new Tween(card03Front).to({y: 155.056}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.245, 0],
				[0.735, 0.162, -0.123, -0.162, 0.088, 0.119],
				[1, 1, -0.088, -0.511, 0, 0],
			]),
		),
		2400,
	)
	.add(
		new Tween(card03Front).to({scale: 1.025}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.133, -0.121, -0.133, 0.064, 0.07],
				[0.902, 0.553, -0.064, -0.231, 0.022, 0.078],
				[0.967, 0.831, -0.022, -0.107, 0.011, 0.054],
				[1, 1, -0.011, 0.014, 0, 0],
			]),
		),
		2400,
	)
	.add(new Tween(card03Front).to({opacity: 1}, 380), 2400)
	.add(
		new Tween(card03Front).to({x: 116.474}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.097, 0.401],
				[0.29, 0.744, -0.097, -0.128, 0.193, 0.256],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(new Tween(card03Front).to({y: 163.056, scale: 0.88}, 380).easing(Easing.Cubic.Out), 2780)
	.add(new Tween(card03Front).to({opacity: 1}, 380), 2780)
	.add(new Tween(card03Front).to({x: 116.474, y: 163.056, scale: 0.88, opacity: 1}, 440), 3160)
	.add(
		new Tween(card03Front).to({x: 106}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.002],
				[0.54, 0.287, -0.18, -0.265, 0.153, 0.226],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		3600,
	)
	.add(new Tween(card03Front).to({y: 167.97, scale: 0.791}, 301).easing(Easing.Cubic.In), 3600)
	.add(new Tween(card03Front).to({opacity: 1}, 301), 3600)
	.add(new Tween(card03Front).to({x: 106, y: 168.02, scale: 0.79, opacity: 0}, 1), 3901)
	.add(new Tween(card03Front).to({x: 116.474}, 78).easing(cubicBezier(0.333, 0.009, 0.667, 0.188)), 3902)
	.add(new Tween(card03Front).to({y: 172.944, scale: 0.7, opacity: 0}, 78), 3902)
	.add(
		new Tween(card03Front).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.073, 0.119],
				[0.22, 0.417, -0.073, -0.139, 0.075, 0.142],
				[0.445, 0.771, -0.075, -0.09, 0.185, 0.218],
				[1, 1, -0.185, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(new Tween(card03Front).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Cubic.Out), 3980)
	.add(new Tween(card03Front).to({opacity: 0}, 380), 3980)
	.add(new Tween(card03Front).to({x: 194.214, y: 180.944, scale: 0.555, opacity: 0}, 440), 4360)
	.add(
		new Tween(card03Front).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0],
				[0.695, 0.31, -0.222, -0.31, 0.102, 0.145],
				[1, 1, -0.102, -0.323, 0, 0],
			]),
		),
		4800,
	)
	.add(new Tween(card03Front).to({y: 184, scale: 0.5}, 380).easing(Easing.Sinusoidal.In), 4800)
	.add(new Tween(card03Front).to({opacity: 0}, 380), 4800)
	.add(
		new Tween(card03Front).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.102, 0.323],
				[0.305, 0.69, -0.102, -0.145, 0.222, 0.31],
				[1, 1, -0.232, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(new Tween(card03Front).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Sinusoidal.Out), 5180)
	.add(new Tween(card03Front).to({opacity: 0}, 380), 5180)
	.add(new Tween(card03Front).to({x: 445.786, y: 180.944, scale: 0.555, opacity: 0}, 440), 5560)
	// Card 04 (front)
	.add(
		new Tween(card04Front).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0],
				[0.695, 0.31, -0.222, -0.31, 0.102, 0.145],
				[1, 1, -0.102, -0.323, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(card04Front).to({y: 184, scale: 0.5}, 380).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(card04Front).to({opacity: 0}, 380), 0)
	.add(
		new Tween(card04Front).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.102, 0.323],
				[0.305, 0.69, -0.102, -0.145, 0.222, 0.31],
				[1, 1, -0.232, 0, 0, 0],
			]),
		),
		380,
	)
	.add(new Tween(card04Front).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Sinusoidal.Out), 380)
	.add(new Tween(card04Front).to({opacity: 0}, 380), 380)
	.add(new Tween(card04Front).to({x: 445.786, y: 180.944, scale: 0.555, opacity: 0}, 440), 760)
	.add(
		new Tween(card04Front).to({x: 523.526}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.185, 0],
				[0.555, 0.229, -0.185, -0.218, 0.075, 0.09],
				[0.78, 0.583, -0.075, -0.142, 0.073, 0.139],
				[1, 1, -0.073, -0.119, 0, 0],
			]),
		),
		1200,
	)
	.add(new Tween(card04Front).to({y: 172.944, scale: 0.7}, 380).easing(Easing.Cubic.In), 1200)
	.add(new Tween(card04Front).to({opacity: 0}, 380), 1200)
	.add(new Tween(card04Front).to({x: 534}, 78).easing(cubicBezier(0.333, 0.812, 0.667, 0.991)), 1580)
	.add(new Tween(card04Front).to({y: 168.02, scale: 0.79, opacity: 0}, 78), 1580)
	.add(new Tween(card04Front).to({x: 534, y: 167.97, scale: 0.791, opacity: 1}, 1), 1658)
	.add(
		new Tween(card04Front).to({x: 523.526}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.713, -0.153, -0.226, 0.18, 0.265],
				[1, 1, -0.18, -0.002, 0, 0],
			]),
		),
		1659,
	)
	.add(new Tween(card04Front).to({y: 163.056, scale: 0.88}, 301).easing(Easing.Cubic.Out), 1659)
	.add(new Tween(card04Front).to({opacity: 1}, 301), 1659)
	.add(new Tween(card04Front).to({x: 523.526, y: 163.056, scale: 0.88, opacity: 1}, 440), 1960)
	.add(
		new Tween(card04Front).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.256, -0.193, -0.256, 0.097, 0.128],
				[1, 1, -0.097, -0.401, 0, 0],
			]),
		),
		2400,
	)
	.add(new Tween(card04Front).to({y: 155.056, scale: 1.025}, 380).easing(Easing.Cubic.In), 2400)
	.add(new Tween(card04Front).to({opacity: 1}, 380), 2400)
	.add(
		new Tween(card04Front).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.065, 0.168],
				[0.195, 0.452, -0.065, -0.129, 0.076, 0.149],
				[0.423, 0.795, -0.076, -0.08, 0.192, 0.202],
				[1, 1, -0.192, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(
		new Tween(card04Front).to({y: 152}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.088, 0.511],
				[0.265, 0.838, -0.088, -0.119, 0.123, 0.162],
				[1, 1, -0.245, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(
		new Tween(card04Front).to({scale: 1.08}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.011, -0.014],
				[0.032, 0.169, -0.011, -0.054, 0.022, 0.107],
				[0.098, 0.447, -0.022, -0.078, 0.064, 0.231],
				[0.29, 0.867, -0.064, -0.07, 0.121, 0.133],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(new Tween(card04Front).to({opacity: 1}, 380), 2780)
	.add(new Tween(card04Front).to({x: 320, y: 152, scale: 1.08, opacity: 1}, 440), 3160)
	.add(
		new Tween(card04Front).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.192, 0],
				[0.577, 0.205, -0.192, -0.202, 0.076, 0.08],
				[0.805, 0.548, -0.076, -0.149, 0.065, 0.129],
				[1, 1, -0.065, -0.168, 0, 0],
			]),
		),
		3600,
	)
	.add(
		new Tween(card04Front).to({y: 155.056}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.245, 0],
				[0.735, 0.162, -0.123, -0.162, 0.088, 0.119],
				[1, 1, -0.088, -0.511, 0, 0],
			]),
		),
		3600,
	)
	.add(
		new Tween(card04Front).to({scale: 1.025}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.133, -0.121, -0.133, 0.064, 0.07],
				[0.902, 0.553, -0.064, -0.231, 0.022, 0.078],
				[0.967, 0.831, -0.022, -0.107, 0.011, 0.054],
				[1, 1, -0.011, 0.014, 0, 0],
			]),
		),
		3600,
	)
	.add(new Tween(card04Front).to({opacity: 1}, 380), 3600)
	.add(
		new Tween(card04Front).to({x: 116.474}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.097, 0.401],
				[0.29, 0.744, -0.097, -0.128, 0.193, 0.256],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(new Tween(card04Front).to({y: 163.056, scale: 0.88}, 380).easing(Easing.Cubic.Out), 3980)
	.add(new Tween(card04Front).to({opacity: 1}, 380), 3980)
	.add(new Tween(card04Front).to({x: 116.474, y: 163.056, scale: 0.88, opacity: 1}, 440), 4360)
	.add(
		new Tween(card04Front).to({x: 106}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.002],
				[0.54, 0.287, -0.18, -0.265, 0.153, 0.226],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		4800,
	)
	.add(new Tween(card04Front).to({y: 167.97, scale: 0.791}, 301).easing(Easing.Cubic.In), 4800)
	.add(new Tween(card04Front).to({opacity: 1}, 301), 4800)
	.add(new Tween(card04Front).to({x: 106, y: 168.02, scale: 0.79, opacity: 0}, 1), 5101)
	.add(new Tween(card04Front).to({x: 116.474}, 78).easing(cubicBezier(0.333, 0.009, 0.667, 0.188)), 5102)
	.add(new Tween(card04Front).to({y: 172.944, scale: 0.7, opacity: 0}, 78), 5102)
	.add(
		new Tween(card04Front).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.073, 0.119],
				[0.22, 0.417, -0.073, -0.139, 0.075, 0.142],
				[0.445, 0.771, -0.075, -0.09, 0.185, 0.218],
				[1, 1, -0.185, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(new Tween(card04Front).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Cubic.Out), 5180)
	.add(new Tween(card04Front).to({opacity: 0}, 380), 5180)
	.add(new Tween(card04Front).to({x: 194.214, y: 180.944, scale: 0.555, opacity: 0}, 440), 5560)
	// Card 05 (front)
	.add(
		new Tween(card05Front).to({x: 106}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.002],
				[0.54, 0.287, -0.18, -0.265, 0.153, 0.226],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(card05Front).to({y: 167.97, scale: 0.791}, 301).easing(Easing.Cubic.In), 0)
	.add(new Tween(card05Front).to({opacity: 1}, 301), 0)
	.add(new Tween(card05Front).to({x: 106, y: 168.02, scale: 0.79, opacity: 0}, 1), 301)
	.add(new Tween(card05Front).to({x: 116.474}, 78).easing(cubicBezier(0.333, 0.009, 0.667, 0.188)), 302)
	.add(new Tween(card05Front).to({y: 172.944, scale: 0.7, opacity: 0}, 78), 302)
	.add(
		new Tween(card05Front).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.073, 0.119],
				[0.22, 0.417, -0.073, -0.139, 0.075, 0.142],
				[0.445, 0.771, -0.075, -0.09, 0.185, 0.218],
				[1, 1, -0.185, 0, 0, 0],
			]),
		),
		380,
	)
	.add(new Tween(card05Front).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Cubic.Out), 380)
	.add(new Tween(card05Front).to({opacity: 0}, 380), 380)
	.add(new Tween(card05Front).to({x: 194.214, y: 180.944, scale: 0.555, opacity: 0}, 440), 760)
	.add(
		new Tween(card05Front).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0],
				[0.695, 0.31, -0.222, -0.31, 0.102, 0.145],
				[1, 1, -0.102, -0.323, 0, 0],
			]),
		),
		1200,
	)
	.add(new Tween(card05Front).to({y: 184, scale: 0.5}, 380).easing(Easing.Sinusoidal.In), 1200)
	.add(new Tween(card05Front).to({opacity: 0}, 380), 1200)
	.add(
		new Tween(card05Front).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.102, 0.323],
				[0.305, 0.69, -0.102, -0.145, 0.222, 0.31],
				[1, 1, -0.232, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(new Tween(card05Front).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Sinusoidal.Out), 1580)
	.add(new Tween(card05Front).to({opacity: 0}, 380), 1580)
	.add(new Tween(card05Front).to({x: 445.786, y: 180.944, scale: 0.555, opacity: 0}, 440), 1960)
	.add(
		new Tween(card05Front).to({x: 523.526}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.185, 0],
				[0.555, 0.229, -0.185, -0.218, 0.075, 0.09],
				[0.78, 0.583, -0.075, -0.142, 0.073, 0.139],
				[1, 1, -0.073, -0.119, 0, 0],
			]),
		),
		2400,
	)
	.add(new Tween(card05Front).to({y: 172.944, scale: 0.7}, 380).easing(Easing.Cubic.In), 2400)
	.add(new Tween(card05Front).to({opacity: 0}, 380), 2400)
	.add(new Tween(card05Front).to({x: 534}, 78).easing(cubicBezier(0.333, 0.812, 0.667, 0.991)), 2780)
	.add(new Tween(card05Front).to({y: 168.02, scale: 0.79, opacity: 0}, 78), 2780)
	.add(new Tween(card05Front).to({x: 534, y: 167.97, scale: 0.791, opacity: 1}, 1), 2858)
	.add(
		new Tween(card05Front).to({x: 523.526}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.713, -0.153, -0.226, 0.18, 0.265],
				[1, 1, -0.18, -0.002, 0, 0],
			]),
		),
		2859,
	)
	.add(new Tween(card05Front).to({y: 163.056, scale: 0.88}, 301).easing(Easing.Cubic.Out), 2859)
	.add(new Tween(card05Front).to({opacity: 1}, 301), 2859)
	.add(new Tween(card05Front).to({x: 523.526, y: 163.056, scale: 0.88, opacity: 1}, 440), 3160)
	.add(
		new Tween(card05Front).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.256, -0.193, -0.256, 0.097, 0.128],
				[1, 1, -0.097, -0.401, 0, 0],
			]),
		),
		3600,
	)
	.add(new Tween(card05Front).to({y: 155.056, scale: 1.025}, 380).easing(Easing.Cubic.In), 3600)
	.add(new Tween(card05Front).to({opacity: 1}, 380), 3600)
	.add(
		new Tween(card05Front).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.065, 0.168],
				[0.195, 0.452, -0.065, -0.129, 0.076, 0.149],
				[0.423, 0.795, -0.076, -0.08, 0.192, 0.202],
				[1, 1, -0.192, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(
		new Tween(card05Front).to({y: 152}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.088, 0.511],
				[0.265, 0.838, -0.088, -0.119, 0.123, 0.162],
				[1, 1, -0.245, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(
		new Tween(card05Front).to({scale: 1.08}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.011, -0.014],
				[0.032, 0.169, -0.011, -0.054, 0.022, 0.107],
				[0.098, 0.447, -0.022, -0.078, 0.064, 0.231],
				[0.29, 0.867, -0.064, -0.07, 0.121, 0.133],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(new Tween(card05Front).to({opacity: 1}, 380), 3980)
	.add(new Tween(card05Front).to({x: 320, y: 152, scale: 1.08, opacity: 1}, 440), 4360)
	.add(
		new Tween(card05Front).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.192, 0],
				[0.577, 0.205, -0.192, -0.202, 0.076, 0.08],
				[0.805, 0.548, -0.076, -0.149, 0.065, 0.129],
				[1, 1, -0.065, -0.168, 0, 0],
			]),
		),
		4800,
	)
	.add(
		new Tween(card05Front).to({y: 155.056}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.245, 0],
				[0.735, 0.162, -0.123, -0.162, 0.088, 0.119],
				[1, 1, -0.088, -0.511, 0, 0],
			]),
		),
		4800,
	)
	.add(
		new Tween(card05Front).to({scale: 1.025}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.133, -0.121, -0.133, 0.064, 0.07],
				[0.902, 0.553, -0.064, -0.231, 0.022, 0.078],
				[0.967, 0.831, -0.022, -0.107, 0.011, 0.054],
				[1, 1, -0.011, 0.014, 0, 0],
			]),
		),
		4800,
	)
	.add(new Tween(card05Front).to({opacity: 1}, 380), 4800)
	.add(
		new Tween(card05Front).to({x: 116.474}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.097, 0.401],
				[0.29, 0.744, -0.097, -0.128, 0.193, 0.256],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(new Tween(card05Front).to({y: 163.056, scale: 0.88}, 380).easing(Easing.Cubic.Out), 5180)
	.add(new Tween(card05Front).to({opacity: 1}, 380), 5180)
	.add(new Tween(card05Front).to({x: 116.474, y: 163.056, scale: 0.88, opacity: 1}, 440), 5560)
	// Card 01 (back)
	.add(
		new Tween(card01Back).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.192, 0],
				[0.577, 0.205, -0.192, -0.202, 0.076, 0.08],
				[0.805, 0.548, -0.076, -0.149, 0.065, 0.129],
				[1, 1, -0.065, -0.168, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(card01Back).to({y: 155.056}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.245, 0],
				[0.735, 0.162, -0.123, -0.162, 0.088, 0.119],
				[1, 1, -0.088, -0.511, 0, 0],
			]),
		),
		0,
	)
	.add(
		new Tween(card01Back).to({scale: 1.025}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.133, -0.121, -0.133, 0.064, 0.07],
				[0.902, 0.553, -0.064, -0.231, 0.022, 0.078],
				[0.967, 0.831, -0.022, -0.107, 0.011, 0.054],
				[1, 1, -0.011, 0.014, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(card01Back).to({opacity: 0}, 380), 0)
	.add(
		new Tween(card01Back).to({x: 116.474}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.097, 0.401],
				[0.29, 0.744, -0.097, -0.128, 0.193, 0.256],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		380,
	)
	.add(new Tween(card01Back).to({y: 163.056, scale: 0.88}, 380).easing(Easing.Cubic.Out), 380)
	.add(new Tween(card01Back).to({opacity: 0}, 380), 380)
	.add(new Tween(card01Back).to({x: 116.474, y: 163.056, scale: 0.88, opacity: 0}, 440), 760)
	.add(
		new Tween(card01Back).to({x: 106}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.002],
				[0.54, 0.287, -0.18, -0.265, 0.153, 0.226],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		1200,
	)
	.add(new Tween(card01Back).to({y: 167.97, scale: 0.791}, 301).easing(Easing.Cubic.In), 1200)
	.add(new Tween(card01Back).to({opacity: 0}, 301), 1200)
	.add(new Tween(card01Back).to({x: 106, y: 168.02, scale: 0.79, opacity: 0.575}, 1), 1501)
	.add(new Tween(card01Back).to({x: 116.474}, 78).easing(cubicBezier(0.333, 0.009, 0.667, 0.188)), 1502)
	.add(new Tween(card01Back).to({y: 172.944, scale: 0.7, opacity: 0.505}, 78), 1502)
	.add(
		new Tween(card01Back).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.073, 0.119],
				[0.22, 0.417, -0.073, -0.139, 0.075, 0.142],
				[0.445, 0.771, -0.075, -0.09, 0.185, 0.218],
				[1, 1, -0.185, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(new Tween(card01Back).to({y: 180.944, scale: 0.555, opacity: 0.393}, 380).easing(Easing.Cubic.Out), 1580)
	.add(new Tween(card01Back).to({x: 194.214, y: 180.944, scale: 0.555, opacity: 0.393}, 440), 1960)
	.add(
		new Tween(card01Back).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0],
				[0.695, 0.31, -0.222, -0.31, 0.102, 0.145],
				[1, 1, -0.102, -0.323, 0, 0],
			]),
		),
		2400,
	)
	.add(new Tween(card01Back).to({y: 184, scale: 0.5}, 380).easing(Easing.Sinusoidal.In), 2400)
	.add(new Tween(card01Back).to({opacity: 0.35}, 380), 2400)
	.add(
		new Tween(card01Back).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.102, 0.323],
				[0.305, 0.69, -0.102, -0.145, 0.222, 0.31],
				[1, 1, -0.232, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(new Tween(card01Back).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Sinusoidal.Out), 2780)
	.add(new Tween(card01Back).to({opacity: 0.393}, 380), 2780)
	.add(new Tween(card01Back).to({x: 445.786, y: 180.944, scale: 0.555, opacity: 0.393}, 440), 3160)
	.add(
		new Tween(card01Back).to({x: 523.526}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.185, 0],
				[0.555, 0.229, -0.185, -0.218, 0.075, 0.09],
				[0.78, 0.583, -0.075, -0.142, 0.073, 0.139],
				[1, 1, -0.073, -0.119, 0, 0],
			]),
		),
		3600,
	)
	.add(new Tween(card01Back).to({y: 172.944, scale: 0.7, opacity: 0.505}, 380).easing(Easing.Cubic.In), 3600)
	.add(new Tween(card01Back).to({x: 534}, 78).easing(cubicBezier(0.333, 0.812, 0.667, 0.991)), 3980)
	.add(new Tween(card01Back).to({y: 168.02, scale: 0.79, opacity: 0.575}, 78), 3980)
	.add(new Tween(card01Back).to({x: 534, y: 167.97, scale: 0.791, opacity: 0}, 1), 4058)
	.add(
		new Tween(card01Back).to({x: 523.526}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.713, -0.153, -0.226, 0.18, 0.265],
				[1, 1, -0.18, -0.002, 0, 0],
			]),
		),
		4059,
	)
	.add(new Tween(card01Back).to({y: 163.056, scale: 0.88}, 301).easing(Easing.Cubic.Out), 4059)
	.add(new Tween(card01Back).to({opacity: 0}, 301), 4059)
	.add(new Tween(card01Back).to({x: 523.526, y: 163.056, scale: 0.88, opacity: 0}, 440), 4360)
	.add(
		new Tween(card01Back).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.256, -0.193, -0.256, 0.097, 0.128],
				[1, 1, -0.097, -0.401, 0, 0],
			]),
		),
		4800,
	)
	.add(new Tween(card01Back).to({y: 155.056, scale: 1.025}, 380).easing(Easing.Cubic.In), 4800)
	.add(new Tween(card01Back).to({opacity: 0}, 380), 4800)
	.add(
		new Tween(card01Back).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.065, 0.168],
				[0.195, 0.452, -0.065, -0.129, 0.076, 0.149],
				[0.423, 0.795, -0.076, -0.08, 0.192, 0.202],
				[1, 1, -0.192, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(
		new Tween(card01Back).to({y: 152}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.088, 0.511],
				[0.265, 0.838, -0.088, -0.119, 0.123, 0.162],
				[1, 1, -0.245, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(
		new Tween(card01Back).to({scale: 1.08}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.011, -0.014],
				[0.032, 0.169, -0.011, -0.054, 0.022, 0.107],
				[0.098, 0.447, -0.022, -0.078, 0.064, 0.231],
				[0.29, 0.867, -0.064, -0.07, 0.121, 0.133],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(new Tween(card01Back).to({opacity: 0}, 380), 5180)
	.add(new Tween(card01Back).to({x: 320, y: 152, scale: 1.08, opacity: 0}, 440), 5560)
	// Card 02 (back)
	.add(
		new Tween(card02Back).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.256, -0.193, -0.256, 0.097, 0.128],
				[1, 1, -0.097, -0.401, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(card02Back).to({y: 155.056, scale: 1.025}, 380).easing(Easing.Cubic.In), 0)
	.add(new Tween(card02Back).to({opacity: 0}, 380), 0)
	.add(
		new Tween(card02Back).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.065, 0.168],
				[0.195, 0.452, -0.065, -0.129, 0.076, 0.149],
				[0.423, 0.795, -0.076, -0.08, 0.192, 0.202],
				[1, 1, -0.192, 0, 0, 0],
			]),
		),
		380,
	)
	.add(
		new Tween(card02Back).to({y: 152}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.088, 0.511],
				[0.265, 0.838, -0.088, -0.119, 0.123, 0.162],
				[1, 1, -0.245, 0, 0, 0],
			]),
		),
		380,
	)
	.add(
		new Tween(card02Back).to({scale: 1.08}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.011, -0.014],
				[0.032, 0.169, -0.011, -0.054, 0.022, 0.107],
				[0.098, 0.447, -0.022, -0.078, 0.064, 0.231],
				[0.29, 0.867, -0.064, -0.07, 0.121, 0.133],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		380,
	)
	.add(new Tween(card02Back).to({opacity: 0}, 380), 380)
	.add(new Tween(card02Back).to({x: 320, y: 152, scale: 1.08, opacity: 0}, 440), 760)
	.add(
		new Tween(card02Back).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.192, 0],
				[0.577, 0.205, -0.192, -0.202, 0.076, 0.08],
				[0.805, 0.548, -0.076, -0.149, 0.065, 0.129],
				[1, 1, -0.065, -0.168, 0, 0],
			]),
		),
		1200,
	)
	.add(
		new Tween(card02Back).to({y: 155.056}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.245, 0],
				[0.735, 0.162, -0.123, -0.162, 0.088, 0.119],
				[1, 1, -0.088, -0.511, 0, 0],
			]),
		),
		1200,
	)
	.add(
		new Tween(card02Back).to({scale: 1.025}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.133, -0.121, -0.133, 0.064, 0.07],
				[0.902, 0.553, -0.064, -0.231, 0.022, 0.078],
				[0.967, 0.831, -0.022, -0.107, 0.011, 0.054],
				[1, 1, -0.011, 0.014, 0, 0],
			]),
		),
		1200,
	)
	.add(new Tween(card02Back).to({opacity: 0}, 380), 1200)
	.add(
		new Tween(card02Back).to({x: 116.474}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.097, 0.401],
				[0.29, 0.744, -0.097, -0.128, 0.193, 0.256],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(new Tween(card02Back).to({y: 163.056, scale: 0.88}, 380).easing(Easing.Cubic.Out), 1580)
	.add(new Tween(card02Back).to({opacity: 0}, 380), 1580)
	.add(new Tween(card02Back).to({x: 116.474, y: 163.056, scale: 0.88, opacity: 0}, 440), 1960)
	.add(
		new Tween(card02Back).to({x: 106}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.002],
				[0.54, 0.287, -0.18, -0.265, 0.153, 0.226],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		2400,
	)
	.add(new Tween(card02Back).to({y: 167.97, scale: 0.791}, 301).easing(Easing.Cubic.In), 2400)
	.add(new Tween(card02Back).to({opacity: 0}, 301), 2400)
	.add(new Tween(card02Back).to({x: 106, y: 168.02, scale: 0.79, opacity: 0.575}, 1), 2701)
	.add(new Tween(card02Back).to({x: 116.474}, 78).easing(cubicBezier(0.333, 0.009, 0.667, 0.188)), 2702)
	.add(new Tween(card02Back).to({y: 172.944, scale: 0.7, opacity: 0.505}, 78), 2702)
	.add(
		new Tween(card02Back).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.073, 0.119],
				[0.22, 0.417, -0.073, -0.139, 0.075, 0.142],
				[0.445, 0.771, -0.075, -0.09, 0.185, 0.218],
				[1, 1, -0.185, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(new Tween(card02Back).to({y: 180.944, scale: 0.555, opacity: 0.393}, 380).easing(Easing.Cubic.Out), 2780)
	.add(new Tween(card02Back).to({x: 194.214, y: 180.944, scale: 0.555, opacity: 0.393}, 440), 3160)
	.add(
		new Tween(card02Back).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0],
				[0.695, 0.31, -0.222, -0.31, 0.102, 0.145],
				[1, 1, -0.102, -0.323, 0, 0],
			]),
		),
		3600,
	)
	.add(new Tween(card02Back).to({y: 184, scale: 0.5}, 380).easing(Easing.Sinusoidal.In), 3600)
	.add(new Tween(card02Back).to({opacity: 0.35}, 380), 3600)
	.add(
		new Tween(card02Back).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.102, 0.323],
				[0.305, 0.69, -0.102, -0.145, 0.222, 0.31],
				[1, 1, -0.232, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(new Tween(card02Back).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Sinusoidal.Out), 3980)
	.add(new Tween(card02Back).to({opacity: 0.393}, 380), 3980)
	.add(new Tween(card02Back).to({x: 445.786, y: 180.944, scale: 0.555, opacity: 0.393}, 440), 4360)
	.add(
		new Tween(card02Back).to({x: 523.526}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.185, 0],
				[0.555, 0.229, -0.185, -0.218, 0.075, 0.09],
				[0.78, 0.583, -0.075, -0.142, 0.073, 0.139],
				[1, 1, -0.073, -0.119, 0, 0],
			]),
		),
		4800,
	)
	.add(new Tween(card02Back).to({y: 172.944, scale: 0.7, opacity: 0.505}, 380).easing(Easing.Cubic.In), 4800)
	.add(new Tween(card02Back).to({x: 534}, 78).easing(cubicBezier(0.333, 0.812, 0.667, 0.991)), 5180)
	.add(new Tween(card02Back).to({y: 168.02, scale: 0.79, opacity: 0.575}, 78), 5180)
	.add(new Tween(card02Back).to({x: 534, y: 167.97, scale: 0.791, opacity: 0}, 1), 5258)
	.add(
		new Tween(card02Back).to({x: 523.526}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.713, -0.153, -0.226, 0.18, 0.265],
				[1, 1, -0.18, -0.002, 0, 0],
			]),
		),
		5259,
	)
	.add(new Tween(card02Back).to({y: 163.056, scale: 0.88}, 301).easing(Easing.Cubic.Out), 5259)
	.add(new Tween(card02Back).to({opacity: 0}, 301), 5259)
	.add(new Tween(card02Back).to({x: 523.526, y: 163.056, scale: 0.88, opacity: 0}, 440), 5560)
	// Card 03 (back)
	.add(
		new Tween(card03Back).to({x: 523.526}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.185, 0],
				[0.555, 0.229, -0.185, -0.218, 0.075, 0.09],
				[0.78, 0.583, -0.075, -0.142, 0.073, 0.139],
				[1, 1, -0.073, -0.119, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(card03Back).to({y: 172.944, scale: 0.7, opacity: 0.505}, 380).easing(Easing.Cubic.In), 0)
	.add(new Tween(card03Back).to({x: 534}, 78).easing(cubicBezier(0.333, 0.812, 0.667, 0.991)), 380)
	.add(new Tween(card03Back).to({y: 168.02, scale: 0.79, opacity: 0.575}, 78), 380)
	.add(new Tween(card03Back).to({x: 534, y: 167.97, scale: 0.791, opacity: 0}, 1), 458)
	.add(
		new Tween(card03Back).to({x: 523.526}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.713, -0.153, -0.226, 0.18, 0.265],
				[1, 1, -0.18, -0.002, 0, 0],
			]),
		),
		459,
	)
	.add(new Tween(card03Back).to({y: 163.056, scale: 0.88}, 301).easing(Easing.Cubic.Out), 459)
	.add(new Tween(card03Back).to({opacity: 0}, 301), 459)
	.add(new Tween(card03Back).to({x: 523.526, y: 163.056, scale: 0.88, opacity: 0}, 440), 760)
	.add(
		new Tween(card03Back).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.256, -0.193, -0.256, 0.097, 0.128],
				[1, 1, -0.097, -0.401, 0, 0],
			]),
		),
		1200,
	)
	.add(new Tween(card03Back).to({y: 155.056, scale: 1.025}, 380).easing(Easing.Cubic.In), 1200)
	.add(new Tween(card03Back).to({opacity: 0}, 380), 1200)
	.add(
		new Tween(card03Back).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.065, 0.168],
				[0.195, 0.452, -0.065, -0.129, 0.076, 0.149],
				[0.423, 0.795, -0.076, -0.08, 0.192, 0.202],
				[1, 1, -0.192, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(
		new Tween(card03Back).to({y: 152}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.088, 0.511],
				[0.265, 0.838, -0.088, -0.119, 0.123, 0.162],
				[1, 1, -0.245, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(
		new Tween(card03Back).to({scale: 1.08}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.011, -0.014],
				[0.032, 0.169, -0.011, -0.054, 0.022, 0.107],
				[0.098, 0.447, -0.022, -0.078, 0.064, 0.231],
				[0.29, 0.867, -0.064, -0.07, 0.121, 0.133],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(new Tween(card03Back).to({opacity: 0}, 380), 1580)
	.add(new Tween(card03Back).to({x: 320, y: 152, scale: 1.08, opacity: 0}, 440), 1960)
	.add(
		new Tween(card03Back).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.192, 0],
				[0.577, 0.205, -0.192, -0.202, 0.076, 0.08],
				[0.805, 0.548, -0.076, -0.149, 0.065, 0.129],
				[1, 1, -0.065, -0.168, 0, 0],
			]),
		),
		2400,
	)
	.add(
		new Tween(card03Back).to({y: 155.056}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.245, 0],
				[0.735, 0.162, -0.123, -0.162, 0.088, 0.119],
				[1, 1, -0.088, -0.511, 0, 0],
			]),
		),
		2400,
	)
	.add(
		new Tween(card03Back).to({scale: 1.025}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.133, -0.121, -0.133, 0.064, 0.07],
				[0.902, 0.553, -0.064, -0.231, 0.022, 0.078],
				[0.967, 0.831, -0.022, -0.107, 0.011, 0.054],
				[1, 1, -0.011, 0.014, 0, 0],
			]),
		),
		2400,
	)
	.add(new Tween(card03Back).to({opacity: 0}, 380), 2400)
	.add(
		new Tween(card03Back).to({x: 116.474}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.097, 0.401],
				[0.29, 0.744, -0.097, -0.128, 0.193, 0.256],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(new Tween(card03Back).to({y: 163.056, scale: 0.88}, 380).easing(Easing.Cubic.Out), 2780)
	.add(new Tween(card03Back).to({opacity: 0}, 380), 2780)
	.add(new Tween(card03Back).to({x: 116.474, y: 163.056, scale: 0.88, opacity: 0}, 440), 3160)
	.add(
		new Tween(card03Back).to({x: 106}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.002],
				[0.54, 0.287, -0.18, -0.265, 0.153, 0.226],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		3600,
	)
	.add(new Tween(card03Back).to({y: 167.97, scale: 0.791}, 301).easing(Easing.Cubic.In), 3600)
	.add(new Tween(card03Back).to({opacity: 0}, 301), 3600)
	.add(new Tween(card03Back).to({x: 106, y: 168.02, scale: 0.79, opacity: 0.575}, 1), 3901)
	.add(new Tween(card03Back).to({x: 116.474}, 78).easing(cubicBezier(0.333, 0.009, 0.667, 0.188)), 3902)
	.add(new Tween(card03Back).to({y: 172.944, scale: 0.7, opacity: 0.505}, 78), 3902)
	.add(
		new Tween(card03Back).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.073, 0.119],
				[0.22, 0.417, -0.073, -0.139, 0.075, 0.142],
				[0.445, 0.771, -0.075, -0.09, 0.185, 0.218],
				[1, 1, -0.185, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(new Tween(card03Back).to({y: 180.944, scale: 0.555, opacity: 0.393}, 380).easing(Easing.Cubic.Out), 3980)
	.add(new Tween(card03Back).to({x: 194.214, y: 180.944, scale: 0.555, opacity: 0.393}, 440), 4360)
	.add(
		new Tween(card03Back).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0],
				[0.695, 0.31, -0.222, -0.31, 0.102, 0.145],
				[1, 1, -0.102, -0.323, 0, 0],
			]),
		),
		4800,
	)
	.add(new Tween(card03Back).to({y: 184, scale: 0.5}, 380).easing(Easing.Sinusoidal.In), 4800)
	.add(new Tween(card03Back).to({opacity: 0.35}, 380), 4800)
	.add(
		new Tween(card03Back).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.102, 0.323],
				[0.305, 0.69, -0.102, -0.145, 0.222, 0.31],
				[1, 1, -0.232, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(new Tween(card03Back).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Sinusoidal.Out), 5180)
	.add(new Tween(card03Back).to({opacity: 0.393}, 380), 5180)
	.add(new Tween(card03Back).to({x: 445.786, y: 180.944, scale: 0.555, opacity: 0.393}, 440), 5560)
	// Card 04 (back)
	.add(
		new Tween(card04Back).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0],
				[0.695, 0.31, -0.222, -0.31, 0.102, 0.145],
				[1, 1, -0.102, -0.323, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(card04Back).to({y: 184, scale: 0.5}, 380).easing(Easing.Sinusoidal.In), 0)
	.add(new Tween(card04Back).to({opacity: 0.35}, 380), 0)
	.add(
		new Tween(card04Back).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.102, 0.323],
				[0.305, 0.69, -0.102, -0.145, 0.222, 0.31],
				[1, 1, -0.232, 0, 0, 0],
			]),
		),
		380,
	)
	.add(new Tween(card04Back).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Sinusoidal.Out), 380)
	.add(new Tween(card04Back).to({opacity: 0.393}, 380), 380)
	.add(new Tween(card04Back).to({x: 445.786, y: 180.944, scale: 0.555, opacity: 0.393}, 440), 760)
	.add(
		new Tween(card04Back).to({x: 523.526}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.185, 0],
				[0.555, 0.229, -0.185, -0.218, 0.075, 0.09],
				[0.78, 0.583, -0.075, -0.142, 0.073, 0.139],
				[1, 1, -0.073, -0.119, 0, 0],
			]),
		),
		1200,
	)
	.add(new Tween(card04Back).to({y: 172.944, scale: 0.7, opacity: 0.505}, 380).easing(Easing.Cubic.In), 1200)
	.add(new Tween(card04Back).to({x: 534}, 78).easing(cubicBezier(0.333, 0.812, 0.667, 0.991)), 1580)
	.add(new Tween(card04Back).to({y: 168.02, scale: 0.79, opacity: 0.575}, 78), 1580)
	.add(new Tween(card04Back).to({x: 534, y: 167.97, scale: 0.791, opacity: 0}, 1), 1658)
	.add(
		new Tween(card04Back).to({x: 523.526}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.713, -0.153, -0.226, 0.18, 0.265],
				[1, 1, -0.18, -0.002, 0, 0],
			]),
		),
		1659,
	)
	.add(new Tween(card04Back).to({y: 163.056, scale: 0.88}, 301).easing(Easing.Cubic.Out), 1659)
	.add(new Tween(card04Back).to({opacity: 0}, 301), 1659)
	.add(new Tween(card04Back).to({x: 523.526, y: 163.056, scale: 0.88, opacity: 0}, 440), 1960)
	.add(
		new Tween(card04Back).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.256, -0.193, -0.256, 0.097, 0.128],
				[1, 1, -0.097, -0.401, 0, 0],
			]),
		),
		2400,
	)
	.add(new Tween(card04Back).to({y: 155.056, scale: 1.025}, 380).easing(Easing.Cubic.In), 2400)
	.add(new Tween(card04Back).to({opacity: 0}, 380), 2400)
	.add(
		new Tween(card04Back).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.065, 0.168],
				[0.195, 0.452, -0.065, -0.129, 0.076, 0.149],
				[0.423, 0.795, -0.076, -0.08, 0.192, 0.202],
				[1, 1, -0.192, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(
		new Tween(card04Back).to({y: 152}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.088, 0.511],
				[0.265, 0.838, -0.088, -0.119, 0.123, 0.162],
				[1, 1, -0.245, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(
		new Tween(card04Back).to({scale: 1.08}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.011, -0.014],
				[0.032, 0.169, -0.011, -0.054, 0.022, 0.107],
				[0.098, 0.447, -0.022, -0.078, 0.064, 0.231],
				[0.29, 0.867, -0.064, -0.07, 0.121, 0.133],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		2780,
	)
	.add(new Tween(card04Back).to({opacity: 0}, 380), 2780)
	.add(new Tween(card04Back).to({x: 320, y: 152, scale: 1.08, opacity: 0}, 440), 3160)
	.add(
		new Tween(card04Back).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.192, 0],
				[0.577, 0.205, -0.192, -0.202, 0.076, 0.08],
				[0.805, 0.548, -0.076, -0.149, 0.065, 0.129],
				[1, 1, -0.065, -0.168, 0, 0],
			]),
		),
		3600,
	)
	.add(
		new Tween(card04Back).to({y: 155.056}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.245, 0],
				[0.735, 0.162, -0.123, -0.162, 0.088, 0.119],
				[1, 1, -0.088, -0.511, 0, 0],
			]),
		),
		3600,
	)
	.add(
		new Tween(card04Back).to({scale: 1.025}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.133, -0.121, -0.133, 0.064, 0.07],
				[0.902, 0.553, -0.064, -0.231, 0.022, 0.078],
				[0.967, 0.831, -0.022, -0.107, 0.011, 0.054],
				[1, 1, -0.011, 0.014, 0, 0],
			]),
		),
		3600,
	)
	.add(new Tween(card04Back).to({opacity: 0}, 380), 3600)
	.add(
		new Tween(card04Back).to({x: 116.474}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.097, 0.401],
				[0.29, 0.744, -0.097, -0.128, 0.193, 0.256],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(new Tween(card04Back).to({y: 163.056, scale: 0.88}, 380).easing(Easing.Cubic.Out), 3980)
	.add(new Tween(card04Back).to({opacity: 0}, 380), 3980)
	.add(new Tween(card04Back).to({x: 116.474, y: 163.056, scale: 0.88, opacity: 0}, 440), 4360)
	.add(
		new Tween(card04Back).to({x: 106}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.002],
				[0.54, 0.287, -0.18, -0.265, 0.153, 0.226],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		4800,
	)
	.add(new Tween(card04Back).to({y: 167.97, scale: 0.791}, 301).easing(Easing.Cubic.In), 4800)
	.add(new Tween(card04Back).to({opacity: 0}, 301), 4800)
	.add(new Tween(card04Back).to({x: 106, y: 168.02, scale: 0.79, opacity: 0.575}, 1), 5101)
	.add(new Tween(card04Back).to({x: 116.474}, 78).easing(cubicBezier(0.333, 0.009, 0.667, 0.188)), 5102)
	.add(new Tween(card04Back).to({y: 172.944, scale: 0.7, opacity: 0.505}, 78), 5102)
	.add(
		new Tween(card04Back).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.073, 0.119],
				[0.22, 0.417, -0.073, -0.139, 0.075, 0.142],
				[0.445, 0.771, -0.075, -0.09, 0.185, 0.218],
				[1, 1, -0.185, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(new Tween(card04Back).to({y: 180.944, scale: 0.555, opacity: 0.393}, 380).easing(Easing.Cubic.Out), 5180)
	.add(new Tween(card04Back).to({x: 194.214, y: 180.944, scale: 0.555, opacity: 0.393}, 440), 5560)
	// Card 05 (back)
	.add(
		new Tween(card05Back).to({x: 106}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.18, 0.002],
				[0.54, 0.287, -0.18, -0.265, 0.153, 0.226],
				[1, 1, -0.153, -0.022, 0, 0],
			]),
		),
		0,
	)
	.add(new Tween(card05Back).to({y: 167.97, scale: 0.791}, 301).easing(Easing.Cubic.In), 0)
	.add(new Tween(card05Back).to({opacity: 0}, 301), 0)
	.add(new Tween(card05Back).to({x: 106, y: 168.02, scale: 0.79, opacity: 0.575}, 1), 301)
	.add(new Tween(card05Back).to({x: 116.474}, 78).easing(cubicBezier(0.333, 0.009, 0.667, 0.188)), 302)
	.add(new Tween(card05Back).to({y: 172.944, scale: 0.7, opacity: 0.505}, 78), 302)
	.add(
		new Tween(card05Back).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.073, 0.119],
				[0.22, 0.417, -0.073, -0.139, 0.075, 0.142],
				[0.445, 0.771, -0.075, -0.09, 0.185, 0.218],
				[1, 1, -0.185, 0, 0, 0],
			]),
		),
		380,
	)
	.add(new Tween(card05Back).to({y: 180.944, scale: 0.555, opacity: 0.393}, 380).easing(Easing.Cubic.Out), 380)
	.add(new Tween(card05Back).to({x: 194.214, y: 180.944, scale: 0.555, opacity: 0.393}, 440), 760)
	.add(
		new Tween(card05Back).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.232, 0],
				[0.695, 0.31, -0.222, -0.31, 0.102, 0.145],
				[1, 1, -0.102, -0.323, 0, 0],
			]),
		),
		1200,
	)
	.add(new Tween(card05Back).to({y: 184, scale: 0.5}, 380).easing(Easing.Sinusoidal.In), 1200)
	.add(new Tween(card05Back).to({opacity: 0.35}, 380), 1200)
	.add(
		new Tween(card05Back).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.102, 0.323],
				[0.305, 0.69, -0.102, -0.145, 0.222, 0.31],
				[1, 1, -0.232, 0, 0, 0],
			]),
		),
		1580,
	)
	.add(new Tween(card05Back).to({y: 180.944, scale: 0.555}, 380).easing(Easing.Sinusoidal.Out), 1580)
	.add(new Tween(card05Back).to({opacity: 0.393}, 380), 1580)
	.add(new Tween(card05Back).to({x: 445.786, y: 180.944, scale: 0.555, opacity: 0.393}, 440), 1960)
	.add(
		new Tween(card05Back).to({x: 523.526}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.185, 0],
				[0.555, 0.229, -0.185, -0.218, 0.075, 0.09],
				[0.78, 0.583, -0.075, -0.142, 0.073, 0.139],
				[1, 1, -0.073, -0.119, 0, 0],
			]),
		),
		2400,
	)
	.add(new Tween(card05Back).to({y: 172.944, scale: 0.7, opacity: 0.505}, 380).easing(Easing.Cubic.In), 2400)
	.add(new Tween(card05Back).to({x: 534}, 78).easing(cubicBezier(0.333, 0.812, 0.667, 0.991)), 2780)
	.add(new Tween(card05Back).to({y: 168.02, scale: 0.79, opacity: 0.575}, 78), 2780)
	.add(new Tween(card05Back).to({x: 534, y: 167.97, scale: 0.791, opacity: 0}, 1), 2858)
	.add(
		new Tween(card05Back).to({x: 523.526}, 301).easing(
			curveEasing([
				[0, 0, 0, 0, 0.153, 0.022],
				[0.46, 0.713, -0.153, -0.226, 0.18, 0.265],
				[1, 1, -0.18, -0.002, 0, 0],
			]),
		),
		2859,
	)
	.add(new Tween(card05Back).to({y: 163.056, scale: 0.88}, 301).easing(Easing.Cubic.Out), 2859)
	.add(new Tween(card05Back).to({opacity: 0}, 301), 2859)
	.add(new Tween(card05Back).to({x: 523.526, y: 163.056, scale: 0.88, opacity: 0}, 440), 3160)
	.add(
		new Tween(card05Back).to({x: 445.786}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.256, -0.193, -0.256, 0.097, 0.128],
				[1, 1, -0.097, -0.401, 0, 0],
			]),
		),
		3600,
	)
	.add(new Tween(card05Back).to({y: 155.056, scale: 1.025}, 380).easing(Easing.Cubic.In), 3600)
	.add(new Tween(card05Back).to({opacity: 0}, 380), 3600)
	.add(
		new Tween(card05Back).to({x: 320}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.065, 0.168],
				[0.195, 0.452, -0.065, -0.129, 0.076, 0.149],
				[0.423, 0.795, -0.076, -0.08, 0.192, 0.202],
				[1, 1, -0.192, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(
		new Tween(card05Back).to({y: 152}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.088, 0.511],
				[0.265, 0.838, -0.088, -0.119, 0.123, 0.162],
				[1, 1, -0.245, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(
		new Tween(card05Back).to({scale: 1.08}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.011, -0.014],
				[0.032, 0.169, -0.011, -0.054, 0.022, 0.107],
				[0.098, 0.447, -0.022, -0.078, 0.064, 0.231],
				[0.29, 0.867, -0.064, -0.07, 0.121, 0.133],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		3980,
	)
	.add(new Tween(card05Back).to({opacity: 0}, 380), 3980)
	.add(new Tween(card05Back).to({x: 320, y: 152, scale: 1.08, opacity: 0}, 440), 4360)
	.add(
		new Tween(card05Back).to({x: 194.214}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.192, 0],
				[0.577, 0.205, -0.192, -0.202, 0.076, 0.08],
				[0.805, 0.548, -0.076, -0.149, 0.065, 0.129],
				[1, 1, -0.065, -0.168, 0, 0],
			]),
		),
		4800,
	)
	.add(
		new Tween(card05Back).to({y: 155.056}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.245, 0],
				[0.735, 0.162, -0.123, -0.162, 0.088, 0.119],
				[1, 1, -0.088, -0.511, 0, 0],
			]),
		),
		4800,
	)
	.add(
		new Tween(card05Back).to({scale: 1.025}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.237, 0],
				[0.71, 0.133, -0.121, -0.133, 0.064, 0.07],
				[0.902, 0.553, -0.064, -0.231, 0.022, 0.078],
				[0.967, 0.831, -0.022, -0.107, 0.011, 0.054],
				[1, 1, -0.011, 0.014, 0, 0],
			]),
		),
		4800,
	)
	.add(new Tween(card05Back).to({opacity: 0}, 380), 4800)
	.add(
		new Tween(card05Back).to({x: 116.474}, 380).easing(
			curveEasing([
				[0, 0, 0, 0, 0.097, 0.401],
				[0.29, 0.744, -0.097, -0.128, 0.193, 0.256],
				[1, 1, -0.237, 0, 0, 0],
			]),
		),
		5180,
	)
	.add(new Tween(card05Back).to({y: 163.056, scale: 0.88}, 380).easing(Easing.Cubic.Out), 5180)
	.add(new Tween(card05Back).to({opacity: 0}, 380), 5180)
	.add(new Tween(card05Back).to({x: 116.474, y: 163.056, scale: 0.88, opacity: 0}, 440), 5560)
