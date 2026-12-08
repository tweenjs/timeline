// Launch film: a prompt, streaming code and the page it makes.
// A template for the tween.js timeline editor: it comes in a templates pack (File › Import templates).

import {Easing, Timeline, Tween} from '@tweenjs/tween.js'

const builtWith = {
	name: 'Built with',
	shape: 'text',
	color: '#f4f3ef',
	width: 80,
	height: 18,
	text: 'Built with tween.js',
	x: 320,
	y: 248,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const outroCore = {
	name: 'Outro core',
	shape: 'circle',
	color: '#f4f3ef',
	width: 18,
	height: 18,
	x: 320,
	y: 150,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const outroRay12 = {
	name: 'Outro ray 12',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 330,
	opacity: 0,
}
const outroRay11 = {
	name: 'Outro ray 11',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 300,
	opacity: 0,
}
const outroRay10 = {
	name: 'Outro ray 10',
	shape: 'rect',
	color: '#ffc531',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 270,
	opacity: 0,
}
const outroRay9 = {
	name: 'Outro ray 9',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 240,
	opacity: 0,
}
const outroRay8 = {
	name: 'Outro ray 8',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 210,
	opacity: 0,
}
const outroRay7 = {
	name: 'Outro ray 7',
	shape: 'rect',
	color: '#ffc531',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 180,
	opacity: 0,
}
const outroRay6 = {
	name: 'Outro ray 6',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 150,
	opacity: 0,
}
const outroRay5 = {
	name: 'Outro ray 5',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 120,
	opacity: 0,
}
const outroRay4 = {
	name: 'Outro ray 4',
	shape: 'rect',
	color: '#ffc531',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 90,
	opacity: 0,
}
const outroRay3 = {
	name: 'Outro ray 3',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 60,
	opacity: 0,
}
const outroRay2 = {
	name: 'Outro ray 2',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 30,
	opacity: 0,
}
const outroRay1 = {
	name: 'Outro ray 1',
	shape: 'rect',
	color: '#ffc531',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const buttonClick = {
	name: 'Button click',
	shape: 'circle',
	color: '#f4f3ef',
	width: 40,
	height: 40,
	x: 276,
	y: 289,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const pointer = {
	name: 'Pointer',
	shape: 'circle',
	color: '#ffffff',
	width: 15,
	height: 15,
	x: 560,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const pointerEdge = {
	name: 'Pointer edge',
	shape: 'circle',
	color: '#0b0c10',
	width: 20,
	height: 20,
	x: 560,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const chipThreeJsText = {
	name: 'Chip three.js text',
	shape: 'text',
	color: '#f4f3ef',
	width: 80,
	height: 9,
	text: 'three.js',
	x: 544,
	y: 215,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const chipThreeJs = {
	name: 'Chip three.js',
	shape: 'rect',
	color: '#ffffff',
	width: 62,
	height: 22,
	radius: 11,
	x: 544,
	y: 215,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const chipSolid2Text = {
	name: 'Chip Solid 2 text',
	shape: 'text',
	color: '#f4f3ef',
	width: 80,
	height: 9,
	text: 'Solid 2',
	x: 544,
	y: 185,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const chipSolid2 = {
	name: 'Chip Solid 2',
	shape: 'rect',
	color: '#ffffff',
	width: 62,
	height: 22,
	radius: 11,
	x: 544,
	y: 185,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const chip60FpsText = {
	name: 'Chip 60 fps text',
	shape: 'text',
	color: '#f4f3ef',
	width: 80,
	height: 9,
	text: '60 fps',
	x: 544,
	y: 155,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const chip60Fps = {
	name: 'Chip 60 fps',
	shape: 'rect',
	color: '#ffffff',
	width: 62,
	height: 22,
	radius: 11,
	x: 544,
	y: 155,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const secondButtonText = {
	name: 'Second button text',
	shape: 'text',
	color: '#f4f3ef',
	width: 80,
	height: 12,
	text: 'Watch reel',
	x: 396,
	y: 283,
	scale: 0.5,
	rotation: 0,
	opacity: 0,
}
const secondButton = {
	name: 'Second button',
	shape: 'rect',
	color: '#ffffff',
	width: 132,
	height: 38,
	radius: 19,
	x: 396,
	y: 283,
	scale: 0.5,
	rotation: 0,
	opacity: 0,
}
const buttonText = {
	name: 'Button text',
	shape: 'text',
	color: '#0a0a0c',
	width: 80,
	height: 12,
	text: 'See pricing',
	x: 250,
	y: 283,
	scale: 0.5,
	rotation: 0,
	opacity: 0,
}
const button = {
	name: 'Button',
	shape: 'rect',
	color: '#ff8a1f',
	width: 132,
	height: 38,
	radius: 19,
	x: 250,
	y: 283,
	scale: 0.5,
	rotation: 0,
	opacity: 0,
}
const buttonRing = {
	name: 'Button ring',
	shape: 'rect',
	color: '#ff8a1f',
	width: 132,
	height: 38,
	radius: 19,
	x: 250,
	y: 283,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const lead = {
	name: 'Lead',
	shape: 'text',
	color: '#8c8b93',
	width: 80,
	height: 11,
	text: 'Timelines, easing curves and keyframes that ship.',
	x: 320,
	y: 251,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const headlineStroke = {
	name: 'Headline stroke',
	shape: 'rect',
	color: '#ff8a1f',
	width: 150,
	height: 5,
	radius: 2.5,
	x: 260,
	y: 216,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const headline2 = {
	name: 'Headline 2',
	shape: 'text',
	color: '#f4f3ef',
	width: 80,
	height: 32,
	text: 'Design, in code.',
	x: 320,
	y: 219,
	scale: 0.94,
	rotation: 0,
	opacity: 0,
}
const headline1 = {
	name: 'Headline 1',
	shape: 'text',
	color: '#f4f3ef',
	width: 80,
	height: 32,
	text: 'Premium Motion',
	x: 320,
	y: 183,
	scale: 0.94,
	rotation: 0,
	opacity: 0,
}
const navMark = {
	name: 'Nav mark',
	shape: 'rect',
	color: '#ff8a1f',
	width: 30,
	height: 2,
	radius: 1,
	x: 360,
	y: 109,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navAbout = {
	name: 'Nav About',
	shape: 'text',
	color: '#8c8b93',
	width: 80,
	height: 10,
	text: 'About',
	x: 534,
	y: 105,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navPricing = {
	name: 'Nav Pricing',
	shape: 'text',
	color: '#8c8b93',
	width: 80,
	height: 10,
	text: 'Pricing',
	x: 476,
	y: 105,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navMotion = {
	name: 'Nav Motion',
	shape: 'text',
	color: '#8c8b93',
	width: 80,
	height: 10,
	text: 'Motion',
	x: 418,
	y: 105,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navWork = {
	name: 'Nav Work',
	shape: 'text',
	color: '#8c8b93',
	width: 80,
	height: 10,
	text: 'Work',
	x: 360,
	y: 105,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const brandName = {
	name: 'Brand name',
	shape: 'text',
	color: '#f4f3ef',
	width: 80,
	height: 13,
	text: 'studio',
	align: 'left',
	x: 100,
	y: 105,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const brand = {
	name: 'Brand',
	shape: 'circle',
	color: '#ff8a1f',
	width: 12,
	height: 12,
	x: 88,
	y: 97,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const window3 = {
	name: 'Window 3',
	shape: 'circle',
	color: '#28c840',
	width: 8,
	height: 8,
	x: 104,
	y: 63,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const window2 = {
	name: 'Window 2',
	shape: 'circle',
	color: '#febc2e',
	width: 8,
	height: 8,
	x: 90,
	y: 63,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const window1 = {
	name: 'Window 1',
	shape: 'circle',
	color: '#ff5f57',
	width: 8,
	height: 8,
	x: 76,
	y: 63,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const glassRule = {
	name: 'Glass rule',
	shape: 'rect',
	color: '#ffffff',
	width: 532,
	height: 1,
	radius: 0,
	x: 320,
	y: 105,
	scale: 0.9,
	rotation: 0,
	opacity: 0,
}
const glass = {
	name: 'Glass',
	shape: 'rect',
	color: '#1b1b21',
	width: 532,
	height: 282,
	radius: 20,
	x: 320,
	y: 210,
	scale: 0.9,
	rotation: 0,
	opacity: 0,
}
const glassEdge = {
	name: 'Glass edge',
	shape: 'rect',
	color: '#ffffff',
	width: 536,
	height: 286,
	radius: 22,
	x: 320,
	y: 210,
	scale: 0.9,
	rotation: 0,
	opacity: 0,
}
const working3 = {
	name: 'Working 3',
	shape: 'circle',
	color: '#ff8a1f',
	width: 5,
	height: 5,
	x: 251.9,
	y: 99,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const working2 = {
	name: 'Working 2',
	shape: 'circle',
	color: '#ff8a1f',
	width: 5,
	height: 5,
	x: 242.9,
	y: 99,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const working1 = {
	name: 'Working 1',
	shape: 'circle',
	color: '#ff8a1f',
	width: 5,
	height: 5,
	x: 233.9,
	y: 99,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const working = {
	name: 'Working',
	shape: 'text',
	color: '#8c8b93',
	width: 80,
	height: 11,
	text: 'Generating',
	align: 'left',
	x: 150,
	y: 106,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code133 = {
	name: 'Code 13.3',
	shape: 'rect',
	color: '#7aa7ff',
	width: 35,
	height: 7,
	radius: 3.5,
	x: 226.5,
	y: 326,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code132 = {
	name: 'Code 13.2',
	shape: 'rect',
	color: '#ffc531',
	width: 35,
	height: 7,
	radius: 3.5,
	x: 183.5,
	y: 326,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code131 = {
	name: 'Code 13.1',
	shape: 'rect',
	color: '#e8e7ee',
	width: 22,
	height: 7,
	radius: 3.5,
	x: 147,
	y: 326,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code122 = {
	name: 'Code 12.2',
	shape: 'rect',
	color: '#7aa7ff',
	width: 35,
	height: 7,
	radius: 3.5,
	x: 240.5,
	y: 309,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code121 = {
	name: 'Code 12.1',
	shape: 'rect',
	color: '#5fc9a4',
	width: 61,
	height: 7,
	radius: 3.5,
	x: 184.5,
	y: 309,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code113 = {
	name: 'Code 11.3',
	shape: 'rect',
	color: '#6f6e78',
	width: 22,
	height: 7,
	radius: 3.5,
	x: 298,
	y: 292,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code112 = {
	name: 'Code 11.2',
	shape: 'rect',
	color: '#ffc531',
	width: 74,
	height: 7,
	radius: 3.5,
	x: 242,
	y: 292,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code111 = {
	name: 'Code 11.1',
	shape: 'rect',
	color: '#ff8a1f',
	width: 61,
	height: 7,
	radius: 3.5,
	x: 166.5,
	y: 292,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code104 = {
	name: 'Code 10.4',
	shape: 'rect',
	color: '#5fc9a4',
	width: 61,
	height: 7,
	radius: 3.5,
	x: 352.5,
	y: 275,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code103 = {
	name: 'Code 10.3',
	shape: 'rect',
	color: '#ff8a1f',
	width: 74,
	height: 7,
	radius: 3.5,
	x: 277,
	y: 275,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code102 = {
	name: 'Code 10.2',
	shape: 'rect',
	color: '#7aa7ff',
	width: 22,
	height: 7,
	radius: 3.5,
	x: 221,
	y: 275,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code101 = {
	name: 'Code 10.1',
	shape: 'rect',
	color: '#ffc531',
	width: 48,
	height: 7,
	radius: 3.5,
	x: 178,
	y: 275,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code92 = {
	name: 'Code 9.2',
	shape: 'rect',
	color: '#6f6e78',
	width: 48,
	height: 7,
	radius: 3.5,
	x: 226,
	y: 258,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code91 = {
	name: 'Code 9.1',
	shape: 'rect',
	color: '#e8e7ee',
	width: 22,
	height: 7,
	radius: 3.5,
	x: 183,
	y: 258,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code83 = {
	name: 'Code 8.3',
	shape: 'rect',
	color: '#ff8a1f',
	width: 48,
	height: 7,
	radius: 3.5,
	x: 313,
	y: 241,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code82 = {
	name: 'Code 8.2',
	shape: 'rect',
	color: '#6f6e78',
	width: 48,
	height: 7,
	radius: 3.5,
	x: 257,
	y: 241,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code81 = {
	name: 'Code 8.1',
	shape: 'rect',
	color: '#6f6e78',
	width: 35,
	height: 7,
	radius: 3.5,
	x: 207.5,
	y: 241,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code74 = {
	name: 'Code 7.4',
	shape: 'rect',
	color: '#5fc9a4',
	width: 35,
	height: 7,
	radius: 3.5,
	x: 370.5,
	y: 224,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code73 = {
	name: 'Code 7.3',
	shape: 'rect',
	color: '#5fc9a4',
	width: 35,
	height: 7,
	radius: 3.5,
	x: 327.5,
	y: 224,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code72 = {
	name: 'Code 7.2',
	shape: 'rect',
	color: '#7aa7ff',
	width: 61,
	height: 7,
	radius: 3.5,
	x: 271.5,
	y: 224,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code71 = {
	name: 'Code 7.1',
	shape: 'rect',
	color: '#7aa7ff',
	width: 61,
	height: 7,
	radius: 3.5,
	x: 202.5,
	y: 224,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code63 = {
	name: 'Code 6.3',
	shape: 'rect',
	color: '#e8e7ee',
	width: 22,
	height: 7,
	radius: 3.5,
	x: 264,
	y: 207,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code62 = {
	name: 'Code 6.2',
	shape: 'rect',
	color: '#6f6e78',
	width: 35,
	height: 7,
	radius: 3.5,
	x: 227.5,
	y: 207,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code61 = {
	name: 'Code 6.1',
	shape: 'rect',
	color: '#5fc9a4',
	width: 48,
	height: 7,
	radius: 3.5,
	x: 178,
	y: 207,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code53 = {
	name: 'Code 5.3',
	shape: 'rect',
	color: '#e8e7ee',
	width: 22,
	height: 7,
	radius: 3.5,
	x: 277,
	y: 190,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code52 = {
	name: 'Code 5.2',
	shape: 'rect',
	color: '#7aa7ff',
	width: 22,
	height: 7,
	radius: 3.5,
	x: 247,
	y: 190,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code51 = {
	name: 'Code 5.1',
	shape: 'rect',
	color: '#ffc531',
	width: 74,
	height: 7,
	radius: 3.5,
	x: 191,
	y: 190,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code42 = {
	name: 'Code 4.2',
	shape: 'rect',
	color: '#ffc531',
	width: 22,
	height: 7,
	radius: 3.5,
	x: 213,
	y: 173,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code41 = {
	name: 'Code 4.1',
	shape: 'rect',
	color: '#ff8a1f',
	width: 22,
	height: 7,
	radius: 3.5,
	x: 183,
	y: 173,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code32 = {
	name: 'Code 3.2',
	shape: 'rect',
	color: '#ff8a1f',
	width: 48,
	height: 7,
	radius: 3.5,
	x: 278,
	y: 156,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code31 = {
	name: 'Code 3.1',
	shape: 'rect',
	color: '#e8e7ee',
	width: 74,
	height: 7,
	radius: 3.5,
	x: 209,
	y: 156,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code22 = {
	name: 'Code 2.2',
	shape: 'rect',
	color: '#ff8a1f',
	width: 48,
	height: 7,
	radius: 3.5,
	x: 260,
	y: 139,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code21 = {
	name: 'Code 2.1',
	shape: 'rect',
	color: '#7aa7ff',
	width: 74,
	height: 7,
	radius: 3.5,
	x: 191,
	y: 139,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code12 = {
	name: 'Code 1.2',
	shape: 'rect',
	color: '#5fc9a4',
	width: 35,
	height: 7,
	radius: 3.5,
	x: 209.5,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code11 = {
	name: 'Code 1.1',
	shape: 'rect',
	color: '#ffc531',
	width: 48,
	height: 7,
	radius: 3.5,
	x: 160,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const sendClick = {
	name: 'Send click',
	shape: 'circle',
	color: '#ff8a1f',
	width: 40,
	height: 40,
	x: 494,
	y: 180,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const sendTipRight = {
	name: 'Send tip right',
	shape: 'rect',
	color: '#0a0a0c',
	width: 3.5,
	height: 10,
	radius: 1.75,
	x: 497,
	y: 177.5,
	scale: 0.3,
	rotation: -45,
	opacity: 0,
}
const sendTipLeft = {
	name: 'Send tip left',
	shape: 'rect',
	color: '#0a0a0c',
	width: 3.5,
	height: 10,
	radius: 1.75,
	x: 491,
	y: 177.5,
	scale: 0.3,
	rotation: 45,
	opacity: 0,
}
const sendArrow = {
	name: 'Send arrow',
	shape: 'rect',
	color: '#0a0a0c',
	width: 3.5,
	height: 14,
	radius: 1.75,
	x: 494,
	y: 181,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const send = {
	name: 'Send',
	shape: 'circle',
	color: '#ff8a1f',
	width: 34,
	height: 34,
	x: 494,
	y: 180,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const promptTextCaret = {
	name: 'Prompt text caret',
	shape: 'rect',
	color: '#ff8a1f',
	width: 2,
	height: 17,
	radius: 1,
	x: 161,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const promptTextCover = {
	name: 'Prompt text cover',
	shape: 'rect',
	color: '#17171c',
	width: 226.4,
	height: 21,
	radius: 0,
	x: 273.2,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const promptText = {
	name: 'Prompt text',
	shape: 'text',
	color: '#f4f3ef',
	width: 80,
	height: 13,
	text: 'A landing page, in motion',
	align: 'left',
	x: 162,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const promptSpark = {
	name: 'Prompt spark',
	shape: 'circle',
	color: '#ff8a1f',
	width: 9,
	height: 9,
	x: 144,
	y: 180,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const prompt = {
	name: 'Prompt',
	shape: 'rect',
	color: '#17171c',
	width: 400,
	height: 48,
	radius: 24,
	x: 320,
	y: 202,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const promptEdge = {
	name: 'Prompt edge',
	shape: 'rect',
	color: '#34343c',
	width: 404,
	height: 52,
	radius: 26,
	x: 320,
	y: 202,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const tagline = {
	name: 'Tagline',
	shape: 'text',
	color: '#8c8b93',
	width: 80,
	height: 12,
	text: 'motion, written as code',
	x: 320,
	y: 270,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const name = {
	name: 'Name',
	shape: 'text',
	color: '#f4f3ef',
	width: 80,
	height: 30,
	text: 'tween.js',
	x: 320,
	y: 248,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const markCore = {
	name: 'Mark core',
	shape: 'circle',
	color: '#f4f3ef',
	width: 20,
	height: 20,
	x: 320,
	y: 150,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const markRay12 = {
	name: 'Mark ray 12',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 330,
	opacity: 0,
}
const markRay11 = {
	name: 'Mark ray 11',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 300,
	opacity: 0,
}
const markRay10 = {
	name: 'Mark ray 10',
	shape: 'rect',
	color: '#ffc531',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 270,
	opacity: 0,
}
const markRay9 = {
	name: 'Mark ray 9',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 240,
	opacity: 0,
}
const markRay8 = {
	name: 'Mark ray 8',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 210,
	opacity: 0,
}
const markRay7 = {
	name: 'Mark ray 7',
	shape: 'rect',
	color: '#ffc531',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 180,
	opacity: 0,
}
const markRay6 = {
	name: 'Mark ray 6',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 150,
	opacity: 0,
}
const markRay5 = {
	name: 'Mark ray 5',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 120,
	opacity: 0,
}
const markRay4 = {
	name: 'Mark ray 4',
	shape: 'rect',
	color: '#ffc531',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 90,
	opacity: 0,
}
const markRay3 = {
	name: 'Mark ray 3',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 60,
	opacity: 0,
}
const markRay2 = {
	name: 'Mark ray 2',
	shape: 'rect',
	color: '#ff8a1f',
	width: 6,
	height: 22,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 30,
	opacity: 0,
}
const markRay1 = {
	name: 'Mark ray 1',
	shape: 'rect',
	color: '#ffc531',
	width: 6,
	height: 30,
	radius: 3,
	x: 320,
	y: 150,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const glowEmber9 = {
	name: 'Glow ember 9',
	shape: 'circle',
	color: '#c2410c',
	width: 58,
	height: 58,
	x: 330,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowEmber8 = {
	name: 'Glow ember 8',
	shape: 'circle',
	color: '#c2410c',
	width: 87,
	height: 87,
	x: 330,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowEmber7 = {
	name: 'Glow ember 7',
	shape: 'circle',
	color: '#c2410c',
	width: 116,
	height: 116,
	x: 330,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowEmber6 = {
	name: 'Glow ember 6',
	shape: 'circle',
	color: '#c2410c',
	width: 145,
	height: 145,
	x: 330,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowEmber5 = {
	name: 'Glow ember 5',
	shape: 'circle',
	color: '#c2410c',
	width: 174,
	height: 174,
	x: 330,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowEmber4 = {
	name: 'Glow ember 4',
	shape: 'circle',
	color: '#c2410c',
	width: 203,
	height: 203,
	x: 330,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowEmber3 = {
	name: 'Glow ember 3',
	shape: 'circle',
	color: '#c2410c',
	width: 232,
	height: 232,
	x: 330,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowEmber2 = {
	name: 'Glow ember 2',
	shape: 'circle',
	color: '#c2410c',
	width: 261,
	height: 261,
	x: 330,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowEmber1 = {
	name: 'Glow ember 1',
	shape: 'circle',
	color: '#c2410c',
	width: 290,
	height: 290,
	x: 330,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowOrange9 = {
	name: 'Glow orange 9',
	shape: 'circle',
	color: '#ff8a1f',
	width: 42,
	height: 42,
	x: 470,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowOrange8 = {
	name: 'Glow orange 8',
	shape: 'circle',
	color: '#ff8a1f',
	width: 63,
	height: 63,
	x: 470,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowOrange7 = {
	name: 'Glow orange 7',
	shape: 'circle',
	color: '#ff8a1f',
	width: 84,
	height: 84,
	x: 470,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowOrange6 = {
	name: 'Glow orange 6',
	shape: 'circle',
	color: '#ff8a1f',
	width: 105,
	height: 105,
	x: 470,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowOrange5 = {
	name: 'Glow orange 5',
	shape: 'circle',
	color: '#ff8a1f',
	width: 126,
	height: 126,
	x: 470,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowOrange4 = {
	name: 'Glow orange 4',
	shape: 'circle',
	color: '#ff8a1f',
	width: 147,
	height: 147,
	x: 470,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowOrange3 = {
	name: 'Glow orange 3',
	shape: 'circle',
	color: '#ff8a1f',
	width: 168,
	height: 168,
	x: 470,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowOrange2 = {
	name: 'Glow orange 2',
	shape: 'circle',
	color: '#ff8a1f',
	width: 189,
	height: 189,
	x: 470,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowOrange1 = {
	name: 'Glow orange 1',
	shape: 'circle',
	color: '#ff8a1f',
	width: 210,
	height: 210,
	x: 470,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowAmber9 = {
	name: 'Glow amber 9',
	shape: 'circle',
	color: '#ffc531',
	width: 50,
	height: 50,
	x: 150,
	y: 300,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowAmber8 = {
	name: 'Glow amber 8',
	shape: 'circle',
	color: '#ffc531',
	width: 75,
	height: 75,
	x: 150,
	y: 300,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowAmber7 = {
	name: 'Glow amber 7',
	shape: 'circle',
	color: '#ffc531',
	width: 100,
	height: 100,
	x: 150,
	y: 300,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowAmber6 = {
	name: 'Glow amber 6',
	shape: 'circle',
	color: '#ffc531',
	width: 125,
	height: 125,
	x: 150,
	y: 300,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowAmber5 = {
	name: 'Glow amber 5',
	shape: 'circle',
	color: '#ffc531',
	width: 150,
	height: 150,
	x: 150,
	y: 300,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowAmber4 = {
	name: 'Glow amber 4',
	shape: 'circle',
	color: '#ffc531',
	width: 175,
	height: 175,
	x: 150,
	y: 300,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowAmber3 = {
	name: 'Glow amber 3',
	shape: 'circle',
	color: '#ffc531',
	width: 200,
	height: 200,
	x: 150,
	y: 300,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowAmber2 = {
	name: 'Glow amber 2',
	shape: 'circle',
	color: '#ffc531',
	width: 225,
	height: 225,
	x: 150,
	y: 300,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const glowAmber1 = {
	name: 'Glow amber 1',
	shape: 'circle',
	color: '#ffc531',
	width: 250,
	height: 250,
	x: 150,
	y: 300,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const ground = {
	name: 'Ground',
	shape: 'rect',
	color: '#0a0a0c',
	width: 640,
	height: 360,
	radius: 0,
	x: 320,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}

export const layers = [
	builtWith,
	outroCore,
	outroRay12,
	outroRay11,
	outroRay10,
	outroRay9,
	outroRay8,
	outroRay7,
	outroRay6,
	outroRay5,
	outroRay4,
	outroRay3,
	outroRay2,
	outroRay1,
	buttonClick,
	pointer,
	pointerEdge,
	chipThreeJsText,
	chipThreeJs,
	chipSolid2Text,
	chipSolid2,
	chip60FpsText,
	chip60Fps,
	secondButtonText,
	secondButton,
	buttonText,
	button,
	buttonRing,
	lead,
	headlineStroke,
	headline2,
	headline1,
	navMark,
	navAbout,
	navPricing,
	navMotion,
	navWork,
	brandName,
	brand,
	window3,
	window2,
	window1,
	glassRule,
	glass,
	glassEdge,
	working3,
	working2,
	working1,
	working,
	code133,
	code132,
	code131,
	code122,
	code121,
	code113,
	code112,
	code111,
	code104,
	code103,
	code102,
	code101,
	code92,
	code91,
	code83,
	code82,
	code81,
	code74,
	code73,
	code72,
	code71,
	code63,
	code62,
	code61,
	code53,
	code52,
	code51,
	code42,
	code41,
	code32,
	code31,
	code22,
	code21,
	code12,
	code11,
	sendClick,
	sendTipRight,
	sendTipLeft,
	sendArrow,
	send,
	promptTextCaret,
	promptTextCover,
	promptText,
	promptSpark,
	prompt,
	promptEdge,
	tagline,
	name,
	markCore,
	markRay12,
	markRay11,
	markRay10,
	markRay9,
	markRay8,
	markRay7,
	markRay6,
	markRay5,
	markRay4,
	markRay3,
	markRay2,
	markRay1,
	glowEmber9,
	glowEmber8,
	glowEmber7,
	glowEmber6,
	glowEmber5,
	glowEmber4,
	glowEmber3,
	glowEmber2,
	glowEmber1,
	glowOrange9,
	glowOrange8,
	glowOrange7,
	glowOrange6,
	glowOrange5,
	glowOrange4,
	glowOrange3,
	glowOrange2,
	glowOrange1,
	glowAmber9,
	glowAmber8,
	glowAmber7,
	glowAmber6,
	glowAmber5,
	glowAmber4,
	glowAmber3,
	glowAmber2,
	glowAmber1,
	ground,
]
export const duration = 15600

export const timeline = new Timeline()
	// Built with
	.add(new Tween(builtWith).to({y: 236}, 500).easing(Easing.Cubic.Out), 14250)
	.add(new Tween(builtWith).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 14250)
	.add(new Tween(builtWith).to({opacity: 1}, 450), 14550)
	.add(new Tween(builtWith).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	// Outro core
	.add(new Tween(outroCore).to({scale: 1}, 400).easing(Easing.Back.Out), 14000)
	.add(new Tween(outroCore).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 14000)
	.add(new Tween(outroCore).to({opacity: 1}, 820), 14180)
	.add(new Tween(outroCore).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	// Outro ray 12
	.add(new Tween(outroRay12).to({x: 301, y: 117.091, scale: 1}, 600).easing(Easing.Back.Out), 14385)
	.add(new Tween(outroRay12).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14385)
	.add(new Tween(outroRay12).to({opacity: 1}, 465), 14535)
	.add(new Tween(outroRay12).to({scale: 1}, 100), 14985)
	.add(new Tween(outroRay12).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	.add(new Tween(outroRay12).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 15085)
	.add(new Tween(outroRay12).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 15310)
	// Outro ray 11
	.add(new Tween(outroRay11).to({x: 287.091, y: 131, scale: 1}, 600).easing(Easing.Back.Out), 14350)
	.add(new Tween(outroRay11).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14350)
	.add(new Tween(outroRay11).to({opacity: 1}, 500), 14500)
	.add(new Tween(outroRay11).to({scale: 1}, 100), 14950)
	.add(new Tween(outroRay11).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	.add(new Tween(outroRay11).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 15050)
	.add(new Tween(outroRay11).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 15275)
	// Outro ray 10
	.add(new Tween(outroRay10).to({x: 282, y: 150, scale: 1}, 600).easing(Easing.Back.Out), 14315)
	.add(new Tween(outroRay10).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14315)
	.add(new Tween(outroRay10).to({opacity: 1}, 535), 14465)
	.add(new Tween(outroRay10).to({scale: 1}, 100), 14915)
	.add(new Tween(outroRay10).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	.add(new Tween(outroRay10).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 15015)
	.add(new Tween(outroRay10).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 15240)
	// Outro ray 9
	.add(new Tween(outroRay9).to({x: 287.091, y: 169, scale: 1}, 600).easing(Easing.Back.Out), 14280)
	.add(new Tween(outroRay9).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14280)
	.add(new Tween(outroRay9).to({opacity: 1}, 570), 14430)
	.add(new Tween(outroRay9).to({scale: 1}, 100), 14880)
	.add(new Tween(outroRay9).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 14980)
	.add(new Tween(outroRay9).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	.add(new Tween(outroRay9).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 15205)
	// Outro ray 8
	.add(new Tween(outroRay8).to({x: 301, y: 182.909, scale: 1}, 600).easing(Easing.Back.Out), 14245)
	.add(new Tween(outroRay8).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14245)
	.add(new Tween(outroRay8).to({opacity: 1}, 605), 14395)
	.add(new Tween(outroRay8).to({scale: 1}, 100), 14845)
	.add(new Tween(outroRay8).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 14945)
	.add(new Tween(outroRay8).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	.add(new Tween(outroRay8).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 15170)
	// Outro ray 7
	.add(new Tween(outroRay7).to({x: 320, y: 188, scale: 1}, 600).easing(Easing.Back.Out), 14210)
	.add(new Tween(outroRay7).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14210)
	.add(new Tween(outroRay7).to({opacity: 1}, 640), 14360)
	.add(new Tween(outroRay7).to({scale: 1}, 100), 14810)
	.add(new Tween(outroRay7).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 14910)
	.add(new Tween(outroRay7).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	.add(new Tween(outroRay7).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 15135)
	// Outro ray 6
	.add(new Tween(outroRay6).to({x: 339, y: 182.909, scale: 1}, 600).easing(Easing.Back.Out), 14175)
	.add(new Tween(outroRay6).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14175)
	.add(new Tween(outroRay6).to({opacity: 1}, 675), 14325)
	.add(new Tween(outroRay6).to({scale: 1}, 100), 14775)
	.add(new Tween(outroRay6).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 14875)
	.add(new Tween(outroRay6).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	.add(new Tween(outroRay6).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 15100)
	// Outro ray 5
	.add(new Tween(outroRay5).to({x: 352.909, y: 169, scale: 1}, 600).easing(Easing.Back.Out), 14140)
	.add(new Tween(outroRay5).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14140)
	.add(new Tween(outroRay5).to({opacity: 1}, 710), 14290)
	.add(new Tween(outroRay5).to({scale: 1}, 100), 14740)
	.add(new Tween(outroRay5).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 14840)
	.add(new Tween(outroRay5).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	.add(new Tween(outroRay5).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 15065)
	// Outro ray 4
	.add(new Tween(outroRay4).to({x: 358, y: 150, scale: 1}, 600).easing(Easing.Back.Out), 14105)
	.add(new Tween(outroRay4).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14105)
	.add(new Tween(outroRay4).to({opacity: 1}, 745), 14255)
	.add(new Tween(outroRay4).to({scale: 1}, 100), 14705)
	.add(new Tween(outroRay4).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 14805)
	.add(new Tween(outroRay4).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	.add(new Tween(outroRay4).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 15030)
	// Outro ray 3
	.add(new Tween(outroRay3).to({x: 352.909, y: 131, scale: 1}, 600).easing(Easing.Back.Out), 14070)
	.add(new Tween(outroRay3).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14070)
	.add(new Tween(outroRay3).to({opacity: 1}, 780), 14220)
	.add(new Tween(outroRay3).to({scale: 1}, 100), 14670)
	.add(new Tween(outroRay3).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 14770)
	.add(new Tween(outroRay3).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 14995)
	.add(new Tween(outroRay3).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	// Outro ray 2
	.add(new Tween(outroRay2).to({x: 339, y: 117.091, scale: 1}, 600).easing(Easing.Back.Out), 14035)
	.add(new Tween(outroRay2).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14035)
	.add(new Tween(outroRay2).to({opacity: 1}, 815), 14185)
	.add(new Tween(outroRay2).to({scale: 1}, 100), 14635)
	.add(new Tween(outroRay2).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 14735)
	.add(new Tween(outroRay2).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 14960)
	.add(new Tween(outroRay2).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	// Outro ray 1
	.add(new Tween(outroRay1).to({x: 320, y: 112, scale: 1}, 600).easing(Easing.Back.Out), 14000)
	.add(new Tween(outroRay1).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14000)
	.add(new Tween(outroRay1).to({opacity: 1}, 850), 14150)
	.add(new Tween(outroRay1).to({scale: 1}, 100), 14600)
	.add(new Tween(outroRay1).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 14700)
	.add(new Tween(outroRay1).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 14925)
	.add(new Tween(outroRay1).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 15000)
	// Button click
	.add(new Tween(buttonClick).to({scale: 2.2}, 600).easing(Easing.Cubic.Out), 13350)
	.add(new Tween(buttonClick).to({opacity: 0.32}, 1), 13350)
	.add(new Tween(buttonClick).to({opacity: 0}, 599).easing(Easing.Quadratic.Out), 13351)
	// Pointer
	.add(new Tween(pointer).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 4900)
	.add(new Tween(pointer).to({x: 498}, 650).easing(Easing.Cubic.InOut), 5000)
	.add(new Tween(pointer).to({y: 184}, 650).easing(Easing.Quartic.InOut), 5000)
	.add(new Tween(pointer).to({opacity: 1}, 8650), 5150)
	.add(new Tween(pointer).to({x: 498, y: 184}, 350), 5650)
	.add(new Tween(pointer).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 5750)
	.add(new Tween(pointer).to({scale: 1}, 270).easing(Easing.Back.Out), 5840)
	.add(new Tween(pointer).to({x: 590}, 600).easing(Easing.Cubic.InOut), 6000)
	.add(new Tween(pointer).to({y: 300}, 600).easing(Easing.Quartic.InOut), 6000)
	.add(new Tween(pointer).to({scale: 1}, 7240), 6110)
	.add(new Tween(pointer).to({x: 590, y: 300}, 5700), 6600)
	.add(new Tween(pointer).to({x: 276}, 900).easing(Easing.Cubic.InOut), 12300)
	.add(new Tween(pointer).to({y: 289}, 900).easing(Easing.Quartic.InOut), 12300)
	.add(new Tween(pointer).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 13350)
	.add(new Tween(pointer).to({scale: 1}, 270).easing(Easing.Back.Out), 13440)
	.add(new Tween(pointer).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 13800)
	// Pointer edge
	.add(new Tween(pointerEdge).to({opacity: 0.9}, 250).easing(Easing.Quadratic.Out), 4900)
	.add(new Tween(pointerEdge).to({x: 498}, 650).easing(Easing.Cubic.InOut), 5000)
	.add(new Tween(pointerEdge).to({y: 184}, 650).easing(Easing.Quartic.InOut), 5000)
	.add(new Tween(pointerEdge).to({opacity: 0.9}, 8650), 5150)
	.add(new Tween(pointerEdge).to({x: 498, y: 184}, 350), 5650)
	.add(new Tween(pointerEdge).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 5750)
	.add(new Tween(pointerEdge).to({scale: 1}, 270).easing(Easing.Back.Out), 5840)
	.add(new Tween(pointerEdge).to({x: 590}, 600).easing(Easing.Cubic.InOut), 6000)
	.add(new Tween(pointerEdge).to({y: 300}, 600).easing(Easing.Quartic.InOut), 6000)
	.add(new Tween(pointerEdge).to({scale: 1}, 7240), 6110)
	.add(new Tween(pointerEdge).to({x: 590, y: 300}, 5700), 6600)
	.add(new Tween(pointerEdge).to({x: 276}, 900).easing(Easing.Cubic.InOut), 12300)
	.add(new Tween(pointerEdge).to({y: 289}, 900).easing(Easing.Quartic.InOut), 12300)
	.add(new Tween(pointerEdge).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 13350)
	.add(new Tween(pointerEdge).to({scale: 1}, 270).easing(Easing.Back.Out), 13440)
	.add(new Tween(pointerEdge).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 13800)
	// Chip three.js text
	.add(new Tween(chipThreeJsText).to({y: 205}, 400).easing(Easing.Cubic.Out), 10980)
	.add(new Tween(chipThreeJsText).to({opacity: 0.85}, 300).easing(Easing.Quadratic.Out), 10980)
	.add(new Tween(chipThreeJsText).to({opacity: 0.85}, 2470), 11280)
	.add(new Tween(chipThreeJsText).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Chip three.js
	.add(new Tween(chipThreeJs).to({y: 205}, 400).easing(Easing.Cubic.Out), 10930)
	.add(new Tween(chipThreeJs).to({opacity: 0.09}, 300).easing(Easing.Quadratic.Out), 10930)
	.add(new Tween(chipThreeJs).to({opacity: 0.09}, 2520), 11230)
	.add(new Tween(chipThreeJs).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Chip Solid 2 text
	.add(new Tween(chipSolid2Text).to({y: 175}, 400).easing(Easing.Cubic.Out), 10890)
	.add(new Tween(chipSolid2Text).to({opacity: 0.85}, 300).easing(Easing.Quadratic.Out), 10890)
	.add(new Tween(chipSolid2Text).to({opacity: 0.85}, 2560), 11190)
	.add(new Tween(chipSolid2Text).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Chip Solid 2
	.add(new Tween(chipSolid2).to({y: 175}, 400).easing(Easing.Cubic.Out), 10840)
	.add(new Tween(chipSolid2).to({opacity: 0.09}, 300).easing(Easing.Quadratic.Out), 10840)
	.add(new Tween(chipSolid2).to({opacity: 0.09}, 2610), 11140)
	.add(new Tween(chipSolid2).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Chip 60 fps text
	.add(new Tween(chip60FpsText).to({y: 145}, 400).easing(Easing.Cubic.Out), 10800)
	.add(new Tween(chip60FpsText).to({opacity: 0.85}, 300).easing(Easing.Quadratic.Out), 10800)
	.add(new Tween(chip60FpsText).to({opacity: 0.85}, 2650), 11100)
	.add(new Tween(chip60FpsText).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Chip 60 fps
	.add(new Tween(chip60Fps).to({y: 145}, 400).easing(Easing.Cubic.Out), 10750)
	.add(new Tween(chip60Fps).to({opacity: 0.09}, 300).easing(Easing.Quadratic.Out), 10750)
	.add(new Tween(chip60Fps).to({opacity: 0.09}, 2700), 11050)
	.add(new Tween(chip60Fps).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Second button text
	.add(new Tween(secondButtonText).to({scale: 1}, 450).easing(Easing.Back.Out), 10660)
	.add(new Tween(secondButtonText).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 10660)
	.add(new Tween(secondButtonText).to({opacity: 1}, 2910), 10840)
	.add(new Tween(secondButtonText).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Second button
	.add(new Tween(secondButton).to({scale: 1}, 500).easing(Easing.Back.Out), 10600)
	.add(new Tween(secondButton).to({opacity: 0.1}, 180).easing(Easing.Quadratic.Out), 10600)
	.add(new Tween(secondButton).to({opacity: 0.1}, 2970), 10780)
	.add(new Tween(secondButton).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Button text
	.add(new Tween(buttonText).to({scale: 1}, 450).easing(Easing.Back.Out), 10560)
	.add(new Tween(buttonText).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 10560)
	.add(new Tween(buttonText).to({opacity: 1}, 3010), 10740)
	.add(new Tween(buttonText).to({scale: 1}, 140), 11010)
	.add(new Tween(buttonText).to({scale: 1.07}, 270).easing(Easing.Sinusoidal.InOut), 11150)
	.add(new Tween(buttonText).to({scale: 1}, 330).easing(Easing.Sinusoidal.InOut), 11420)
	.add(new Tween(buttonText).to({scale: 1}, 150), 11750)
	.add(new Tween(buttonText).to({scale: 1.07}, 270).easing(Easing.Sinusoidal.InOut), 11900)
	.add(new Tween(buttonText).to({scale: 1}, 330).easing(Easing.Sinusoidal.InOut), 12170)
	.add(new Tween(buttonText).to({scale: 1}, 150), 12500)
	.add(new Tween(buttonText).to({scale: 1.07}, 270).easing(Easing.Sinusoidal.InOut), 12650)
	.add(new Tween(buttonText).to({scale: 1}, 330).easing(Easing.Sinusoidal.InOut), 12920)
	.add(new Tween(buttonText).to({scale: 1}, 100), 13250)
	.add(new Tween(buttonText).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 13350)
	.add(new Tween(buttonText).to({scale: 1}, 270).easing(Easing.Back.Out), 13440)
	.add(new Tween(buttonText).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Button
	.add(new Tween(button).to({scale: 1}, 500).easing(Easing.Back.Out), 10500)
	.add(new Tween(button).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 10500)
	.add(new Tween(button).to({opacity: 1}, 3070), 10680)
	.add(new Tween(button).to({scale: 1}, 150), 11000)
	.add(new Tween(button).to({scale: 1.07}, 270).easing(Easing.Sinusoidal.InOut), 11150)
	.add(new Tween(button).to({scale: 1}, 330).easing(Easing.Sinusoidal.InOut), 11420)
	.add(new Tween(button).to({scale: 1}, 150), 11750)
	.add(new Tween(button).to({scale: 1.07}, 270).easing(Easing.Sinusoidal.InOut), 11900)
	.add(new Tween(button).to({scale: 1}, 330).easing(Easing.Sinusoidal.InOut), 12170)
	.add(new Tween(button).to({scale: 1}, 150), 12500)
	.add(new Tween(button).to({scale: 1.07}, 270).easing(Easing.Sinusoidal.InOut), 12650)
	.add(new Tween(button).to({scale: 1}, 330).easing(Easing.Sinusoidal.InOut), 12920)
	.add(new Tween(button).to({scale: 1}, 100), 13250)
	.add(new Tween(button).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 13350)
	.add(new Tween(button).to({scale: 1}, 270).easing(Easing.Back.Out), 13440)
	.add(new Tween(button).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Button ring
	.add(new Tween(buttonRing).to({scale: 1}, 1), 11149)
	.add(new Tween(buttonRing).to({scale: 1.45}, 700).easing(Easing.Cubic.Out), 11150)
	.add(new Tween(buttonRing).to({opacity: 0.45}, 1), 11150)
	.add(new Tween(buttonRing).to({opacity: 0}, 699).easing(Easing.Quadratic.Out), 11151)
	.add(new Tween(buttonRing).to({scale: 1.45}, 49), 11850)
	.add(new Tween(buttonRing).to({opacity: 0}, 50), 11850)
	.add(new Tween(buttonRing).to({scale: 1}, 1), 11899)
	.add(new Tween(buttonRing).to({scale: 1.45}, 700).easing(Easing.Cubic.Out), 11900)
	.add(new Tween(buttonRing).to({opacity: 0.45}, 1), 11900)
	.add(new Tween(buttonRing).to({opacity: 0}, 699).easing(Easing.Quadratic.Out), 11901)
	.add(new Tween(buttonRing).to({scale: 1.45}, 49), 12600)
	.add(new Tween(buttonRing).to({opacity: 0}, 50), 12600)
	.add(new Tween(buttonRing).to({scale: 1}, 1), 12649)
	.add(new Tween(buttonRing).to({scale: 1.45}, 700).easing(Easing.Cubic.Out), 12650)
	.add(new Tween(buttonRing).to({opacity: 0.45}, 1), 12650)
	.add(new Tween(buttonRing).to({opacity: 0}, 699).easing(Easing.Quadratic.Out), 12651)
	// Lead
	.add(new Tween(lead).to({y: 241}, 500).easing(Easing.Cubic.Out), 10200)
	.add(new Tween(lead).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 10200)
	.add(new Tween(lead).to({opacity: 1}, 3250), 10500)
	.add(new Tween(lead).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Headline stroke
	.add(new Tween(headlineStroke).to({x: 320}, 550).easing(Easing.Cubic.Out), 10050)
	.add(new Tween(headlineStroke).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 10050)
	.add(new Tween(headlineStroke).to({opacity: 1}, 3550), 10200)
	.add(new Tween(headlineStroke).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Headline 2
	.add(new Tween(headline2).to({y: 193, scale: 1}, 750).easing(Easing.Cubic.Out), 9610)
	.add(new Tween(headline2).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 9610)
	.add(new Tween(headline2).to({opacity: 1}, 3840), 9910)
	.add(new Tween(headline2).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Headline 1
	.add(new Tween(headline1).to({y: 157, scale: 1}, 750).easing(Easing.Cubic.Out), 9450)
	.add(new Tween(headline1).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 9450)
	.add(new Tween(headline1).to({opacity: 1}, 4000), 9750)
	.add(new Tween(headline1).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Nav mark
	.add(new Tween(navMark).to({opacity: 1}, 200).easing(Easing.Quadratic.Out), 9500)
	.add(new Tween(navMark).to({opacity: 1}, 4050), 9700)
	.add(new Tween(navMark).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Nav About
	.add(new Tween(navAbout).to({y: 97}, 500).easing(Easing.Cubic.Out), 9310)
	.add(new Tween(navAbout).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 9310)
	.add(new Tween(navAbout).to({opacity: 1}, 4140), 9610)
	.add(new Tween(navAbout).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Nav Pricing
	.add(new Tween(navPricing).to({y: 97}, 500).easing(Easing.Cubic.Out), 9240)
	.add(new Tween(navPricing).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 9240)
	.add(new Tween(navPricing).to({opacity: 1}, 4210), 9540)
	.add(new Tween(navPricing).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Nav Motion
	.add(new Tween(navMotion).to({y: 97}, 500).easing(Easing.Cubic.Out), 9170)
	.add(new Tween(navMotion).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 9170)
	.add(new Tween(navMotion).to({opacity: 1}, 4280), 9470)
	.add(new Tween(navMotion).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Nav Work
	.add(new Tween(navWork).to({y: 97}, 500).easing(Easing.Cubic.Out), 9100)
	.add(new Tween(navWork).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 9100)
	.add(new Tween(navWork).to({opacity: 1}, 4350), 9400)
	.add(new Tween(navWork).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Brand name
	.add(new Tween(brandName).to({y: 97}, 500).easing(Easing.Cubic.Out), 9050)
	.add(new Tween(brandName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 9050)
	.add(new Tween(brandName).to({opacity: 1}, 4400), 9350)
	.add(new Tween(brandName).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Brand
	.add(new Tween(brand).to({scale: 1}, 350).easing(Easing.Back.Out), 9000)
	.add(new Tween(brand).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 9000)
	.add(new Tween(brand).to({opacity: 1}, 4570), 9180)
	.add(new Tween(brand).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Window 3
	.add(new Tween(window3).to({scale: 1}, 300).easing(Easing.Back.Out), 8890)
	.add(new Tween(window3).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 8890)
	.add(new Tween(window3).to({opacity: 1}, 4680), 9070)
	.add(new Tween(window3).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Window 2
	.add(new Tween(window2).to({scale: 1}, 300).easing(Easing.Back.Out), 8820)
	.add(new Tween(window2).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 8820)
	.add(new Tween(window2).to({opacity: 1}, 4750), 9000)
	.add(new Tween(window2).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Window 1
	.add(new Tween(window1).to({scale: 1}, 300).easing(Easing.Back.Out), 8750)
	.add(new Tween(window1).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 8750)
	.add(new Tween(window1).to({opacity: 1}, 4820), 8930)
	.add(new Tween(window1).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Glass rule
	.add(new Tween(glassRule).to({y: 79, scale: 1}, 800).easing(Easing.Cubic.Out), 8200)
	.add(new Tween(glassRule).to({opacity: 0.08}, 600).easing(Easing.Quadratic.Out), 8400)
	.add(new Tween(glassRule).to({opacity: 0.08}, 4750), 9000)
	.add(new Tween(glassRule).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Glass
	.add(new Tween(glass).to({y: 184, scale: 1}, 800).easing(Easing.Cubic.Out), 8200)
	.add(new Tween(glass).to({opacity: 0.82}, 400).easing(Easing.Quadratic.Out), 8200)
	.add(new Tween(glass).to({opacity: 0.82}, 5150), 8600)
	.add(new Tween(glass).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Glass edge
	.add(new Tween(glassEdge).to({y: 184, scale: 1}, 800).easing(Easing.Cubic.Out), 8200)
	.add(new Tween(glassEdge).to({opacity: 0.16}, 400).easing(Easing.Quadratic.Out), 8200)
	.add(new Tween(glassEdge).to({opacity: 0.16}, 5150), 8600)
	.add(new Tween(glassEdge).to({opacity: 0}, 350).easing(Easing.Quadratic.In), 13750)
	// Working 3
	.add(new Tween(working3).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 6400)
	.add(new Tween(working3).to({opacity: 1}, 1400), 6550)
	.add(new Tween(working3).to({scale: 1.9}, 162).easing(Easing.Sinusoidal.InOut), 6760)
	.add(new Tween(working3).to({scale: 1}, 198).easing(Easing.Sinusoidal.InOut), 6922)
	.add(new Tween(working3).to({scale: 1}, 90), 7120)
	.add(new Tween(working3).to({scale: 1.9}, 162).easing(Easing.Sinusoidal.InOut), 7210)
	.add(new Tween(working3).to({scale: 1}, 198).easing(Easing.Sinusoidal.InOut), 7372)
	.add(new Tween(working3).to({scale: 1}, 90), 7570)
	.add(new Tween(working3).to({scale: 1.9}, 162).easing(Easing.Sinusoidal.InOut), 7660)
	.add(new Tween(working3).to({scale: 1}, 198).easing(Easing.Sinusoidal.InOut), 7822)
	.add(new Tween(working3).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 7950)
	// Working 2
	.add(new Tween(working2).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 6400)
	.add(new Tween(working2).to({opacity: 1}, 1400), 6550)
	.add(new Tween(working2).to({scale: 1.9}, 162).easing(Easing.Sinusoidal.InOut), 6630)
	.add(new Tween(working2).to({scale: 1}, 198).easing(Easing.Sinusoidal.InOut), 6792)
	.add(new Tween(working2).to({scale: 1}, 90), 6990)
	.add(new Tween(working2).to({scale: 1.9}, 162).easing(Easing.Sinusoidal.InOut), 7080)
	.add(new Tween(working2).to({scale: 1}, 198).easing(Easing.Sinusoidal.InOut), 7242)
	.add(new Tween(working2).to({scale: 1}, 90), 7440)
	.add(new Tween(working2).to({scale: 1.9}, 162).easing(Easing.Sinusoidal.InOut), 7530)
	.add(new Tween(working2).to({scale: 1}, 198).easing(Easing.Sinusoidal.InOut), 7692)
	.add(new Tween(working2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 7950)
	// Working 1
	.add(new Tween(working1).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 6400)
	.add(new Tween(working1).to({scale: 1.9}, 162).easing(Easing.Sinusoidal.InOut), 6500)
	.add(new Tween(working1).to({opacity: 1}, 1400), 6550)
	.add(new Tween(working1).to({scale: 1}, 198).easing(Easing.Sinusoidal.InOut), 6662)
	.add(new Tween(working1).to({scale: 1}, 90), 6860)
	.add(new Tween(working1).to({scale: 1.9}, 162).easing(Easing.Sinusoidal.InOut), 6950)
	.add(new Tween(working1).to({scale: 1}, 198).easing(Easing.Sinusoidal.InOut), 7112)
	.add(new Tween(working1).to({scale: 1}, 90), 7310)
	.add(new Tween(working1).to({scale: 1.9}, 162).easing(Easing.Sinusoidal.InOut), 7400)
	.add(new Tween(working1).to({scale: 1}, 198).easing(Easing.Sinusoidal.InOut), 7562)
	.add(new Tween(working1).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 7950)
	// Working
	.add(new Tween(working).to({y: 98}, 500).easing(Easing.Cubic.Out), 6300)
	.add(new Tween(working).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 6300)
	.add(new Tween(working).to({opacity: 1}, 1350), 6600)
	.add(new Tween(working).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 7950)
	// Code 13.3
	.add(new Tween(code133).to({x: 240.5}, 300).easing(Easing.Cubic.Out), 7470)
	.add(new Tween(code133).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7470)
	.add(new Tween(code133).to({opacity: 0.92}, 680), 7590)
	.add(new Tween(code133).to({y: 176}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code133).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8270)
	// Code 13.2
	.add(new Tween(code132).to({x: 197.5}, 300).easing(Easing.Cubic.Out), 7420)
	.add(new Tween(code132).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7420)
	.add(new Tween(code132).to({opacity: 0.92}, 730), 7540)
	.add(new Tween(code132).to({y: 176}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code132).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8270)
	// Code 13.1
	.add(new Tween(code131).to({x: 161}, 300).easing(Easing.Cubic.Out), 7370)
	.add(new Tween(code131).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7370)
	.add(new Tween(code131).to({opacity: 0.92}, 780), 7490)
	.add(new Tween(code131).to({y: 176}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code131).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8270)
	// Code 12.2
	.add(new Tween(code122).to({x: 254.5}, 300).easing(Easing.Cubic.Out), 7335)
	.add(new Tween(code122).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7335)
	.add(new Tween(code122).to({opacity: 0.92}, 780), 7455)
	.add(new Tween(code122).to({y: 159}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code122).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8235)
	// Code 12.1
	.add(new Tween(code121).to({x: 198.5}, 300).easing(Easing.Cubic.Out), 7285)
	.add(new Tween(code121).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7285)
	.add(new Tween(code121).to({opacity: 0.92}, 830), 7405)
	.add(new Tween(code121).to({y: 159}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code121).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8235)
	// Code 11.3
	.add(new Tween(code113).to({x: 312}, 300).easing(Easing.Cubic.Out), 7300)
	.add(new Tween(code113).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7300)
	.add(new Tween(code113).to({opacity: 0.92}, 780), 7420)
	.add(new Tween(code113).to({y: 142}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code113).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8200)
	// Code 11.2
	.add(new Tween(code112).to({x: 256}, 300).easing(Easing.Cubic.Out), 7250)
	.add(new Tween(code112).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7250)
	.add(new Tween(code112).to({opacity: 0.92}, 830), 7370)
	.add(new Tween(code112).to({y: 142}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code112).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8200)
	// Code 11.1
	.add(new Tween(code111).to({x: 180.5}, 300).easing(Easing.Cubic.Out), 7200)
	.add(new Tween(code111).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7200)
	.add(new Tween(code111).to({opacity: 0.92}, 880), 7320)
	.add(new Tween(code111).to({y: 142}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code111).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8200)
	// Code 10.4
	.add(new Tween(code104).to({x: 366.5}, 300).easing(Easing.Cubic.Out), 7265)
	.add(new Tween(code104).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7265)
	.add(new Tween(code104).to({opacity: 0.92}, 780), 7385)
	.add(new Tween(code104).to({y: 125}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code104).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8165)
	// Code 10.3
	.add(new Tween(code103).to({x: 291}, 300).easing(Easing.Cubic.Out), 7215)
	.add(new Tween(code103).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7215)
	.add(new Tween(code103).to({opacity: 0.92}, 830), 7335)
	.add(new Tween(code103).to({y: 125}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code103).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8165)
	// Code 10.2
	.add(new Tween(code102).to({x: 235}, 300).easing(Easing.Cubic.Out), 7165)
	.add(new Tween(code102).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7165)
	.add(new Tween(code102).to({opacity: 0.92}, 880), 7285)
	.add(new Tween(code102).to({y: 125}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code102).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8165)
	// Code 10.1
	.add(new Tween(code101).to({x: 192}, 300).easing(Easing.Cubic.Out), 7115)
	.add(new Tween(code101).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7115)
	.add(new Tween(code101).to({opacity: 0.92}, 930), 7235)
	.add(new Tween(code101).to({y: 125}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code101).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8165)
	// Code 9.2
	.add(new Tween(code92).to({x: 240}, 300).easing(Easing.Cubic.Out), 7080)
	.add(new Tween(code92).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7080)
	.add(new Tween(code92).to({opacity: 0.92}, 930), 7200)
	.add(new Tween(code92).to({y: 108}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code92).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8130)
	// Code 9.1
	.add(new Tween(code91).to({x: 197}, 300).easing(Easing.Cubic.Out), 7030)
	.add(new Tween(code91).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7030)
	.add(new Tween(code91).to({opacity: 0.92}, 980), 7150)
	.add(new Tween(code91).to({y: 108}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code91).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8130)
	// Code 8.3
	.add(new Tween(code83).to({x: 327}, 300).easing(Easing.Cubic.Out), 7045)
	.add(new Tween(code83).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7045)
	.add(new Tween(code83).to({opacity: 0.92}, 930), 7165)
	.add(new Tween(code83).to({y: 91}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code83).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8095)
	// Code 8.2
	.add(new Tween(code82).to({x: 271}, 300).easing(Easing.Cubic.Out), 6995)
	.add(new Tween(code82).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6995)
	.add(new Tween(code82).to({opacity: 0.92}, 980), 7115)
	.add(new Tween(code82).to({y: 91}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code82).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8095)
	// Code 8.1
	.add(new Tween(code81).to({x: 221.5}, 300).easing(Easing.Cubic.Out), 6945)
	.add(new Tween(code81).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6945)
	.add(new Tween(code81).to({opacity: 0.92}, 1030), 7065)
	.add(new Tween(code81).to({y: 91}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code81).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8095)
	// Code 7.4
	.add(new Tween(code74).to({x: 384.5}, 300).easing(Easing.Cubic.Out), 7010)
	.add(new Tween(code74).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 7010)
	.add(new Tween(code74).to({opacity: 0.92}, 930), 7130)
	.add(new Tween(code74).to({y: 74}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code74).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8060)
	// Code 7.3
	.add(new Tween(code73).to({x: 341.5}, 300).easing(Easing.Cubic.Out), 6960)
	.add(new Tween(code73).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6960)
	.add(new Tween(code73).to({opacity: 0.92}, 980), 7080)
	.add(new Tween(code73).to({y: 74}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code73).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8060)
	// Code 7.2
	.add(new Tween(code72).to({x: 285.5}, 300).easing(Easing.Cubic.Out), 6910)
	.add(new Tween(code72).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6910)
	.add(new Tween(code72).to({opacity: 0.92}, 1030), 7030)
	.add(new Tween(code72).to({y: 74}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code72).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8060)
	// Code 7.1
	.add(new Tween(code71).to({x: 216.5}, 300).easing(Easing.Cubic.Out), 6860)
	.add(new Tween(code71).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6860)
	.add(new Tween(code71).to({opacity: 0.92}, 1080), 6980)
	.add(new Tween(code71).to({y: 74}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code71).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8060)
	// Code 6.3
	.add(new Tween(code63).to({x: 278}, 300).easing(Easing.Cubic.Out), 6875)
	.add(new Tween(code63).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6875)
	.add(new Tween(code63).to({opacity: 0.92}, 1030), 6995)
	.add(new Tween(code63).to({y: 57}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code63).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8025)
	// Code 6.2
	.add(new Tween(code62).to({x: 241.5}, 300).easing(Easing.Cubic.Out), 6825)
	.add(new Tween(code62).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6825)
	.add(new Tween(code62).to({opacity: 0.92}, 1080), 6945)
	.add(new Tween(code62).to({y: 57}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code62).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8025)
	// Code 6.1
	.add(new Tween(code61).to({x: 192}, 300).easing(Easing.Cubic.Out), 6775)
	.add(new Tween(code61).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6775)
	.add(new Tween(code61).to({opacity: 0.92}, 1130), 6895)
	.add(new Tween(code61).to({y: 57}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code61).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 8025)
	// Code 5.3
	.add(new Tween(code53).to({x: 291}, 300).easing(Easing.Cubic.Out), 6790)
	.add(new Tween(code53).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6790)
	.add(new Tween(code53).to({opacity: 0.92}, 1080), 6910)
	.add(new Tween(code53).to({y: 40}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code53).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7990)
	// Code 5.2
	.add(new Tween(code52).to({x: 261}, 300).easing(Easing.Cubic.Out), 6740)
	.add(new Tween(code52).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6740)
	.add(new Tween(code52).to({opacity: 0.92}, 1130), 6860)
	.add(new Tween(code52).to({y: 40}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code52).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7990)
	// Code 5.1
	.add(new Tween(code51).to({x: 205}, 300).easing(Easing.Cubic.Out), 6690)
	.add(new Tween(code51).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6690)
	.add(new Tween(code51).to({opacity: 0.92}, 1180), 6810)
	.add(new Tween(code51).to({y: 40}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code51).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7990)
	// Code 4.2
	.add(new Tween(code42).to({x: 227}, 300).easing(Easing.Cubic.Out), 6655)
	.add(new Tween(code42).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6655)
	.add(new Tween(code42).to({opacity: 0.92}, 1180), 6775)
	.add(new Tween(code42).to({y: 23}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code42).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7955)
	// Code 4.1
	.add(new Tween(code41).to({x: 197}, 300).easing(Easing.Cubic.Out), 6605)
	.add(new Tween(code41).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6605)
	.add(new Tween(code41).to({opacity: 0.92}, 1230), 6725)
	.add(new Tween(code41).to({y: 23}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code41).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7955)
	// Code 3.2
	.add(new Tween(code32).to({x: 292}, 300).easing(Easing.Cubic.Out), 6570)
	.add(new Tween(code32).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6570)
	.add(new Tween(code32).to({opacity: 0.92}, 1230), 6690)
	.add(new Tween(code32).to({y: 6}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code32).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7920)
	// Code 3.1
	.add(new Tween(code31).to({x: 223}, 300).easing(Easing.Cubic.Out), 6520)
	.add(new Tween(code31).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6520)
	.add(new Tween(code31).to({opacity: 0.92}, 1280), 6640)
	.add(new Tween(code31).to({y: 6}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code31).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7920)
	// Code 2.2
	.add(new Tween(code22).to({x: 274}, 300).easing(Easing.Cubic.Out), 6485)
	.add(new Tween(code22).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6485)
	.add(new Tween(code22).to({opacity: 0.92}, 1280), 6605)
	.add(new Tween(code22).to({y: -11}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code22).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7885)
	// Code 2.1
	.add(new Tween(code21).to({x: 205}, 300).easing(Easing.Cubic.Out), 6435)
	.add(new Tween(code21).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6435)
	.add(new Tween(code21).to({opacity: 0.92}, 1330), 6555)
	.add(new Tween(code21).to({y: -11}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code21).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7885)
	// Code 1.2
	.add(new Tween(code12).to({x: 223.5}, 300).easing(Easing.Cubic.Out), 6400)
	.add(new Tween(code12).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6400)
	.add(new Tween(code12).to({opacity: 0.92}, 1330), 6520)
	.add(new Tween(code12).to({y: -28}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code12).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7850)
	// Code 1.1
	.add(new Tween(code11).to({x: 174}, 300).easing(Easing.Cubic.Out), 6350)
	.add(new Tween(code11).to({opacity: 0.92}, 120).easing(Easing.Quadratic.Out), 6350)
	.add(new Tween(code11).to({opacity: 0.92}, 1380), 6470)
	.add(new Tween(code11).to({y: -28}, 1000).easing(Easing.Cubic.InOut), 7750)
	.add(new Tween(code11).to({opacity: 0}, 400).easing(Easing.Quadratic.In), 7850)
	// Send click
	.add(new Tween(sendClick).to({scale: 2.2}, 600).easing(Easing.Cubic.Out), 5750)
	.add(new Tween(sendClick).to({opacity: 0.32}, 1), 5750)
	.add(new Tween(sendClick).to({opacity: 0}, 599).easing(Easing.Quadratic.Out), 5751)
	// Send tip right
	.add(new Tween(sendTipRight).to({scale: 1}, 400).easing(Easing.Back.Out), 5050)
	.add(new Tween(sendTipRight).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5050)
	.add(new Tween(sendTipRight).to({opacity: 1}, 920), 5230)
	.add(new Tween(sendTipRight).to({scale: 1}, 300), 5450)
	.add(new Tween(sendTipRight).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 5750)
	.add(new Tween(sendTipRight).to({scale: 1}, 270).easing(Easing.Back.Out), 5840)
	.add(new Tween(sendTipRight).to({scale: 1}, 40), 6110)
	.add(new Tween(sendTipRight).to({x: 461.6, y: 41.5, scale: 0.8}, 500).easing(Easing.Cubic.InOut), 6150)
	.add(new Tween(sendTipRight).to({opacity: 0.75}, 500).easing(Easing.Quadratic.Out), 6150)
	.add(new Tween(sendTipRight).to({opacity: 0.75}, 1250), 6650)
	.add(new Tween(sendTipRight).to({opacity: 0}, 300).easing(Easing.Quadratic.In), 7900)
	// Send tip left
	.add(new Tween(sendTipLeft).to({scale: 1}, 400).easing(Easing.Back.Out), 5050)
	.add(new Tween(sendTipLeft).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5050)
	.add(new Tween(sendTipLeft).to({opacity: 1}, 920), 5230)
	.add(new Tween(sendTipLeft).to({scale: 1}, 300), 5450)
	.add(new Tween(sendTipLeft).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 5750)
	.add(new Tween(sendTipLeft).to({scale: 1}, 270).easing(Easing.Back.Out), 5840)
	.add(new Tween(sendTipLeft).to({scale: 1}, 40), 6110)
	.add(new Tween(sendTipLeft).to({x: 456.8, y: 41.5, scale: 0.8}, 500).easing(Easing.Cubic.InOut), 6150)
	.add(new Tween(sendTipLeft).to({opacity: 0.75}, 500).easing(Easing.Quadratic.Out), 6150)
	.add(new Tween(sendTipLeft).to({opacity: 0.75}, 1250), 6650)
	.add(new Tween(sendTipLeft).to({opacity: 0}, 300).easing(Easing.Quadratic.In), 7900)
	// Send arrow
	.add(new Tween(sendArrow).to({scale: 1}, 400).easing(Easing.Back.Out), 5050)
	.add(new Tween(sendArrow).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5050)
	.add(new Tween(sendArrow).to({opacity: 1}, 920), 5230)
	.add(new Tween(sendArrow).to({scale: 1}, 300), 5450)
	.add(new Tween(sendArrow).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 5750)
	.add(new Tween(sendArrow).to({scale: 1}, 270).easing(Easing.Back.Out), 5840)
	.add(new Tween(sendArrow).to({scale: 1}, 40), 6110)
	.add(new Tween(sendArrow).to({x: 459.2, y: 45, scale: 0.8}, 500).easing(Easing.Cubic.InOut), 6150)
	.add(new Tween(sendArrow).to({opacity: 0.75}, 500).easing(Easing.Quadratic.Out), 6150)
	.add(new Tween(sendArrow).to({opacity: 0.75}, 1250), 6650)
	.add(new Tween(sendArrow).to({opacity: 0}, 300).easing(Easing.Quadratic.In), 7900)
	// Send
	.add(new Tween(send).to({scale: 1}, 400).easing(Easing.Back.Out), 5050)
	.add(new Tween(send).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5050)
	.add(new Tween(send).to({opacity: 1}, 920), 5230)
	.add(new Tween(send).to({scale: 1}, 300), 5450)
	.add(new Tween(send).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 5750)
	.add(new Tween(send).to({scale: 1}, 270).easing(Easing.Back.Out), 5840)
	.add(new Tween(send).to({scale: 1}, 40), 6110)
	.add(new Tween(send).to({x: 459.2, y: 44, scale: 0.8}, 500).easing(Easing.Cubic.InOut), 6150)
	.add(new Tween(send).to({opacity: 0.75}, 500).easing(Easing.Quadratic.Out), 6150)
	.add(new Tween(send).to({opacity: 0.75}, 1250), 6650)
	.add(new Tween(send).to({opacity: 0}, 300).easing(Easing.Quadratic.In), 7900)
	// Prompt text caret
	.add(new Tween(promptTextCaret).to({opacity: 1}, 100).easing(Easing.Quadratic.Out), 3200)
	.add(new Tween(promptTextCaret).to({opacity: 1}, 1850), 3300)
	.add(new Tween(promptTextCaret).to({x: 242.504}, 450), 3450)
	.add(new Tween(promptTextCaret).to({x: 242.504}, 60), 3900)
	.add(new Tween(promptTextCaret).to({x: 303.632}, 420), 3960)
	.add(new Tween(promptTextCaret).to({x: 303.632}, 60), 4380)
	.add(new Tween(promptTextCaret).to({x: 360.232}, 360), 4440)
	.add(new Tween(promptTextCaret).to({x: 360.232}, 45), 4800)
	.add(new Tween(promptTextCaret).to({x: 387.4}, 105), 4845)
	.add(new Tween(promptTextCaret).to({opacity: 0}, 1), 5150)
	.add(new Tween(promptTextCaret).to({opacity: 0}, 249), 5151)
	.add(new Tween(promptTextCaret).to({opacity: 1}, 1), 5400)
	.add(new Tween(promptTextCaret).to({opacity: 1}, 249), 5401)
	.add(new Tween(promptTextCaret).to({opacity: 0}, 1), 5650)
	.add(new Tween(promptTextCaret).to({opacity: 0}, 249), 5651)
	.add(new Tween(promptTextCaret).to({opacity: 1}, 1), 5900)
	.add(new Tween(promptTextCaret).to({opacity: 1}, 249), 5901)
	.add(new Tween(promptTextCaret).to({opacity: 0}, 1), 6150)
	// Prompt text cover
	.add(new Tween(promptTextCover).to({opacity: 1}, 1), 3440)
	.add(new Tween(promptTextCover).to({opacity: 1}, 1559), 3441)
	.add(new Tween(promptTextCover).to({x: 354.704}, 450), 3450)
	.add(new Tween(promptTextCover).to({x: 354.704}, 60), 3900)
	.add(new Tween(promptTextCover).to({x: 415.832}, 420), 3960)
	.add(new Tween(promptTextCover).to({x: 415.832}, 60), 4380)
	.add(new Tween(promptTextCover).to({x: 472.432}, 360), 4440)
	.add(new Tween(promptTextCover).to({x: 472.432}, 45), 4800)
	.add(new Tween(promptTextCover).to({x: 499.6}, 105), 4845)
	.add(new Tween(promptTextCover).to({opacity: 0}, 1), 5000)
	// Prompt text
	.add(new Tween(promptText).to({opacity: 1}, 1), 3450)
	.add(new Tween(promptText).to({opacity: 1}, 2699), 3451)
	.add(new Tween(promptText).to({x: 172.15, y: 44, scale: 0.8}, 500).easing(Easing.Cubic.InOut), 6150)
	.add(new Tween(promptText).to({opacity: 0.75}, 500).easing(Easing.Quadratic.Out), 6150)
	.add(new Tween(promptText).to({opacity: 0.75}, 1250), 6650)
	.add(new Tween(promptText).to({opacity: 0}, 300).easing(Easing.Quadratic.In), 7900)
	// Prompt spark
	.add(new Tween(promptSpark).to({scale: 1}, 350).easing(Easing.Back.Out), 3100)
	.add(new Tween(promptSpark).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3100)
	.add(new Tween(promptSpark).to({opacity: 1}, 2870), 3280)
	.add(new Tween(promptSpark).to({scale: 1}, 2700), 3450)
	.add(new Tween(promptSpark).to({x: 179.2, y: 44, scale: 0.8}, 500).easing(Easing.Cubic.InOut), 6150)
	.add(new Tween(promptSpark).to({opacity: 0.75}, 500).easing(Easing.Quadratic.Out), 6150)
	.add(new Tween(promptSpark).to({opacity: 0.75}, 1250), 6650)
	.add(new Tween(promptSpark).to({opacity: 0}, 300).easing(Easing.Quadratic.In), 7900)
	// Prompt
	.add(new Tween(prompt).to({y: 180}, 600).easing(Easing.Cubic.Out), 2800)
	.add(new Tween(prompt).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2800)
	.add(new Tween(prompt).to({opacity: 1}, 3050), 3100)
	.add(new Tween(prompt).to({y: 180}, 2750), 3400)
	.add(new Tween(prompt).to({x: 320, y: 44, scale: 0.8}, 500).easing(Easing.Cubic.InOut), 6150)
	.add(new Tween(prompt).to({opacity: 0.75}, 500).easing(Easing.Quadratic.Out), 6150)
	.add(new Tween(prompt).to({opacity: 0.75}, 1250), 6650)
	.add(new Tween(prompt).to({opacity: 0}, 300).easing(Easing.Quadratic.In), 7900)
	// Prompt edge
	.add(new Tween(promptEdge).to({y: 180}, 600).easing(Easing.Cubic.Out), 2800)
	.add(new Tween(promptEdge).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2800)
	.add(new Tween(promptEdge).to({opacity: 1}, 3050), 3100)
	.add(new Tween(promptEdge).to({y: 180}, 2750), 3400)
	.add(new Tween(promptEdge).to({x: 320, y: 44, scale: 0.8}, 500).easing(Easing.Cubic.InOut), 6150)
	.add(new Tween(promptEdge).to({opacity: 0.5}, 500).easing(Easing.Quadratic.Out), 6150)
	.add(new Tween(promptEdge).to({opacity: 0.5}, 1250), 6650)
	.add(new Tween(promptEdge).to({opacity: 0}, 300).easing(Easing.Quadratic.In), 7900)
	// Tagline
	.add(new Tween(tagline).to({y: 258}, 500).easing(Easing.Cubic.Out), 1150)
	.add(new Tween(tagline).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1150)
	.add(new Tween(tagline).to({opacity: 1}, 1100), 1450)
	.add(new Tween(tagline).to({y: 258}, 900), 1650)
	.add(new Tween(tagline).to({y: 234}, 300).easing(Easing.Cubic.In), 2550)
	.add(new Tween(tagline).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2550)
	// Name
	.add(new Tween(name).to({y: 232}, 500).easing(Easing.Cubic.Out), 950)
	.add(new Tween(name).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 950)
	.add(new Tween(name).to({opacity: 1}, 1300), 1250)
	.add(new Tween(name).to({y: 232}, 1100), 1450)
	.add(new Tween(name).to({y: 208}, 300).easing(Easing.Cubic.In), 2550)
	.add(new Tween(name).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2550)
	// Mark core
	.add(new Tween(markCore).to({scale: 1}, 500).easing(Easing.Back.Out), 250)
	.add(new Tween(markCore).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 250)
	.add(new Tween(markCore).to({opacity: 1}, 2120), 430)
	.add(new Tween(markCore).to({y: 126}, 300).easing(Easing.Cubic.In), 2550)
	.add(new Tween(markCore).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2550)
	// Mark ray 12
	.add(new Tween(markRay12).to({x: 300, y: 115.359, scale: 1}, 600).easing(Easing.Back.Out), 685)
	.add(new Tween(markRay12).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 685)
	.add(new Tween(markRay12).to({opacity: 1}, 1830), 835)
	.add(new Tween(markRay12).to({y: 115.359}, 1380), 1285)
	.add(new Tween(markRay12).to({scale: 1}, 100), 1285)
	.add(new Tween(markRay12).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1385)
	.add(new Tween(markRay12).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1610)
	.add(new Tween(markRay12).to({y: 85.359}, 185).easing(Easing.Cubic.In), 2665)
	.add(new Tween(markRay12).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2665)
	// Mark ray 11
	.add(new Tween(markRay11).to({x: 285.359, y: 130, scale: 1}, 600).easing(Easing.Back.Out), 650)
	.add(new Tween(markRay11).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 650)
	.add(new Tween(markRay11).to({opacity: 1}, 1850), 800)
	.add(new Tween(markRay11).to({y: 130}, 1400), 1250)
	.add(new Tween(markRay11).to({scale: 1}, 100), 1250)
	.add(new Tween(markRay11).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1350)
	.add(new Tween(markRay11).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1575)
	.add(new Tween(markRay11).to({y: 100}, 200).easing(Easing.Cubic.In), 2650)
	.add(new Tween(markRay11).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2650)
	// Mark ray 10
	.add(new Tween(markRay10).to({x: 280, y: 150, scale: 1}, 600).easing(Easing.Back.Out), 615)
	.add(new Tween(markRay10).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 615)
	.add(new Tween(markRay10).to({opacity: 1}, 1870), 765)
	.add(new Tween(markRay10).to({y: 150}, 1420), 1215)
	.add(new Tween(markRay10).to({scale: 1}, 100), 1215)
	.add(new Tween(markRay10).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1315)
	.add(new Tween(markRay10).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1540)
	.add(new Tween(markRay10).to({y: 120}, 215).easing(Easing.Cubic.In), 2635)
	.add(new Tween(markRay10).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2635)
	// Mark ray 9
	.add(new Tween(markRay9).to({x: 285.359, y: 170, scale: 1}, 600).easing(Easing.Back.Out), 580)
	.add(new Tween(markRay9).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 580)
	.add(new Tween(markRay9).to({opacity: 1}, 1890), 730)
	.add(new Tween(markRay9).to({y: 170}, 1440), 1180)
	.add(new Tween(markRay9).to({scale: 1}, 100), 1180)
	.add(new Tween(markRay9).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1280)
	.add(new Tween(markRay9).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1505)
	.add(new Tween(markRay9).to({y: 140}, 230).easing(Easing.Cubic.In), 2620)
	.add(new Tween(markRay9).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2620)
	// Mark ray 8
	.add(new Tween(markRay8).to({x: 300, y: 184.641, scale: 1}, 600).easing(Easing.Back.Out), 545)
	.add(new Tween(markRay8).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 545)
	.add(new Tween(markRay8).to({opacity: 1}, 1910), 695)
	.add(new Tween(markRay8).to({y: 184.641}, 1460), 1145)
	.add(new Tween(markRay8).to({scale: 1}, 100), 1145)
	.add(new Tween(markRay8).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1245)
	.add(new Tween(markRay8).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1470)
	.add(new Tween(markRay8).to({y: 154.641}, 245).easing(Easing.Cubic.In), 2605)
	.add(new Tween(markRay8).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2605)
	// Mark ray 7
	.add(new Tween(markRay7).to({x: 320, y: 190, scale: 1}, 600).easing(Easing.Back.Out), 510)
	.add(new Tween(markRay7).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 510)
	.add(new Tween(markRay7).to({opacity: 1}, 1930), 660)
	.add(new Tween(markRay7).to({y: 190}, 1480), 1110)
	.add(new Tween(markRay7).to({scale: 1}, 100), 1110)
	.add(new Tween(markRay7).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1210)
	.add(new Tween(markRay7).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1435)
	.add(new Tween(markRay7).to({y: 160}, 260).easing(Easing.Cubic.In), 2590)
	.add(new Tween(markRay7).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2590)
	// Mark ray 6
	.add(new Tween(markRay6).to({x: 340, y: 184.641, scale: 1}, 600).easing(Easing.Back.Out), 475)
	.add(new Tween(markRay6).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 475)
	.add(new Tween(markRay6).to({opacity: 1}, 1950), 625)
	.add(new Tween(markRay6).to({y: 184.641}, 1500), 1075)
	.add(new Tween(markRay6).to({scale: 1}, 100), 1075)
	.add(new Tween(markRay6).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1175)
	.add(new Tween(markRay6).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1400)
	.add(new Tween(markRay6).to({y: 154.641}, 275).easing(Easing.Cubic.In), 2575)
	.add(new Tween(markRay6).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2575)
	// Mark ray 5
	.add(new Tween(markRay5).to({x: 354.641, y: 170, scale: 1}, 600).easing(Easing.Back.Out), 440)
	.add(new Tween(markRay5).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 440)
	.add(new Tween(markRay5).to({opacity: 1}, 1970), 590)
	.add(new Tween(markRay5).to({y: 170}, 1520), 1040)
	.add(new Tween(markRay5).to({scale: 1}, 100), 1040)
	.add(new Tween(markRay5).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1140)
	.add(new Tween(markRay5).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1365)
	.add(new Tween(markRay5).to({y: 140}, 290).easing(Easing.Cubic.In), 2560)
	.add(new Tween(markRay5).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2560)
	// Mark ray 4
	.add(new Tween(markRay4).to({x: 360, y: 150, scale: 1}, 600).easing(Easing.Back.Out), 405)
	.add(new Tween(markRay4).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 405)
	.add(new Tween(markRay4).to({opacity: 1}, 1990), 555)
	.add(new Tween(markRay4).to({y: 150}, 1540), 1005)
	.add(new Tween(markRay4).to({scale: 1}, 100), 1005)
	.add(new Tween(markRay4).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1105)
	.add(new Tween(markRay4).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1330)
	.add(new Tween(markRay4).to({y: 120}, 305).easing(Easing.Cubic.In), 2545)
	.add(new Tween(markRay4).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2545)
	// Mark ray 3
	.add(new Tween(markRay3).to({x: 354.641, y: 130, scale: 1}, 600).easing(Easing.Back.Out), 370)
	.add(new Tween(markRay3).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 370)
	.add(new Tween(markRay3).to({opacity: 1}, 2010), 520)
	.add(new Tween(markRay3).to({y: 130}, 1560), 970)
	.add(new Tween(markRay3).to({scale: 1}, 100), 970)
	.add(new Tween(markRay3).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1070)
	.add(new Tween(markRay3).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1295)
	.add(new Tween(markRay3).to({y: 100}, 320).easing(Easing.Cubic.In), 2530)
	.add(new Tween(markRay3).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2530)
	// Mark ray 2
	.add(new Tween(markRay2).to({x: 340, y: 115.359, scale: 1}, 600).easing(Easing.Back.Out), 335)
	.add(new Tween(markRay2).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 335)
	.add(new Tween(markRay2).to({opacity: 1}, 2030), 485)
	.add(new Tween(markRay2).to({y: 115.359}, 1580), 935)
	.add(new Tween(markRay2).to({scale: 1}, 100), 935)
	.add(new Tween(markRay2).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1035)
	.add(new Tween(markRay2).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1260)
	.add(new Tween(markRay2).to({y: 85.359}, 335).easing(Easing.Cubic.In), 2515)
	.add(new Tween(markRay2).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2515)
	// Mark ray 1
	.add(new Tween(markRay1).to({x: 320, y: 110, scale: 1}, 600).easing(Easing.Back.Out), 300)
	.add(new Tween(markRay1).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 300)
	.add(new Tween(markRay1).to({opacity: 1}, 2050), 450)
	.add(new Tween(markRay1).to({y: 110}, 1600), 900)
	.add(new Tween(markRay1).to({scale: 1}, 100), 900)
	.add(new Tween(markRay1).to({scale: 1.28}, 225).easing(Easing.Sinusoidal.InOut), 1000)
	.add(new Tween(markRay1).to({scale: 1}, 275).easing(Easing.Sinusoidal.InOut), 1225)
	.add(new Tween(markRay1).to({y: 80}, 350).easing(Easing.Cubic.In), 2500)
	.add(new Tween(markRay1).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 2500)
	// Glow ember 9
	.add(new Tween(glowEmber9).to({opacity: 0.05}, 1200).easing(Easing.Quadratic.Out), 420)
	.add(new Tween(glowEmber9).to({x: 200, y: 90}, 7600).easing(Easing.Sinusoidal.InOut), 760)
	.add(new Tween(glowEmber9).to({opacity: 0.05}, 13080), 1620)
	.add(new Tween(glowEmber9).to({x: 330, y: 330}, 6940).easing(Easing.Sinusoidal.InOut), 8360)
	.add(new Tween(glowEmber9).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow ember 8
	.add(new Tween(glowEmber8).to({opacity: 0.047}, 1200).easing(Easing.Quadratic.Out), 380)
	.add(new Tween(glowEmber8).to({x: 200, y: 90}, 7600).easing(Easing.Sinusoidal.InOut), 690)
	.add(new Tween(glowEmber8).to({opacity: 0.047}, 13120), 1580)
	.add(new Tween(glowEmber8).to({x: 330, y: 330}, 7010).easing(Easing.Sinusoidal.InOut), 8290)
	.add(new Tween(glowEmber8).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow ember 7
	.add(new Tween(glowEmber7).to({opacity: 0.044}, 1200).easing(Easing.Quadratic.Out), 340)
	.add(new Tween(glowEmber7).to({x: 200, y: 90}, 7600).easing(Easing.Sinusoidal.InOut), 620)
	.add(new Tween(glowEmber7).to({opacity: 0.044}, 13160), 1540)
	.add(new Tween(glowEmber7).to({x: 330, y: 330}, 7080).easing(Easing.Sinusoidal.InOut), 8220)
	.add(new Tween(glowEmber7).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow ember 6
	.add(new Tween(glowEmber6).to({opacity: 0.041}, 1200).easing(Easing.Quadratic.Out), 300)
	.add(new Tween(glowEmber6).to({x: 200, y: 90}, 7600).easing(Easing.Sinusoidal.InOut), 550)
	.add(new Tween(glowEmber6).to({opacity: 0.041}, 13200), 1500)
	.add(new Tween(glowEmber6).to({x: 330, y: 330}, 7150).easing(Easing.Sinusoidal.InOut), 8150)
	.add(new Tween(glowEmber6).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow ember 5
	.add(new Tween(glowEmber5).to({opacity: 0.038}, 1200).easing(Easing.Quadratic.Out), 260)
	.add(new Tween(glowEmber5).to({x: 200, y: 90}, 7600).easing(Easing.Sinusoidal.InOut), 480)
	.add(new Tween(glowEmber5).to({opacity: 0.038}, 13240), 1460)
	.add(new Tween(glowEmber5).to({x: 330, y: 330}, 7220).easing(Easing.Sinusoidal.InOut), 8080)
	.add(new Tween(glowEmber5).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow ember 4
	.add(new Tween(glowEmber4).to({opacity: 0.035}, 1200).easing(Easing.Quadratic.Out), 220)
	.add(new Tween(glowEmber4).to({x: 200, y: 90}, 7600).easing(Easing.Sinusoidal.InOut), 410)
	.add(new Tween(glowEmber4).to({opacity: 0.035}, 13280), 1420)
	.add(new Tween(glowEmber4).to({x: 330, y: 330}, 7290).easing(Easing.Sinusoidal.InOut), 8010)
	.add(new Tween(glowEmber4).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow ember 3
	.add(new Tween(glowEmber3).to({opacity: 0.032}, 1200).easing(Easing.Quadratic.Out), 180)
	.add(new Tween(glowEmber3).to({x: 200, y: 90}, 7600).easing(Easing.Sinusoidal.InOut), 340)
	.add(new Tween(glowEmber3).to({opacity: 0.032}, 13320), 1380)
	.add(new Tween(glowEmber3).to({x: 330, y: 330}, 7360).easing(Easing.Sinusoidal.InOut), 7940)
	.add(new Tween(glowEmber3).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow ember 2
	.add(new Tween(glowEmber2).to({opacity: 0.029}, 1200).easing(Easing.Quadratic.Out), 140)
	.add(new Tween(glowEmber2).to({x: 200, y: 90}, 7600).easing(Easing.Sinusoidal.InOut), 270)
	.add(new Tween(glowEmber2).to({opacity: 0.029}, 13360), 1340)
	.add(new Tween(glowEmber2).to({x: 330, y: 330}, 7430).easing(Easing.Sinusoidal.InOut), 7870)
	.add(new Tween(glowEmber2).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow ember 1
	.add(new Tween(glowEmber1).to({opacity: 0.026}, 1200).easing(Easing.Quadratic.Out), 100)
	.add(new Tween(glowEmber1).to({x: 200, y: 90}, 7600).easing(Easing.Sinusoidal.InOut), 200)
	.add(new Tween(glowEmber1).to({opacity: 0.026}, 13400), 1300)
	.add(new Tween(glowEmber1).to({x: 330, y: 330}, 7500).easing(Easing.Sinusoidal.InOut), 7800)
	.add(new Tween(glowEmber1).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow orange 9
	.add(new Tween(glowOrange9).to({opacity: 0.05}, 1200).easing(Easing.Quadratic.Out), 420)
	.add(new Tween(glowOrange9).to({x: 330, y: 250}, 7600).easing(Easing.Sinusoidal.InOut), 760)
	.add(new Tween(glowOrange9).to({opacity: 0.05}, 13080), 1620)
	.add(new Tween(glowOrange9).to({x: 470, y: 110}, 6940).easing(Easing.Sinusoidal.InOut), 8360)
	.add(new Tween(glowOrange9).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow orange 8
	.add(new Tween(glowOrange8).to({opacity: 0.047}, 1200).easing(Easing.Quadratic.Out), 380)
	.add(new Tween(glowOrange8).to({x: 330, y: 250}, 7600).easing(Easing.Sinusoidal.InOut), 690)
	.add(new Tween(glowOrange8).to({opacity: 0.047}, 13120), 1580)
	.add(new Tween(glowOrange8).to({x: 470, y: 110}, 7010).easing(Easing.Sinusoidal.InOut), 8290)
	.add(new Tween(glowOrange8).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow orange 7
	.add(new Tween(glowOrange7).to({opacity: 0.044}, 1200).easing(Easing.Quadratic.Out), 340)
	.add(new Tween(glowOrange7).to({x: 330, y: 250}, 7600).easing(Easing.Sinusoidal.InOut), 620)
	.add(new Tween(glowOrange7).to({opacity: 0.044}, 13160), 1540)
	.add(new Tween(glowOrange7).to({x: 470, y: 110}, 7080).easing(Easing.Sinusoidal.InOut), 8220)
	.add(new Tween(glowOrange7).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow orange 6
	.add(new Tween(glowOrange6).to({opacity: 0.041}, 1200).easing(Easing.Quadratic.Out), 300)
	.add(new Tween(glowOrange6).to({x: 330, y: 250}, 7600).easing(Easing.Sinusoidal.InOut), 550)
	.add(new Tween(glowOrange6).to({opacity: 0.041}, 13200), 1500)
	.add(new Tween(glowOrange6).to({x: 470, y: 110}, 7150).easing(Easing.Sinusoidal.InOut), 8150)
	.add(new Tween(glowOrange6).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow orange 5
	.add(new Tween(glowOrange5).to({opacity: 0.038}, 1200).easing(Easing.Quadratic.Out), 260)
	.add(new Tween(glowOrange5).to({x: 330, y: 250}, 7600).easing(Easing.Sinusoidal.InOut), 480)
	.add(new Tween(glowOrange5).to({opacity: 0.038}, 13240), 1460)
	.add(new Tween(glowOrange5).to({x: 470, y: 110}, 7220).easing(Easing.Sinusoidal.InOut), 8080)
	.add(new Tween(glowOrange5).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow orange 4
	.add(new Tween(glowOrange4).to({opacity: 0.035}, 1200).easing(Easing.Quadratic.Out), 220)
	.add(new Tween(glowOrange4).to({x: 330, y: 250}, 7600).easing(Easing.Sinusoidal.InOut), 410)
	.add(new Tween(glowOrange4).to({opacity: 0.035}, 13280), 1420)
	.add(new Tween(glowOrange4).to({x: 470, y: 110}, 7290).easing(Easing.Sinusoidal.InOut), 8010)
	.add(new Tween(glowOrange4).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow orange 3
	.add(new Tween(glowOrange3).to({opacity: 0.032}, 1200).easing(Easing.Quadratic.Out), 180)
	.add(new Tween(glowOrange3).to({x: 330, y: 250}, 7600).easing(Easing.Sinusoidal.InOut), 340)
	.add(new Tween(glowOrange3).to({opacity: 0.032}, 13320), 1380)
	.add(new Tween(glowOrange3).to({x: 470, y: 110}, 7360).easing(Easing.Sinusoidal.InOut), 7940)
	.add(new Tween(glowOrange3).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow orange 2
	.add(new Tween(glowOrange2).to({opacity: 0.029}, 1200).easing(Easing.Quadratic.Out), 140)
	.add(new Tween(glowOrange2).to({x: 330, y: 250}, 7600).easing(Easing.Sinusoidal.InOut), 270)
	.add(new Tween(glowOrange2).to({opacity: 0.029}, 13360), 1340)
	.add(new Tween(glowOrange2).to({x: 470, y: 110}, 7430).easing(Easing.Sinusoidal.InOut), 7870)
	.add(new Tween(glowOrange2).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow orange 1
	.add(new Tween(glowOrange1).to({opacity: 0.026}, 1200).easing(Easing.Quadratic.Out), 100)
	.add(new Tween(glowOrange1).to({x: 330, y: 250}, 7600).easing(Easing.Sinusoidal.InOut), 200)
	.add(new Tween(glowOrange1).to({opacity: 0.026}, 13400), 1300)
	.add(new Tween(glowOrange1).to({x: 470, y: 110}, 7500).easing(Easing.Sinusoidal.InOut), 7800)
	.add(new Tween(glowOrange1).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow amber 9
	.add(new Tween(glowAmber9).to({opacity: 0.05}, 1200).easing(Easing.Quadratic.Out), 420)
	.add(new Tween(glowAmber9).to({x: 420, y: 130}, 7600).easing(Easing.Sinusoidal.InOut), 760)
	.add(new Tween(glowAmber9).to({opacity: 0.05}, 13080), 1620)
	.add(new Tween(glowAmber9).to({x: 150, y: 300}, 6940).easing(Easing.Sinusoidal.InOut), 8360)
	.add(new Tween(glowAmber9).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow amber 8
	.add(new Tween(glowAmber8).to({opacity: 0.047}, 1200).easing(Easing.Quadratic.Out), 380)
	.add(new Tween(glowAmber8).to({x: 420, y: 130}, 7600).easing(Easing.Sinusoidal.InOut), 690)
	.add(new Tween(glowAmber8).to({opacity: 0.047}, 13120), 1580)
	.add(new Tween(glowAmber8).to({x: 150, y: 300}, 7010).easing(Easing.Sinusoidal.InOut), 8290)
	.add(new Tween(glowAmber8).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow amber 7
	.add(new Tween(glowAmber7).to({opacity: 0.044}, 1200).easing(Easing.Quadratic.Out), 340)
	.add(new Tween(glowAmber7).to({x: 420, y: 130}, 7600).easing(Easing.Sinusoidal.InOut), 620)
	.add(new Tween(glowAmber7).to({opacity: 0.044}, 13160), 1540)
	.add(new Tween(glowAmber7).to({x: 150, y: 300}, 7080).easing(Easing.Sinusoidal.InOut), 8220)
	.add(new Tween(glowAmber7).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow amber 6
	.add(new Tween(glowAmber6).to({opacity: 0.041}, 1200).easing(Easing.Quadratic.Out), 300)
	.add(new Tween(glowAmber6).to({x: 420, y: 130}, 7600).easing(Easing.Sinusoidal.InOut), 550)
	.add(new Tween(glowAmber6).to({opacity: 0.041}, 13200), 1500)
	.add(new Tween(glowAmber6).to({x: 150, y: 300}, 7150).easing(Easing.Sinusoidal.InOut), 8150)
	.add(new Tween(glowAmber6).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow amber 5
	.add(new Tween(glowAmber5).to({opacity: 0.038}, 1200).easing(Easing.Quadratic.Out), 260)
	.add(new Tween(glowAmber5).to({x: 420, y: 130}, 7600).easing(Easing.Sinusoidal.InOut), 480)
	.add(new Tween(glowAmber5).to({opacity: 0.038}, 13240), 1460)
	.add(new Tween(glowAmber5).to({x: 150, y: 300}, 7220).easing(Easing.Sinusoidal.InOut), 8080)
	.add(new Tween(glowAmber5).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow amber 4
	.add(new Tween(glowAmber4).to({opacity: 0.035}, 1200).easing(Easing.Quadratic.Out), 220)
	.add(new Tween(glowAmber4).to({x: 420, y: 130}, 7600).easing(Easing.Sinusoidal.InOut), 410)
	.add(new Tween(glowAmber4).to({opacity: 0.035}, 13280), 1420)
	.add(new Tween(glowAmber4).to({x: 150, y: 300}, 7290).easing(Easing.Sinusoidal.InOut), 8010)
	.add(new Tween(glowAmber4).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow amber 3
	.add(new Tween(glowAmber3).to({opacity: 0.032}, 1200).easing(Easing.Quadratic.Out), 180)
	.add(new Tween(glowAmber3).to({x: 420, y: 130}, 7600).easing(Easing.Sinusoidal.InOut), 340)
	.add(new Tween(glowAmber3).to({opacity: 0.032}, 13320), 1380)
	.add(new Tween(glowAmber3).to({x: 150, y: 300}, 7360).easing(Easing.Sinusoidal.InOut), 7940)
	.add(new Tween(glowAmber3).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow amber 2
	.add(new Tween(glowAmber2).to({opacity: 0.029}, 1200).easing(Easing.Quadratic.Out), 140)
	.add(new Tween(glowAmber2).to({x: 420, y: 130}, 7600).easing(Easing.Sinusoidal.InOut), 270)
	.add(new Tween(glowAmber2).to({opacity: 0.029}, 13360), 1340)
	.add(new Tween(glowAmber2).to({x: 150, y: 300}, 7430).easing(Easing.Sinusoidal.InOut), 7870)
	.add(new Tween(glowAmber2).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
	// Glow amber 1
	.add(new Tween(glowAmber1).to({opacity: 0.026}, 1200).easing(Easing.Quadratic.Out), 100)
	.add(new Tween(glowAmber1).to({x: 420, y: 130}, 7600).easing(Easing.Sinusoidal.InOut), 200)
	.add(new Tween(glowAmber1).to({opacity: 0.026}, 13400), 1300)
	.add(new Tween(glowAmber1).to({x: 150, y: 300}, 7500).easing(Easing.Sinusoidal.InOut), 7800)
	.add(new Tween(glowAmber1).to({opacity: 0}, 600).easing(Easing.Quadratic.In), 14700)
