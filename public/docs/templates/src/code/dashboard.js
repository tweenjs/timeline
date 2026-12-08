// Dashboard: numbers that count, bars, a line and a pointer.
// A template for the tween.js timeline editor: it comes in a templates pack (File › Import templates).

import {Easing, cubicBezier, Timeline, Tween} from '@tweenjs/tween.js'

const navClick2 = {
	name: 'Nav click 2',
	shape: 'circle',
	color: '#5b8cff',
	width: 30,
	height: 30,
	x: 86,
	y: 142,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const navClick1 = {
	name: 'Nav click 1',
	shape: 'circle',
	color: '#5b8cff',
	width: 30,
	height: 30,
	x: 86,
	y: 112,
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
	x: 300,
	y: 340,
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
	x: 300,
	y: 340,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const messageText = {
	name: 'Message text',
	shape: 'text',
	color: '#0e1014',
	width: 80,
	height: 11,
	text: 'Report exported',
	x: 386,
	y: 380,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const messageDot = {
	name: 'Message dot',
	shape: 'circle',
	color: '#34d6a0',
	width: 10,
	height: 10,
	x: 300,
	y: 380,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const message = {
	name: 'Message',
	shape: 'rect',
	color: '#eceef4',
	width: 196,
	height: 36,
	radius: 12,
	x: 380,
	y: 380,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const reader11k = {
	name: 'Reader $11k',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 9,
	text: '$11k',
	x: 408,
	y: 264,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const reader79k = {
	name: 'Reader $7.9k',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 9,
	text: '$7.9k',
	x: 408,
	y: 264,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const reader46k = {
	name: 'Reader $4.6k',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 9,
	text: '$4.6k',
	x: 408,
	y: 264,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const reader21k = {
	name: 'Reader $2.1k',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 9,
	text: '$2.1k',
	x: 408,
	y: 264,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const readerCard = {
	name: 'Reader card',
	shape: 'rect',
	color: '#1f232c',
	width: 44,
	height: 18,
	x: 408,
	y: 264,
	scale: 0.4,
	rotation: 0,
	opacity: 0,
}
const readerRing = {
	name: 'Reader ring',
	shape: 'circle',
	color: '#34d6a0',
	width: 17,
	height: 17,
	x: 408,
	y: 284,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const reader = {
	name: 'Reader',
	shape: 'circle',
	color: '#eceef4',
	width: 9,
	height: 9,
	x: 408,
	y: 284,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const readerLine = {
	name: 'Reader line',
	shape: 'rect',
	color: '#3a4152',
	width: 1,
	height: 124,
	radius: 0,
	x: 408,
	y: 250,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const linePoint14 = {
	name: 'Line point 14',
	shape: 'circle',
	color: '#eceef4',
	width: 7,
	height: 7,
	x: 605.6,
	y: 198,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint13 = {
	name: 'Line point 13',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 590.4,
	y: 218,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint12 = {
	name: 'Line point 12',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 575.2,
	y: 210,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint11 = {
	name: 'Line point 11',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 560,
	y: 232,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint10 = {
	name: 'Line point 10',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 544.8,
	y: 226,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint9 = {
	name: 'Line point 9',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 529.6,
	y: 242,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint8 = {
	name: 'Line point 8',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 514.4,
	y: 236,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint7 = {
	name: 'Line point 7',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 499.2,
	y: 254,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint6 = {
	name: 'Line point 6',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 484,
	y: 248,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint5 = {
	name: 'Line point 5',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 468.8,
	y: 266,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint4 = {
	name: 'Line point 4',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 453.6,
	y: 260,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint3 = {
	name: 'Line point 3',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 438.4,
	y: 278,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint2 = {
	name: 'Line point 2',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 423.2,
	y: 272,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const linePoint1 = {
	name: 'Line point 1',
	shape: 'circle',
	color: '#34d6a0',
	width: 5,
	height: 5,
	x: 408,
	y: 284,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const lineStroke13 = {
	name: 'Line stroke 13',
	shape: 'rect',
	color: '#34d6a0',
	width: 26.121,
	height: 2,
	radius: 1,
	x: 598,
	y: 208,
	scale: 0.2,
	rotation: -52.765,
	opacity: 0,
}
const lineStroke12 = {
	name: 'Line stroke 12',
	shape: 'rect',
	color: '#34d6a0',
	width: 18.177,
	height: 2,
	radius: 1,
	x: 582.8,
	y: 214,
	scale: 0.2,
	rotation: 27.759,
	opacity: 0,
}
const lineStroke11 = {
	name: 'Line stroke 11',
	shape: 'rect',
	color: '#34d6a0',
	width: 27.74,
	height: 2,
	radius: 1,
	x: 567.6,
	y: 221,
	scale: 0.2,
	rotation: -55.359,
	opacity: 0,
}
const lineStroke10 = {
	name: 'Line stroke 10',
	shape: 'rect',
	color: '#34d6a0',
	width: 17.341,
	height: 2,
	radius: 1,
	x: 552.4,
	y: 229,
	scale: 0.2,
	rotation: 21.541,
	opacity: 0,
}
const lineStroke9 = {
	name: 'Line stroke 9',
	shape: 'rect',
	color: '#34d6a0',
	width: 23.069,
	height: 2,
	radius: 1,
	x: 537.2,
	y: 234,
	scale: 0.2,
	rotation: -46.469,
	opacity: 0,
}
const lineStroke8 = {
	name: 'Line stroke 8',
	shape: 'rect',
	color: '#34d6a0',
	width: 17.341,
	height: 2,
	radius: 1,
	x: 522,
	y: 239,
	scale: 0.2,
	rotation: 21.541,
	opacity: 0,
}
const lineStroke7 = {
	name: 'Line stroke 7',
	shape: 'rect',
	color: '#34d6a0',
	width: 24.559,
	height: 2,
	radius: 1,
	x: 506.8,
	y: 245,
	scale: 0.2,
	rotation: -49.821,
	opacity: 0,
}
const lineStroke6 = {
	name: 'Line stroke 6',
	shape: 'rect',
	color: '#34d6a0',
	width: 17.341,
	height: 2,
	radius: 1,
	x: 491.6,
	y: 251,
	scale: 0.2,
	rotation: 21.541,
	opacity: 0,
}
const lineStroke5 = {
	name: 'Line stroke 5',
	shape: 'rect',
	color: '#34d6a0',
	width: 24.559,
	height: 2,
	radius: 1,
	x: 476.4,
	y: 257,
	scale: 0.2,
	rotation: -49.821,
	opacity: 0,
}
const lineStroke4 = {
	name: 'Line stroke 4',
	shape: 'rect',
	color: '#34d6a0',
	width: 17.341,
	height: 2,
	radius: 1,
	x: 461.2,
	y: 263,
	scale: 0.2,
	rotation: 21.541,
	opacity: 0,
}
const lineStroke3 = {
	name: 'Line stroke 3',
	shape: 'rect',
	color: '#34d6a0',
	width: 24.559,
	height: 2,
	radius: 1,
	x: 446,
	y: 269,
	scale: 0.2,
	rotation: -49.821,
	opacity: 0,
}
const lineStroke2 = {
	name: 'Line stroke 2',
	shape: 'rect',
	color: '#34d6a0',
	width: 17.341,
	height: 2,
	radius: 1,
	x: 430.8,
	y: 275,
	scale: 0.2,
	rotation: 21.541,
	opacity: 0,
}
const lineStroke1 = {
	name: 'Line stroke 1',
	shape: 'rect',
	color: '#34d6a0',
	width: 20.366,
	height: 2,
	radius: 1,
	x: 415.6,
	y: 278,
	scale: 0.2,
	rotation: -38.29,
	opacity: 0,
}
const lineRule3 = {
	name: 'Line rule 3',
	shape: 'rect',
	color: '#232833',
	width: 204,
	height: 1,
	radius: 0,
	x: 506,
	y: 228,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const lineRule2 = {
	name: 'Line rule 2',
	shape: 'rect',
	color: '#232833',
	width: 204,
	height: 1,
	radius: 0,
	x: 506,
	y: 258,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const lineRule1 = {
	name: 'Line rule 1',
	shape: 'rect',
	color: '#232833',
	width: 204,
	height: 1,
	radius: 0,
	x: 506,
	y: 288,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const lineNote = {
	name: 'Line note',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 8,
	text: 'this month',
	align: 'left',
	x: 404,
	y: 188,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const lineName = {
	name: 'Line name',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 10,
	text: 'Revenue',
	align: 'left',
	x: 404,
	y: 174,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const lineCard = {
	name: 'Line card',
	shape: 'rect',
	color: '#171a21',
	width: 228,
	height: 190,
	radius: 12,
	x: 506,
	y: 265,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsNote110k = {
	name: 'Bars note 11.0k',
	shape: 'text',
	color: '#0e1014',
	width: 80,
	height: 9,
	text: '11.0k',
	x: 321.8,
	y: 212,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsNote100k = {
	name: 'Bars note 10.0k',
	shape: 'text',
	color: '#0e1014',
	width: 80,
	height: 9,
	text: '10.0k',
	x: 321.8,
	y: 212,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsNoteText = {
	name: 'Bars note text',
	shape: 'text',
	color: '#0e1014',
	width: 80,
	height: 9,
	text: '9.2k',
	x: 321.8,
	y: 212,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const barsNoteCard = {
	name: 'Bars note card',
	shape: 'rect',
	color: '#eceef4',
	width: 40,
	height: 18,
	x: 321.8,
	y: 212,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const barsDayWed = {
	name: 'Bars day Wed',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 7,
	text: 'Wed',
	x: 330.8,
	y: 334,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsDaySun = {
	name: 'Bars day Sun',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 7,
	text: 'Sun',
	x: 276.2,
	y: 334,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsDayThu = {
	name: 'Bars day Thu',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 7,
	text: 'Thu',
	x: 221.6,
	y: 334,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsDayMon = {
	name: 'Bars day Mon',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 7,
	text: 'Mon',
	x: 167,
	y: 334,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsFoot = {
	name: 'Bars foot',
	shape: 'rect',
	color: '#171a21',
	width: 238,
	height: 20,
	radius: 10,
	x: 258,
	y: 330,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsBelow = {
	name: 'Bars below',
	shape: 'rect',
	color: '#0e1014',
	width: 250,
	height: 30,
	radius: 0,
	x: 258,
	y: 355,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const barsFloor = {
	name: 'Bars floor',
	shape: 'rect',
	color: '#171a21',
	width: 238,
	height: 22,
	radius: 0,
	x: 258,
	y: 329,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barLit = {
	name: 'Bar lit',
	shape: 'rect',
	color: '#5b8cff',
	width: 11,
	height: 112,
	radius: 4,
	x: 321.8,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar12 = {
	name: 'Bar 12',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 358.2,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar11 = {
	name: 'Bar 11',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 340,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar10 = {
	name: 'Bar 10',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 321.8,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar9 = {
	name: 'Bar 9',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 303.6,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar8 = {
	name: 'Bar 8',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 285.4,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar7 = {
	name: 'Bar 7',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 267.2,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar6 = {
	name: 'Bar 6',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 249,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar5 = {
	name: 'Bar 5',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 230.8,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar4 = {
	name: 'Bar 4',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 212.6,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar3 = {
	name: 'Bar 3',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 194.4,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar2 = {
	name: 'Bar 2',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 176.2,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const bar1 = {
	name: 'Bar 1',
	shape: 'rect',
	color: '#39445f',
	width: 11,
	height: 112,
	radius: 4,
	x: 158,
	y: 374,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsRule3 = {
	name: 'Bars rule 3',
	shape: 'rect',
	color: '#232833',
	width: 214,
	height: 1,
	radius: 0,
	x: 258,
	y: 228,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsRule2 = {
	name: 'Bars rule 2',
	shape: 'rect',
	color: '#232833',
	width: 214,
	height: 1,
	radius: 0,
	x: 258,
	y: 258,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsRule1 = {
	name: 'Bars rule 1',
	shape: 'rect',
	color: '#232833',
	width: 214,
	height: 1,
	radius: 0,
	x: 258,
	y: 288,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsNote = {
	name: 'Bars note',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 8,
	text: 'thousands',
	align: 'left',
	x: 152,
	y: 188,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsName = {
	name: 'Bars name',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 10,
	text: 'Sessions per day',
	align: 'left',
	x: 152,
	y: 174,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const barsCard = {
	name: 'Bars card',
	shape: 'rect',
	color: '#171a21',
	width: 238,
	height: 190,
	radius: 12,
	x: 258,
	y: 265,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal20 = {
	name: 'Goal 20',
	shape: 'rect',
	color: '#34d6a0',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 616,
	y: 118,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goalTrack20 = {
	name: 'Goal track 20',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 616,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal19 = {
	name: 'Goal 19',
	shape: 'rect',
	color: '#34d6a0',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 611,
	y: 118,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goalTrack19 = {
	name: 'Goal track 19',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 611,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal18 = {
	name: 'Goal 18',
	shape: 'rect',
	color: '#34d6a0',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 606,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack18 = {
	name: 'Goal track 18',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 606,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal17 = {
	name: 'Goal 17',
	shape: 'rect',
	color: '#34d6a0',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 601,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack17 = {
	name: 'Goal track 17',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 601,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal16 = {
	name: 'Goal 16',
	shape: 'rect',
	color: '#34d6a0',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 596,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack16 = {
	name: 'Goal track 16',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 596,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal15 = {
	name: 'Goal 15',
	shape: 'rect',
	color: '#34d6a0',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 591,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack15 = {
	name: 'Goal track 15',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 591,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal14 = {
	name: 'Goal 14',
	shape: 'rect',
	color: '#34d6a0',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 586,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack14 = {
	name: 'Goal track 14',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 586,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal13 = {
	name: 'Goal 13',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 581,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack13 = {
	name: 'Goal track 13',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 581,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal12 = {
	name: 'Goal 12',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 576,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack12 = {
	name: 'Goal track 12',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 576,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal11 = {
	name: 'Goal 11',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 571,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack11 = {
	name: 'Goal track 11',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 571,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal10 = {
	name: 'Goal 10',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 566,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack10 = {
	name: 'Goal track 10',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 566,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal9 = {
	name: 'Goal 9',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 561,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack9 = {
	name: 'Goal track 9',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 561,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal8 = {
	name: 'Goal 8',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 556,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack8 = {
	name: 'Goal track 8',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 556,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal7 = {
	name: 'Goal 7',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 551,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack7 = {
	name: 'Goal track 7',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 551,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal6 = {
	name: 'Goal 6',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 546,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack6 = {
	name: 'Goal track 6',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 546,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal5 = {
	name: 'Goal 5',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 541,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack5 = {
	name: 'Goal track 5',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 541,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal4 = {
	name: 'Goal 4',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 536,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack4 = {
	name: 'Goal track 4',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 536,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal3 = {
	name: 'Goal 3',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 531,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack3 = {
	name: 'Goal track 3',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 531,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal2 = {
	name: 'Goal 2',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 526,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack2 = {
	name: 'Goal track 2',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 526,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal1 = {
	name: 'Goal 1',
	shape: 'rect',
	color: '#5b8cff',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 521,
	y: 118,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const goalTrack1 = {
	name: 'Goal track 1',
	shape: 'rect',
	color: '#2a2f3a',
	width: 3,
	height: 8,
	radius: 1.5,
	x: 521,
	y: 122,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goal32 = {
	name: 'Goal 3',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '90%',
	align: 'left',
	x: 523,
	y: 98,
	scale: 0.8,
	rotation: 0,
	opacity: 0,
}
const goal22 = {
	name: 'Goal 2',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '64%',
	align: 'left',
	x: 523,
	y: 98,
	scale: 0.8,
	rotation: 0,
	opacity: 0,
}
const goal110 = {
	name: 'Goal 1',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '38%',
	align: 'left',
	x: 523,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goalName = {
	name: 'Goal name',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 9,
	text: 'Monthly goal',
	align: 'left',
	x: 523,
	y: 82,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const goalCard = {
	name: 'Goal card',
	shape: 'rect',
	color: '#171a21',
	width: 114,
	height: 70,
	radius: 12,
	x: 568,
	y: 112,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const churn3 = {
	name: 'Churn 3',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '1.8%',
	align: 'left',
	x: 399,
	y: 116,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const churn2 = {
	name: 'Churn 2',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '2.4%',
	align: 'left',
	x: 399,
	y: 116,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const churn1 = {
	name: 'Churn 1',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '2.9%',
	align: 'left',
	x: 399,
	y: 114,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const churnChangeText = {
	name: 'Churn change text',
	shape: 'text',
	color: '#0e1014',
	width: 80,
	height: 8,
	text: '-0.5',
	x: 477,
	y: 74,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const churnChange = {
	name: 'Churn change',
	shape: 'rect',
	color: '#ffb24a',
	width: 36,
	height: 15,
	radius: 7.5,
	x: 477,
	y: 74,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const churnName = {
	name: 'Churn name',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 9,
	text: 'Churn',
	align: 'left',
	x: 399,
	y: 82,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const churnCard = {
	name: 'Churn card',
	shape: 'rect',
	color: '#171a21',
	width: 114,
	height: 70,
	radius: 12,
	x: 444,
	y: 112,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const signUps3 = {
	name: 'Sign-ups 3',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '1,718',
	align: 'left',
	x: 275,
	y: 116,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const signUps2 = {
	name: 'Sign-ups 2',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '1,306',
	align: 'left',
	x: 275,
	y: 116,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const signUps1 = {
	name: 'Sign-ups 1',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '842',
	align: 'left',
	x: 275,
	y: 114,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const signUpsChangeText = {
	name: 'Sign-ups change text',
	shape: 'text',
	color: '#0e1014',
	width: 80,
	height: 8,
	text: '+11%',
	x: 353,
	y: 74,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const signUpsChange = {
	name: 'Sign-ups change',
	shape: 'rect',
	color: '#34d6a0',
	width: 36,
	height: 15,
	radius: 7.5,
	x: 353,
	y: 74,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const signUpsName = {
	name: 'Sign-ups name',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 9,
	text: 'Sign-ups',
	align: 'left',
	x: 275,
	y: 82,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const signUpsCard = {
	name: 'Sign-ups card',
	shape: 'rect',
	color: '#171a21',
	width: 114,
	height: 70,
	radius: 12,
	x: 320,
	y: 112,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const visitors3 = {
	name: 'Visitors 3',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '24.1k',
	align: 'left',
	x: 151,
	y: 116,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const visitors2 = {
	name: 'Visitors 2',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '18.9k',
	align: 'left',
	x: 151,
	y: 116,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const visitors1 = {
	name: 'Visitors 1',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 22,
	text: '12.4k',
	align: 'left',
	x: 151,
	y: 114,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const visitorsChangeText = {
	name: 'Visitors change text',
	shape: 'text',
	color: '#0e1014',
	width: 80,
	height: 8,
	text: '+4.2%',
	x: 229,
	y: 74,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const visitorsChange = {
	name: 'Visitors change',
	shape: 'rect',
	color: '#34d6a0',
	width: 36,
	height: 15,
	radius: 7.5,
	x: 229,
	y: 74,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const visitorsName = {
	name: 'Visitors name',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 9,
	text: 'Visitors',
	align: 'left',
	x: 151,
	y: 82,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const visitorsCard = {
	name: 'Visitors card',
	shape: 'rect',
	color: '#171a21',
	width: 114,
	height: 70,
	radius: 12,
	x: 196,
	y: 112,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const avatarText = {
	name: 'Avatar text',
	shape: 'text',
	color: '#0e1014',
	width: 80,
	height: 11,
	text: 'A',
	x: 606,
	y: 36,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const avatar = {
	name: 'Avatar',
	shape: 'circle',
	color: '#ff6b9d',
	width: 24,
	height: 24,
	x: 606,
	y: 30,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const rangeText = {
	name: 'Range text',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 9,
	text: 'Last 30 days',
	x: 520,
	y: 38,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const range = {
	name: 'Range',
	shape: 'rect',
	color: '#171a21',
	width: 96,
	height: 24,
	radius: 12,
	x: 520,
	y: 38,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const title3 = {
	name: 'Title 3',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 18,
	text: 'Revenue',
	align: 'left',
	x: 154,
	y: 30,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const title2 = {
	name: 'Title 2',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 18,
	text: 'Traffic',
	align: 'left',
	x: 154,
	y: 30,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const title = {
	name: 'Title',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 18,
	text: 'Overview',
	align: 'left',
	x: 140,
	y: 40,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const planMeterEdge = {
	name: 'Plan meter edge',
	shape: 'rect',
	color: '#171a21',
	width: 8,
	height: 10,
	radius: 0,
	x: 16,
	y: 315,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const planMeterMask = {
	name: 'Plan meter mask',
	shape: 'rect',
	color: '#1f232c',
	width: 9,
	height: 10,
	radius: 0,
	x: 24.5,
	y: 315,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const planMeterUsed = {
	name: 'Plan meter used',
	shape: 'rect',
	color: '#34d6a0',
	width: 56,
	height: 4,
	radius: 2,
	x: 1,
	y: 315,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const planMeter = {
	name: 'Plan meter',
	shape: 'rect',
	color: '#2c313c',
	width: 78,
	height: 4,
	radius: 2,
	x: 68,
	y: 315,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const planUse = {
	name: 'Plan use',
	shape: 'text',
	color: '#858a9a',
	width: 80,
	height: 8,
	text: '72% of events',
	align: 'left',
	x: 30,
	y: 310,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const planName = {
	name: 'Plan name',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 10,
	text: 'Pro plan',
	align: 'left',
	x: 30,
	y: 296,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const plan = {
	name: 'Plan',
	shape: 'rect',
	color: '#1f232c',
	width: 96,
	height: 54,
	radius: 10,
	x: 68,
	y: 312,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navSettings = {
	name: 'Nav Settings',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 10,
	text: 'Settings',
	align: 'left',
	x: 46,
	y: 206,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navSettingsIcon = {
	name: 'Nav Settings icon',
	shape: 'rect',
	color: '#5b8cff',
	width: 8,
	height: 8,
	radius: 2.5,
	x: 34,
	y: 206,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navTeams = {
	name: 'Nav Teams',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 10,
	text: 'Teams',
	align: 'left',
	x: 46,
	y: 176,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navTeamsIcon = {
	name: 'Nav Teams icon',
	shape: 'rect',
	color: '#5b8cff',
	width: 8,
	height: 8,
	radius: 2.5,
	x: 34,
	y: 176,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navRevenue = {
	name: 'Nav Revenue',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 10,
	text: 'Revenue',
	align: 'left',
	x: 46,
	y: 146,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navRevenueIcon = {
	name: 'Nav Revenue icon',
	shape: 'rect',
	color: '#5b8cff',
	width: 8,
	height: 8,
	radius: 2.5,
	x: 34,
	y: 146,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navTraffic = {
	name: 'Nav Traffic',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 10,
	text: 'Traffic',
	align: 'left',
	x: 46,
	y: 116,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navTrafficIcon = {
	name: 'Nav Traffic icon',
	shape: 'rect',
	color: '#5b8cff',
	width: 8,
	height: 8,
	radius: 2.5,
	x: 34,
	y: 116,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navOverview = {
	name: 'Nav Overview',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 10,
	text: 'Overview',
	align: 'left',
	x: 46,
	y: 86,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navOverviewIcon = {
	name: 'Nav Overview icon',
	shape: 'rect',
	color: '#5b8cff',
	width: 8,
	height: 8,
	radius: 2.5,
	x: 34,
	y: 86,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const navActive = {
	name: 'Nav active',
	shape: 'rect',
	color: '#1f232c',
	width: 96,
	height: 24,
	radius: 8,
	x: 68,
	y: 78,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const logoName = {
	name: 'Logo name',
	shape: 'text',
	color: '#eceef4',
	width: 80,
	height: 13,
	text: 'pulse',
	align: 'left',
	x: 46,
	y: 42,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const logo = {
	name: 'Logo',
	shape: 'circle',
	color: '#5b8cff',
	width: 18,
	height: 18,
	x: 32,
	y: 34,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const sideBar = {
	name: 'Side bar',
	shape: 'rect',
	color: '#171a21',
	width: 112,
	height: 336,
	radius: 14,
	x: 28,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const ground = {
	name: 'Ground',
	shape: 'rect',
	color: '#0e1014',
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
	navClick2,
	navClick1,
	pointer,
	pointerEdge,
	messageText,
	messageDot,
	message,
	reader11k,
	reader79k,
	reader46k,
	reader21k,
	readerCard,
	readerRing,
	reader,
	readerLine,
	linePoint14,
	linePoint13,
	linePoint12,
	linePoint11,
	linePoint10,
	linePoint9,
	linePoint8,
	linePoint7,
	linePoint6,
	linePoint5,
	linePoint4,
	linePoint3,
	linePoint2,
	linePoint1,
	lineStroke13,
	lineStroke12,
	lineStroke11,
	lineStroke10,
	lineStroke9,
	lineStroke8,
	lineStroke7,
	lineStroke6,
	lineStroke5,
	lineStroke4,
	lineStroke3,
	lineStroke2,
	lineStroke1,
	lineRule3,
	lineRule2,
	lineRule1,
	lineNote,
	lineName,
	lineCard,
	barsNote110k,
	barsNote100k,
	barsNoteText,
	barsNoteCard,
	barsDayWed,
	barsDaySun,
	barsDayThu,
	barsDayMon,
	barsFoot,
	barsBelow,
	barsFloor,
	barLit,
	bar12,
	bar11,
	bar10,
	bar9,
	bar8,
	bar7,
	bar6,
	bar5,
	bar4,
	bar3,
	bar2,
	bar1,
	barsRule3,
	barsRule2,
	barsRule1,
	barsNote,
	barsName,
	barsCard,
	goal20,
	goalTrack20,
	goal19,
	goalTrack19,
	goal18,
	goalTrack18,
	goal17,
	goalTrack17,
	goal16,
	goalTrack16,
	goal15,
	goalTrack15,
	goal14,
	goalTrack14,
	goal13,
	goalTrack13,
	goal12,
	goalTrack12,
	goal11,
	goalTrack11,
	goal10,
	goalTrack10,
	goal9,
	goalTrack9,
	goal8,
	goalTrack8,
	goal7,
	goalTrack7,
	goal6,
	goalTrack6,
	goal5,
	goalTrack5,
	goal4,
	goalTrack4,
	goal3,
	goalTrack3,
	goal2,
	goalTrack2,
	goal1,
	goalTrack1,
	goal32,
	goal22,
	goal110,
	goalName,
	goalCard,
	churn3,
	churn2,
	churn1,
	churnChangeText,
	churnChange,
	churnName,
	churnCard,
	signUps3,
	signUps2,
	signUps1,
	signUpsChangeText,
	signUpsChange,
	signUpsName,
	signUpsCard,
	visitors3,
	visitors2,
	visitors1,
	visitorsChangeText,
	visitorsChange,
	visitorsName,
	visitorsCard,
	avatarText,
	avatar,
	rangeText,
	range,
	title3,
	title2,
	title,
	planMeterEdge,
	planMeterMask,
	planMeterUsed,
	planMeter,
	planUse,
	planName,
	plan,
	navSettings,
	navSettingsIcon,
	navTeams,
	navTeamsIcon,
	navRevenue,
	navRevenueIcon,
	navTraffic,
	navTrafficIcon,
	navOverview,
	navOverviewIcon,
	navActive,
	logoName,
	logo,
	sideBar,
	ground,
]
export const duration = 17200

export const timeline = new Timeline()
	// Nav click 2
	.add(new Tween(navClick2).to({scale: 2.2}, 600).easing(Easing.Cubic.Out), 11700)
	.add(new Tween(navClick2).to({opacity: 0.32}, 1), 11700)
	.add(new Tween(navClick2).to({opacity: 0}, 599).easing(Easing.Quadratic.Out), 11701)
	// Nav click 1
	.add(new Tween(navClick1).to({scale: 2.2}, 600).easing(Easing.Cubic.Out), 6500)
	.add(new Tween(navClick1).to({opacity: 0.32}, 1), 6500)
	.add(new Tween(navClick1).to({opacity: 0}, 599).easing(Easing.Quadratic.Out), 6501)
	// Pointer
	.add(new Tween(pointer).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 5500)
	.add(new Tween(pointer).to({x: 86}, 700).easing(Easing.Cubic.InOut), 5700)
	.add(new Tween(pointer).to({y: 112}, 700).easing(Easing.Quartic.InOut), 5700)
	.add(new Tween(pointer).to({opacity: 1}, 7850), 5750)
	.add(new Tween(pointer).to({x: 86, y: 112}, 750), 6400)
	.add(new Tween(pointer).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 6500)
	.add(new Tween(pointer).to({scale: 1}, 270).easing(Easing.Back.Out), 6590)
	.add(new Tween(pointer).to({scale: 1}, 4840), 6860)
	.add(new Tween(pointer).to({x: 150}, 800).easing(Easing.Cubic.InOut), 7150)
	.add(new Tween(pointer).to({y: 300}, 800).easing(Easing.Quartic.InOut), 7150)
	.add(new Tween(pointer).to({x: 150, y: 300}, 2950), 7950)
	.add(new Tween(pointer).to({x: 86}, 700).easing(Easing.Cubic.InOut), 10900)
	.add(new Tween(pointer).to({y: 142}, 700).easing(Easing.Quartic.InOut), 10900)
	.add(new Tween(pointer).to({x: 86, y: 142}, 1000), 11600)
	.add(new Tween(pointer).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 11700)
	.add(new Tween(pointer).to({scale: 1}, 270).easing(Easing.Back.Out), 11790)
	.add(new Tween(pointer).to({x: 330}, 800).easing(Easing.Cubic.InOut), 12600)
	.add(new Tween(pointer).to({y: 344}, 800).easing(Easing.Quartic.InOut), 12600)
	.add(new Tween(pointer).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 13600)
	// Pointer edge
	.add(new Tween(pointerEdge).to({opacity: 0.9}, 250).easing(Easing.Quadratic.Out), 5500)
	.add(new Tween(pointerEdge).to({x: 86}, 700).easing(Easing.Cubic.InOut), 5700)
	.add(new Tween(pointerEdge).to({y: 112}, 700).easing(Easing.Quartic.InOut), 5700)
	.add(new Tween(pointerEdge).to({opacity: 0.9}, 7850), 5750)
	.add(new Tween(pointerEdge).to({x: 86, y: 112}, 750), 6400)
	.add(new Tween(pointerEdge).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 6500)
	.add(new Tween(pointerEdge).to({scale: 1}, 270).easing(Easing.Back.Out), 6590)
	.add(new Tween(pointerEdge).to({scale: 1}, 4840), 6860)
	.add(new Tween(pointerEdge).to({x: 150}, 800).easing(Easing.Cubic.InOut), 7150)
	.add(new Tween(pointerEdge).to({y: 300}, 800).easing(Easing.Quartic.InOut), 7150)
	.add(new Tween(pointerEdge).to({x: 150, y: 300}, 2950), 7950)
	.add(new Tween(pointerEdge).to({x: 86}, 700).easing(Easing.Cubic.InOut), 10900)
	.add(new Tween(pointerEdge).to({y: 142}, 700).easing(Easing.Quartic.InOut), 10900)
	.add(new Tween(pointerEdge).to({x: 86, y: 142}, 1000), 11600)
	.add(new Tween(pointerEdge).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 11700)
	.add(new Tween(pointerEdge).to({scale: 1}, 270).easing(Easing.Back.Out), 11790)
	.add(new Tween(pointerEdge).to({x: 330}, 800).easing(Easing.Cubic.InOut), 12600)
	.add(new Tween(pointerEdge).to({y: 344}, 800).easing(Easing.Quartic.InOut), 12600)
	.add(new Tween(pointerEdge).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 13600)
	// Message text
	.add(new Tween(messageText).to({y: 332}, 550).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 14900)
	.add(new Tween(messageText).to({y: 332}, 800), 15450)
	.add(new Tween(messageText).to({y: 380}, 350).easing(Easing.Cubic.In), 16250)
	.add(new Tween(messageText).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Message dot
	.add(new Tween(messageDot).to({y: 332}, 550).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 14900)
	.add(new Tween(messageDot).to({y: 332}, 800), 15450)
	.add(new Tween(messageDot).to({y: 380}, 350).easing(Easing.Cubic.In), 16250)
	.add(new Tween(messageDot).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Message
	.add(new Tween(message).to({y: 332}, 550).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 14900)
	.add(new Tween(message).to({y: 332}, 800), 15450)
	.add(new Tween(message).to({y: 380}, 350).easing(Easing.Cubic.In), 16250)
	.add(new Tween(message).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Reader $11k
	.add(new Tween(reader11k).to({x: 423.2, y: 252}, 169), 4100)
	.add(new Tween(reader11k).to({x: 438.4, y: 258}, 169), 4269)
	.add(new Tween(reader11k).to({x: 453.6, y: 240}, 170), 4438)
	.add(new Tween(reader11k).to({x: 468.8, y: 246}, 169), 4608)
	.add(new Tween(reader11k).to({x: 484, y: 228}, 169), 4777)
	.add(new Tween(reader11k).to({x: 499.2, y: 234}, 169), 4946)
	.add(new Tween(reader11k).to({x: 514.4, y: 216}, 170), 5115)
	.add(new Tween(reader11k).to({x: 529.6, y: 222}, 169), 5285)
	.add(new Tween(reader11k).to({x: 544.8, y: 206}, 169), 5454)
	.add(new Tween(reader11k).to({x: 560, y: 212}, 169), 5623)
	.add(new Tween(reader11k).to({x: 575.2, y: 190}, 170), 5792)
	.add(new Tween(reader11k).to({x: 590, y: 198}, 169), 5962)
	.add(new Tween(reader11k).to({x: 590, y: 178}, 169), 6131)
	.add(new Tween(reader11k).to({x: 590, y: 178}, 1300), 6300)
	.add(new Tween(reader11k).to({opacity: 1}, 120).easing(Easing.Quadratic.Out), 6330)
	.add(new Tween(reader11k).to({opacity: 1}, 1950), 6450)
	.add(new Tween(reader11k).to({x: 590, y: 198}, 200), 7600)
	.add(new Tween(reader11k).to({x: 575.2, y: 190}, 200), 7800)
	.add(new Tween(reader11k).to({x: 560, y: 212}, 200), 8000)
	.add(new Tween(reader11k).to({x: 544.8, y: 206}, 200), 8200)
	.add(new Tween(reader11k).to({x: 529.6, y: 222}, 200), 8400)
	.add(new Tween(reader11k).to({opacity: 0}, 100).easing(Easing.Quadratic.In), 8400)
	.add(new Tween(reader11k).to({opacity: 0}, 2180), 8500)
	.add(new Tween(reader11k).to({x: 514.4, y: 216}, 200), 8600)
	.add(new Tween(reader11k).to({x: 499.2, y: 234}, 200), 8800)
	.add(new Tween(reader11k).to({x: 484, y: 228}, 200), 9000)
	.add(new Tween(reader11k).to({x: 468.8, y: 246}, 200), 9200)
	.add(new Tween(reader11k).to({x: 468.8, y: 246}, 300), 9400)
	.add(new Tween(reader11k).to({x: 484, y: 228}, 200), 9700)
	.add(new Tween(reader11k).to({x: 499.2, y: 234}, 200), 9900)
	.add(new Tween(reader11k).to({x: 514.4, y: 216}, 200), 10100)
	.add(new Tween(reader11k).to({x: 529.6, y: 222}, 200), 10300)
	.add(new Tween(reader11k).to({x: 544.8, y: 206}, 200), 10500)
	.add(new Tween(reader11k).to({opacity: 1}, 120).easing(Easing.Quadratic.Out), 10680)
	.add(new Tween(reader11k).to({x: 560, y: 212}, 200), 10700)
	.add(new Tween(reader11k).to({opacity: 1}, 2900), 10800)
	.add(new Tween(reader11k).to({x: 575.2, y: 190}, 200), 10900)
	.add(new Tween(reader11k).to({x: 590, y: 198}, 200), 11100)
	.add(new Tween(reader11k).to({x: 590, y: 178}, 200), 11300)
	.add(new Tween(reader11k).to({x: 590, y: 178}, 1400), 11500)
	.add(new Tween(reader11k).to({x: 590, y: 198}, 340), 12900)
	.add(new Tween(reader11k).to({x: 575.2, y: 190}, 340), 13240)
	.add(new Tween(reader11k).to({x: 560, y: 212}, 340), 13580)
	.add(new Tween(reader11k).to({opacity: 0}, 100).easing(Easing.Quadratic.In), 13700)
	.add(new Tween(reader11k).to({x: 544.8, y: 206}, 340), 13920)
	.add(new Tween(reader11k).to({x: 529.6, y: 222}, 340), 14260)
	// Reader $7.9k
	.add(new Tween(reader79k).to({x: 423.2, y: 252}, 169), 4100)
	.add(new Tween(reader79k).to({x: 438.4, y: 258}, 169), 4269)
	.add(new Tween(reader79k).to({x: 453.6, y: 240}, 170), 4438)
	.add(new Tween(reader79k).to({x: 468.8, y: 246}, 169), 4608)
	.add(new Tween(reader79k).to({x: 484, y: 228}, 169), 4777)
	.add(new Tween(reader79k).to({x: 499.2, y: 234}, 169), 4946)
	.add(new Tween(reader79k).to({x: 514.4, y: 216}, 170), 5115)
	.add(new Tween(reader79k).to({x: 529.6, y: 222}, 169), 5285)
	.add(new Tween(reader79k).to({x: 544.8, y: 206}, 169), 5454)
	.add(new Tween(reader79k).to({x: 560, y: 212}, 169), 5623)
	.add(new Tween(reader79k).to({x: 575.2, y: 190}, 170), 5792)
	.add(new Tween(reader79k).to({opacity: 1}, 120).easing(Easing.Quadratic.Out), 5880)
	.add(new Tween(reader79k).to({x: 590, y: 198}, 169), 5962)
	.add(new Tween(reader79k).to({opacity: 1}, 250), 6000)
	.add(new Tween(reader79k).to({x: 590, y: 178}, 169), 6131)
	.add(new Tween(reader79k).to({opacity: 0}, 100).easing(Easing.Quadratic.In), 6250)
	.add(new Tween(reader79k).to({x: 590, y: 178}, 1300), 6300)
	.add(new Tween(reader79k).to({opacity: 0}, 7430), 6350)
	.add(new Tween(reader79k).to({x: 590, y: 198}, 200), 7600)
	.add(new Tween(reader79k).to({x: 575.2, y: 190}, 200), 7800)
	.add(new Tween(reader79k).to({x: 560, y: 212}, 200), 8000)
	.add(new Tween(reader79k).to({x: 544.8, y: 206}, 200), 8200)
	.add(new Tween(reader79k).to({x: 529.6, y: 222}, 200), 8400)
	.add(new Tween(reader79k).to({x: 514.4, y: 216}, 200), 8600)
	.add(new Tween(reader79k).to({x: 499.2, y: 234}, 200), 8800)
	.add(new Tween(reader79k).to({x: 484, y: 228}, 200), 9000)
	.add(new Tween(reader79k).to({x: 468.8, y: 246}, 200), 9200)
	.add(new Tween(reader79k).to({x: 468.8, y: 246}, 300), 9400)
	.add(new Tween(reader79k).to({x: 484, y: 228}, 200), 9700)
	.add(new Tween(reader79k).to({x: 499.2, y: 234}, 200), 9900)
	.add(new Tween(reader79k).to({x: 514.4, y: 216}, 200), 10100)
	.add(new Tween(reader79k).to({x: 529.6, y: 222}, 200), 10300)
	.add(new Tween(reader79k).to({x: 544.8, y: 206}, 200), 10500)
	.add(new Tween(reader79k).to({x: 560, y: 212}, 200), 10700)
	.add(new Tween(reader79k).to({x: 575.2, y: 190}, 200), 10900)
	.add(new Tween(reader79k).to({x: 590, y: 198}, 200), 11100)
	.add(new Tween(reader79k).to({x: 590, y: 178}, 200), 11300)
	.add(new Tween(reader79k).to({x: 590, y: 178}, 1400), 11500)
	.add(new Tween(reader79k).to({x: 590, y: 198}, 340), 12900)
	.add(new Tween(reader79k).to({x: 575.2, y: 190}, 340), 13240)
	.add(new Tween(reader79k).to({x: 560, y: 212}, 340), 13580)
	.add(new Tween(reader79k).to({opacity: 1}, 120).easing(Easing.Quadratic.Out), 13780)
	.add(new Tween(reader79k).to({opacity: 1}, 2550), 13900)
	.add(new Tween(reader79k).to({x: 544.8, y: 206}, 340), 13920)
	.add(new Tween(reader79k).to({x: 529.6, y: 222}, 340), 14260)
	.add(new Tween(reader79k).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Reader $4.6k
	.add(new Tween(reader46k).to({x: 423.2, y: 252}, 169), 4100)
	.add(new Tween(reader46k).to({x: 438.4, y: 258}, 169), 4269)
	.add(new Tween(reader46k).to({x: 453.6, y: 240}, 170), 4438)
	.add(new Tween(reader46k).to({x: 468.8, y: 246}, 169), 4608)
	.add(new Tween(reader46k).to({x: 484, y: 228}, 169), 4777)
	.add(new Tween(reader46k).to({x: 499.2, y: 234}, 169), 4946)
	.add(new Tween(reader46k).to({opacity: 1}, 120).easing(Easing.Quadratic.Out), 5080)
	.add(new Tween(reader46k).to({x: 514.4, y: 216}, 170), 5115)
	.add(new Tween(reader46k).to({opacity: 1}, 600), 5200)
	.add(new Tween(reader46k).to({x: 529.6, y: 222}, 169), 5285)
	.add(new Tween(reader46k).to({x: 544.8, y: 206}, 169), 5454)
	.add(new Tween(reader46k).to({x: 560, y: 212}, 169), 5623)
	.add(new Tween(reader46k).to({x: 575.2, y: 190}, 170), 5792)
	.add(new Tween(reader46k).to({opacity: 0}, 100).easing(Easing.Quadratic.In), 5800)
	.add(new Tween(reader46k).to({opacity: 0}, 2580), 5900)
	.add(new Tween(reader46k).to({x: 590, y: 198}, 169), 5962)
	.add(new Tween(reader46k).to({x: 590, y: 178}, 169), 6131)
	.add(new Tween(reader46k).to({x: 590, y: 178}, 1300), 6300)
	.add(new Tween(reader46k).to({x: 590, y: 198}, 200), 7600)
	.add(new Tween(reader46k).to({x: 575.2, y: 190}, 200), 7800)
	.add(new Tween(reader46k).to({x: 560, y: 212}, 200), 8000)
	.add(new Tween(reader46k).to({x: 544.8, y: 206}, 200), 8200)
	.add(new Tween(reader46k).to({x: 529.6, y: 222}, 200), 8400)
	.add(new Tween(reader46k).to({opacity: 1}, 120).easing(Easing.Quadratic.Out), 8480)
	.add(new Tween(reader46k).to({x: 514.4, y: 216}, 200), 8600)
	.add(new Tween(reader46k).to({opacity: 1}, 2000), 8600)
	.add(new Tween(reader46k).to({x: 499.2, y: 234}, 200), 8800)
	.add(new Tween(reader46k).to({x: 484, y: 228}, 200), 9000)
	.add(new Tween(reader46k).to({x: 468.8, y: 246}, 200), 9200)
	.add(new Tween(reader46k).to({x: 468.8, y: 246}, 300), 9400)
	.add(new Tween(reader46k).to({x: 484, y: 228}, 200), 9700)
	.add(new Tween(reader46k).to({x: 499.2, y: 234}, 200), 9900)
	.add(new Tween(reader46k).to({x: 514.4, y: 216}, 200), 10100)
	.add(new Tween(reader46k).to({x: 529.6, y: 222}, 200), 10300)
	.add(new Tween(reader46k).to({x: 544.8, y: 206}, 200), 10500)
	.add(new Tween(reader46k).to({opacity: 0}, 100).easing(Easing.Quadratic.In), 10600)
	.add(new Tween(reader46k).to({x: 560, y: 212}, 200), 10700)
	.add(new Tween(reader46k).to({x: 575.2, y: 190}, 200), 10900)
	.add(new Tween(reader46k).to({x: 590, y: 198}, 200), 11100)
	.add(new Tween(reader46k).to({x: 590, y: 178}, 200), 11300)
	.add(new Tween(reader46k).to({x: 590, y: 178}, 1400), 11500)
	.add(new Tween(reader46k).to({x: 590, y: 198}, 340), 12900)
	.add(new Tween(reader46k).to({x: 575.2, y: 190}, 340), 13240)
	.add(new Tween(reader46k).to({x: 560, y: 212}, 340), 13580)
	.add(new Tween(reader46k).to({x: 544.8, y: 206}, 340), 13920)
	.add(new Tween(reader46k).to({x: 529.6, y: 222}, 340), 14260)
	// Reader $2.1k
	.add(new Tween(reader21k).to({x: 423.2, y: 252}, 169), 4100)
	.add(new Tween(reader21k).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 4100)
	.add(new Tween(reader21k).to({opacity: 1}, 750), 4250)
	.add(new Tween(reader21k).to({x: 438.4, y: 258}, 169), 4269)
	.add(new Tween(reader21k).to({x: 453.6, y: 240}, 170), 4438)
	.add(new Tween(reader21k).to({x: 468.8, y: 246}, 169), 4608)
	.add(new Tween(reader21k).to({x: 484, y: 228}, 169), 4777)
	.add(new Tween(reader21k).to({x: 499.2, y: 234}, 169), 4946)
	.add(new Tween(reader21k).to({opacity: 0}, 100).easing(Easing.Quadratic.In), 5000)
	.add(new Tween(reader21k).to({x: 514.4, y: 216}, 170), 5115)
	.add(new Tween(reader21k).to({x: 529.6, y: 222}, 169), 5285)
	.add(new Tween(reader21k).to({x: 544.8, y: 206}, 169), 5454)
	.add(new Tween(reader21k).to({x: 560, y: 212}, 169), 5623)
	.add(new Tween(reader21k).to({x: 575.2, y: 190}, 170), 5792)
	.add(new Tween(reader21k).to({x: 590, y: 198}, 169), 5962)
	.add(new Tween(reader21k).to({x: 590, y: 178}, 169), 6131)
	.add(new Tween(reader21k).to({x: 590, y: 178}, 1300), 6300)
	.add(new Tween(reader21k).to({x: 590, y: 198}, 200), 7600)
	.add(new Tween(reader21k).to({x: 575.2, y: 190}, 200), 7800)
	.add(new Tween(reader21k).to({x: 560, y: 212}, 200), 8000)
	.add(new Tween(reader21k).to({x: 544.8, y: 206}, 200), 8200)
	.add(new Tween(reader21k).to({x: 529.6, y: 222}, 200), 8400)
	.add(new Tween(reader21k).to({x: 514.4, y: 216}, 200), 8600)
	.add(new Tween(reader21k).to({x: 499.2, y: 234}, 200), 8800)
	.add(new Tween(reader21k).to({x: 484, y: 228}, 200), 9000)
	.add(new Tween(reader21k).to({x: 468.8, y: 246}, 200), 9200)
	.add(new Tween(reader21k).to({x: 468.8, y: 246}, 300), 9400)
	.add(new Tween(reader21k).to({x: 484, y: 228}, 200), 9700)
	.add(new Tween(reader21k).to({x: 499.2, y: 234}, 200), 9900)
	.add(new Tween(reader21k).to({x: 514.4, y: 216}, 200), 10100)
	.add(new Tween(reader21k).to({x: 529.6, y: 222}, 200), 10300)
	.add(new Tween(reader21k).to({x: 544.8, y: 206}, 200), 10500)
	.add(new Tween(reader21k).to({x: 560, y: 212}, 200), 10700)
	.add(new Tween(reader21k).to({x: 575.2, y: 190}, 200), 10900)
	.add(new Tween(reader21k).to({x: 590, y: 198}, 200), 11100)
	.add(new Tween(reader21k).to({x: 590, y: 178}, 200), 11300)
	.add(new Tween(reader21k).to({x: 590, y: 178}, 1400), 11500)
	.add(new Tween(reader21k).to({x: 590, y: 198}, 340), 12900)
	.add(new Tween(reader21k).to({x: 575.2, y: 190}, 340), 13240)
	.add(new Tween(reader21k).to({x: 560, y: 212}, 340), 13580)
	.add(new Tween(reader21k).to({x: 544.8, y: 206}, 340), 13920)
	.add(new Tween(reader21k).to({x: 529.6, y: 222}, 340), 14260)
	// Reader card
	.add(new Tween(readerCard).to({scale: 1}, 300).easing(Easing.Back.Out), 4050)
	.add(new Tween(readerCard).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 4050)
	.add(new Tween(readerCard).to({x: 423.2, y: 252}, 169), 4100)
	.add(new Tween(readerCard).to({opacity: 1}, 12220), 4230)
	.add(new Tween(readerCard).to({x: 438.4, y: 258}, 169), 4269)
	.add(new Tween(readerCard).to({x: 453.6, y: 240}, 170), 4438)
	.add(new Tween(readerCard).to({x: 468.8, y: 246}, 169), 4608)
	.add(new Tween(readerCard).to({x: 484, y: 228}, 169), 4777)
	.add(new Tween(readerCard).to({x: 499.2, y: 234}, 169), 4946)
	.add(new Tween(readerCard).to({x: 514.4, y: 216}, 170), 5115)
	.add(new Tween(readerCard).to({x: 529.6, y: 222}, 169), 5285)
	.add(new Tween(readerCard).to({x: 544.8, y: 206}, 169), 5454)
	.add(new Tween(readerCard).to({x: 560, y: 212}, 169), 5623)
	.add(new Tween(readerCard).to({x: 575.2, y: 190}, 170), 5792)
	.add(new Tween(readerCard).to({x: 590, y: 198}, 169), 5962)
	.add(new Tween(readerCard).to({x: 590, y: 178}, 169), 6131)
	.add(new Tween(readerCard).to({x: 590, y: 178}, 1300), 6300)
	.add(new Tween(readerCard).to({x: 590, y: 198}, 200), 7600)
	.add(new Tween(readerCard).to({x: 575.2, y: 190}, 200), 7800)
	.add(new Tween(readerCard).to({x: 560, y: 212}, 200), 8000)
	.add(new Tween(readerCard).to({x: 544.8, y: 206}, 200), 8200)
	.add(new Tween(readerCard).to({x: 529.6, y: 222}, 200), 8400)
	.add(new Tween(readerCard).to({x: 514.4, y: 216}, 200), 8600)
	.add(new Tween(readerCard).to({x: 499.2, y: 234}, 200), 8800)
	.add(new Tween(readerCard).to({x: 484, y: 228}, 200), 9000)
	.add(new Tween(readerCard).to({x: 468.8, y: 246}, 200), 9200)
	.add(new Tween(readerCard).to({x: 468.8, y: 246}, 300), 9400)
	.add(new Tween(readerCard).to({x: 484, y: 228}, 200), 9700)
	.add(new Tween(readerCard).to({x: 499.2, y: 234}, 200), 9900)
	.add(new Tween(readerCard).to({x: 514.4, y: 216}, 200), 10100)
	.add(new Tween(readerCard).to({x: 529.6, y: 222}, 200), 10300)
	.add(new Tween(readerCard).to({x: 544.8, y: 206}, 200), 10500)
	.add(new Tween(readerCard).to({x: 560, y: 212}, 200), 10700)
	.add(new Tween(readerCard).to({x: 575.2, y: 190}, 200), 10900)
	.add(new Tween(readerCard).to({x: 590, y: 198}, 200), 11100)
	.add(new Tween(readerCard).to({x: 590, y: 178}, 200), 11300)
	.add(new Tween(readerCard).to({x: 590, y: 178}, 1400), 11500)
	.add(new Tween(readerCard).to({x: 590, y: 198}, 340), 12900)
	.add(new Tween(readerCard).to({x: 575.2, y: 190}, 340), 13240)
	.add(new Tween(readerCard).to({x: 560, y: 212}, 340), 13580)
	.add(new Tween(readerCard).to({x: 544.8, y: 206}, 340), 13920)
	.add(new Tween(readerCard).to({x: 529.6, y: 222}, 340), 14260)
	.add(new Tween(readerCard).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Reader ring
	.add(new Tween(readerRing).to({opacity: 0.3}, 200).easing(Easing.Quadratic.Out), 4000)
	.add(new Tween(readerRing).to({x: 423.2, y: 272}, 169), 4100)
	.add(new Tween(readerRing).to({opacity: 0.3}, 12250), 4200)
	.add(new Tween(readerRing).to({x: 438.4, y: 278}, 169), 4269)
	.add(new Tween(readerRing).to({x: 453.6, y: 260}, 170), 4438)
	.add(new Tween(readerRing).to({x: 468.8, y: 266}, 169), 4608)
	.add(new Tween(readerRing).to({x: 484, y: 248}, 169), 4777)
	.add(new Tween(readerRing).to({x: 499.2, y: 254}, 169), 4946)
	.add(new Tween(readerRing).to({x: 514.4, y: 236}, 170), 5115)
	.add(new Tween(readerRing).to({x: 529.6, y: 242}, 169), 5285)
	.add(new Tween(readerRing).to({x: 544.8, y: 226}, 169), 5454)
	.add(new Tween(readerRing).to({x: 560, y: 232}, 169), 5623)
	.add(new Tween(readerRing).to({x: 575.2, y: 210}, 170), 5792)
	.add(new Tween(readerRing).to({x: 590.4, y: 218}, 169), 5962)
	.add(new Tween(readerRing).to({x: 605.6, y: 198}, 169), 6131)
	.add(new Tween(readerRing).to({x: 605.6, y: 198}, 1300), 6300)
	.add(new Tween(readerRing).to({x: 590.4, y: 218}, 200), 7600)
	.add(new Tween(readerRing).to({x: 575.2, y: 210}, 200), 7800)
	.add(new Tween(readerRing).to({x: 560, y: 232}, 200), 8000)
	.add(new Tween(readerRing).to({x: 544.8, y: 226}, 200), 8200)
	.add(new Tween(readerRing).to({x: 529.6, y: 242}, 200), 8400)
	.add(new Tween(readerRing).to({x: 514.4, y: 236}, 200), 8600)
	.add(new Tween(readerRing).to({x: 499.2, y: 254}, 200), 8800)
	.add(new Tween(readerRing).to({x: 484, y: 248}, 200), 9000)
	.add(new Tween(readerRing).to({x: 468.8, y: 266}, 200), 9200)
	.add(new Tween(readerRing).to({x: 468.8, y: 266}, 300), 9400)
	.add(new Tween(readerRing).to({x: 484, y: 248}, 200), 9700)
	.add(new Tween(readerRing).to({x: 499.2, y: 254}, 200), 9900)
	.add(new Tween(readerRing).to({x: 514.4, y: 236}, 200), 10100)
	.add(new Tween(readerRing).to({x: 529.6, y: 242}, 200), 10300)
	.add(new Tween(readerRing).to({x: 544.8, y: 226}, 200), 10500)
	.add(new Tween(readerRing).to({x: 560, y: 232}, 200), 10700)
	.add(new Tween(readerRing).to({x: 575.2, y: 210}, 200), 10900)
	.add(new Tween(readerRing).to({x: 590.4, y: 218}, 200), 11100)
	.add(new Tween(readerRing).to({x: 605.6, y: 198}, 200), 11300)
	.add(new Tween(readerRing).to({x: 605.6, y: 198}, 1400), 11500)
	.add(new Tween(readerRing).to({x: 590.4, y: 218}, 340), 12900)
	.add(new Tween(readerRing).to({x: 575.2, y: 210}, 340), 13240)
	.add(new Tween(readerRing).to({x: 560, y: 232}, 340), 13580)
	.add(new Tween(readerRing).to({x: 544.8, y: 226}, 340), 13920)
	.add(new Tween(readerRing).to({x: 529.6, y: 242}, 340), 14260)
	.add(new Tween(readerRing).to({scale: 1.5}, 203).easing(Easing.Sinusoidal.InOut), 14750)
	.add(new Tween(readerRing).to({scale: 1}, 247).easing(Easing.Sinusoidal.InOut), 14953)
	.add(new Tween(readerRing).to({scale: 1}, 50), 15200)
	.add(new Tween(readerRing).to({scale: 1.5}, 203).easing(Easing.Sinusoidal.InOut), 15250)
	.add(new Tween(readerRing).to({scale: 1}, 247).easing(Easing.Sinusoidal.InOut), 15453)
	.add(new Tween(readerRing).to({scale: 1}, 50), 15700)
	.add(new Tween(readerRing).to({scale: 1.5}, 203).easing(Easing.Sinusoidal.InOut), 15750)
	.add(new Tween(readerRing).to({scale: 1}, 247).easing(Easing.Sinusoidal.InOut), 15953)
	.add(new Tween(readerRing).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Reader
	.add(new Tween(reader).to({scale: 1}, 300).easing(Easing.Back.Out), 4000)
	.add(new Tween(reader).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 4000)
	.add(new Tween(reader).to({x: 423.2, y: 272}, 169), 4100)
	.add(new Tween(reader).to({opacity: 1}, 12270), 4180)
	.add(new Tween(reader).to({x: 438.4, y: 278}, 169), 4269)
	.add(new Tween(reader).to({x: 453.6, y: 260}, 170), 4438)
	.add(new Tween(reader).to({x: 468.8, y: 266}, 169), 4608)
	.add(new Tween(reader).to({x: 484, y: 248}, 169), 4777)
	.add(new Tween(reader).to({x: 499.2, y: 254}, 169), 4946)
	.add(new Tween(reader).to({x: 514.4, y: 236}, 170), 5115)
	.add(new Tween(reader).to({x: 529.6, y: 242}, 169), 5285)
	.add(new Tween(reader).to({x: 544.8, y: 226}, 169), 5454)
	.add(new Tween(reader).to({x: 560, y: 232}, 169), 5623)
	.add(new Tween(reader).to({x: 575.2, y: 210}, 170), 5792)
	.add(new Tween(reader).to({x: 590.4, y: 218}, 169), 5962)
	.add(new Tween(reader).to({x: 605.6, y: 198}, 169), 6131)
	.add(new Tween(reader).to({x: 605.6, y: 198}, 1300), 6300)
	.add(new Tween(reader).to({x: 590.4, y: 218}, 200), 7600)
	.add(new Tween(reader).to({x: 575.2, y: 210}, 200), 7800)
	.add(new Tween(reader).to({x: 560, y: 232}, 200), 8000)
	.add(new Tween(reader).to({x: 544.8, y: 226}, 200), 8200)
	.add(new Tween(reader).to({x: 529.6, y: 242}, 200), 8400)
	.add(new Tween(reader).to({x: 514.4, y: 236}, 200), 8600)
	.add(new Tween(reader).to({x: 499.2, y: 254}, 200), 8800)
	.add(new Tween(reader).to({x: 484, y: 248}, 200), 9000)
	.add(new Tween(reader).to({x: 468.8, y: 266}, 200), 9200)
	.add(new Tween(reader).to({x: 468.8, y: 266}, 300), 9400)
	.add(new Tween(reader).to({x: 484, y: 248}, 200), 9700)
	.add(new Tween(reader).to({x: 499.2, y: 254}, 200), 9900)
	.add(new Tween(reader).to({x: 514.4, y: 236}, 200), 10100)
	.add(new Tween(reader).to({x: 529.6, y: 242}, 200), 10300)
	.add(new Tween(reader).to({x: 544.8, y: 226}, 200), 10500)
	.add(new Tween(reader).to({x: 560, y: 232}, 200), 10700)
	.add(new Tween(reader).to({x: 575.2, y: 210}, 200), 10900)
	.add(new Tween(reader).to({x: 590.4, y: 218}, 200), 11100)
	.add(new Tween(reader).to({x: 605.6, y: 198}, 200), 11300)
	.add(new Tween(reader).to({x: 605.6, y: 198}, 1400), 11500)
	.add(new Tween(reader).to({x: 590.4, y: 218}, 340), 12900)
	.add(new Tween(reader).to({x: 575.2, y: 210}, 340), 13240)
	.add(new Tween(reader).to({x: 560, y: 232}, 340), 13580)
	.add(new Tween(reader).to({x: 544.8, y: 226}, 340), 13920)
	.add(new Tween(reader).to({x: 529.6, y: 242}, 340), 14260)
	.add(new Tween(reader).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Reader line
	.add(new Tween(readerLine).to({opacity: 1}, 200).easing(Easing.Quadratic.Out), 4000)
	.add(new Tween(readerLine).to({x: 423.2}, 169), 4100)
	.add(new Tween(readerLine).to({opacity: 1}, 12250), 4200)
	.add(new Tween(readerLine).to({x: 438.4}, 169), 4269)
	.add(new Tween(readerLine).to({x: 453.6}, 170), 4438)
	.add(new Tween(readerLine).to({x: 468.8}, 169), 4608)
	.add(new Tween(readerLine).to({x: 484}, 169), 4777)
	.add(new Tween(readerLine).to({x: 499.2}, 169), 4946)
	.add(new Tween(readerLine).to({x: 514.4}, 170), 5115)
	.add(new Tween(readerLine).to({x: 529.6}, 169), 5285)
	.add(new Tween(readerLine).to({x: 544.8}, 169), 5454)
	.add(new Tween(readerLine).to({x: 560}, 169), 5623)
	.add(new Tween(readerLine).to({x: 575.2}, 170), 5792)
	.add(new Tween(readerLine).to({x: 590.4}, 169), 5962)
	.add(new Tween(readerLine).to({x: 605.6}, 169), 6131)
	.add(new Tween(readerLine).to({x: 605.6}, 1300), 6300)
	.add(new Tween(readerLine).to({x: 590.4}, 200), 7600)
	.add(new Tween(readerLine).to({x: 575.2}, 200), 7800)
	.add(new Tween(readerLine).to({x: 560}, 200), 8000)
	.add(new Tween(readerLine).to({x: 544.8}, 200), 8200)
	.add(new Tween(readerLine).to({x: 529.6}, 200), 8400)
	.add(new Tween(readerLine).to({x: 514.4}, 200), 8600)
	.add(new Tween(readerLine).to({x: 499.2}, 200), 8800)
	.add(new Tween(readerLine).to({x: 484}, 200), 9000)
	.add(new Tween(readerLine).to({x: 468.8}, 200), 9200)
	.add(new Tween(readerLine).to({x: 468.8}, 300), 9400)
	.add(new Tween(readerLine).to({x: 484}, 200), 9700)
	.add(new Tween(readerLine).to({x: 499.2}, 200), 9900)
	.add(new Tween(readerLine).to({x: 514.4}, 200), 10100)
	.add(new Tween(readerLine).to({x: 529.6}, 200), 10300)
	.add(new Tween(readerLine).to({x: 544.8}, 200), 10500)
	.add(new Tween(readerLine).to({x: 560}, 200), 10700)
	.add(new Tween(readerLine).to({x: 575.2}, 200), 10900)
	.add(new Tween(readerLine).to({x: 590.4}, 200), 11100)
	.add(new Tween(readerLine).to({x: 605.6}, 200), 11300)
	.add(new Tween(readerLine).to({x: 605.6}, 1400), 11500)
	.add(new Tween(readerLine).to({x: 590.4}, 340), 12900)
	.add(new Tween(readerLine).to({x: 575.2}, 340), 13240)
	.add(new Tween(readerLine).to({x: 560}, 340), 13580)
	.add(new Tween(readerLine).to({x: 544.8}, 340), 13920)
	.add(new Tween(readerLine).to({x: 529.6}, 340), 14260)
	.add(new Tween(readerLine).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 14
	.add(new Tween(linePoint14).to({scale: 1}, 300).easing(Easing.Back.Out), 3675)
	.add(new Tween(linePoint14).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3675)
	.add(new Tween(linePoint14).to({opacity: 1}, 12595), 3855)
	.add(new Tween(linePoint14).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 13
	.add(new Tween(linePoint13).to({scale: 1}, 300).easing(Easing.Back.Out), 3600)
	.add(new Tween(linePoint13).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3600)
	.add(new Tween(linePoint13).to({opacity: 1}, 12670), 3780)
	.add(new Tween(linePoint13).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 12
	.add(new Tween(linePoint12).to({scale: 1}, 300).easing(Easing.Back.Out), 3525)
	.add(new Tween(linePoint12).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3525)
	.add(new Tween(linePoint12).to({opacity: 1}, 12745), 3705)
	.add(new Tween(linePoint12).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 11
	.add(new Tween(linePoint11).to({scale: 1}, 300).easing(Easing.Back.Out), 3450)
	.add(new Tween(linePoint11).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3450)
	.add(new Tween(linePoint11).to({opacity: 1}, 12820), 3630)
	.add(new Tween(linePoint11).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 10
	.add(new Tween(linePoint10).to({scale: 1}, 300).easing(Easing.Back.Out), 3375)
	.add(new Tween(linePoint10).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3375)
	.add(new Tween(linePoint10).to({opacity: 1}, 12895), 3555)
	.add(new Tween(linePoint10).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 9
	.add(new Tween(linePoint9).to({scale: 1}, 300).easing(Easing.Back.Out), 3300)
	.add(new Tween(linePoint9).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3300)
	.add(new Tween(linePoint9).to({opacity: 1}, 12970), 3480)
	.add(new Tween(linePoint9).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 8
	.add(new Tween(linePoint8).to({scale: 1}, 300).easing(Easing.Back.Out), 3225)
	.add(new Tween(linePoint8).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3225)
	.add(new Tween(linePoint8).to({opacity: 1}, 13045), 3405)
	.add(new Tween(linePoint8).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 7
	.add(new Tween(linePoint7).to({scale: 1}, 300).easing(Easing.Back.Out), 3150)
	.add(new Tween(linePoint7).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3150)
	.add(new Tween(linePoint7).to({opacity: 1}, 13120), 3330)
	.add(new Tween(linePoint7).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 6
	.add(new Tween(linePoint6).to({scale: 1}, 300).easing(Easing.Back.Out), 3075)
	.add(new Tween(linePoint6).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3075)
	.add(new Tween(linePoint6).to({opacity: 1}, 13195), 3255)
	.add(new Tween(linePoint6).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 5
	.add(new Tween(linePoint5).to({scale: 1}, 300).easing(Easing.Back.Out), 3000)
	.add(new Tween(linePoint5).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3000)
	.add(new Tween(linePoint5).to({opacity: 1}, 13270), 3180)
	.add(new Tween(linePoint5).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 4
	.add(new Tween(linePoint4).to({scale: 1}, 300).easing(Easing.Back.Out), 2925)
	.add(new Tween(linePoint4).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2925)
	.add(new Tween(linePoint4).to({opacity: 1}, 13345), 3105)
	.add(new Tween(linePoint4).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 3
	.add(new Tween(linePoint3).to({scale: 1}, 300).easing(Easing.Back.Out), 2850)
	.add(new Tween(linePoint3).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2850)
	.add(new Tween(linePoint3).to({opacity: 1}, 13420), 3030)
	.add(new Tween(linePoint3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 2
	.add(new Tween(linePoint2).to({scale: 1}, 300).easing(Easing.Back.Out), 2775)
	.add(new Tween(linePoint2).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2775)
	.add(new Tween(linePoint2).to({opacity: 1}, 13495), 2955)
	.add(new Tween(linePoint2).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line point 1
	.add(new Tween(linePoint1).to({scale: 1}, 300).easing(Easing.Back.Out), 2700)
	.add(new Tween(linePoint1).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2700)
	.add(new Tween(linePoint1).to({opacity: 1}, 13570), 2880)
	.add(new Tween(linePoint1).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 13
	.add(new Tween(lineStroke13).to({scale: 1}, 200).easing(Easing.Cubic.Out), 3650)
	.add(new Tween(lineStroke13).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 3650)
	.add(new Tween(lineStroke13).to({opacity: 0.9}, 12700), 3750)
	.add(new Tween(lineStroke13).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 12
	.add(new Tween(lineStroke12).to({scale: 1}, 200).easing(Easing.Cubic.Out), 3575)
	.add(new Tween(lineStroke12).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 3575)
	.add(new Tween(lineStroke12).to({opacity: 0.9}, 12775), 3675)
	.add(new Tween(lineStroke12).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 11
	.add(new Tween(lineStroke11).to({scale: 1}, 200).easing(Easing.Cubic.Out), 3500)
	.add(new Tween(lineStroke11).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 3500)
	.add(new Tween(lineStroke11).to({opacity: 0.9}, 12850), 3600)
	.add(new Tween(lineStroke11).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 10
	.add(new Tween(lineStroke10).to({scale: 1}, 200).easing(Easing.Cubic.Out), 3425)
	.add(new Tween(lineStroke10).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 3425)
	.add(new Tween(lineStroke10).to({opacity: 0.9}, 12925), 3525)
	.add(new Tween(lineStroke10).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 9
	.add(new Tween(lineStroke9).to({scale: 1}, 200).easing(Easing.Cubic.Out), 3350)
	.add(new Tween(lineStroke9).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 3350)
	.add(new Tween(lineStroke9).to({opacity: 0.9}, 13000), 3450)
	.add(new Tween(lineStroke9).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 8
	.add(new Tween(lineStroke8).to({scale: 1}, 200).easing(Easing.Cubic.Out), 3275)
	.add(new Tween(lineStroke8).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 3275)
	.add(new Tween(lineStroke8).to({opacity: 0.9}, 13075), 3375)
	.add(new Tween(lineStroke8).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 7
	.add(new Tween(lineStroke7).to({scale: 1}, 200).easing(Easing.Cubic.Out), 3200)
	.add(new Tween(lineStroke7).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 3200)
	.add(new Tween(lineStroke7).to({opacity: 0.9}, 13150), 3300)
	.add(new Tween(lineStroke7).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 6
	.add(new Tween(lineStroke6).to({scale: 1}, 200).easing(Easing.Cubic.Out), 3125)
	.add(new Tween(lineStroke6).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 3125)
	.add(new Tween(lineStroke6).to({opacity: 0.9}, 13225), 3225)
	.add(new Tween(lineStroke6).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 5
	.add(new Tween(lineStroke5).to({scale: 1}, 200).easing(Easing.Cubic.Out), 3050)
	.add(new Tween(lineStroke5).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 3050)
	.add(new Tween(lineStroke5).to({opacity: 0.9}, 13300), 3150)
	.add(new Tween(lineStroke5).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 4
	.add(new Tween(lineStroke4).to({scale: 1}, 200).easing(Easing.Cubic.Out), 2975)
	.add(new Tween(lineStroke4).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 2975)
	.add(new Tween(lineStroke4).to({opacity: 0.9}, 13375), 3075)
	.add(new Tween(lineStroke4).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 3
	.add(new Tween(lineStroke3).to({scale: 1}, 200).easing(Easing.Cubic.Out), 2900)
	.add(new Tween(lineStroke3).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 2900)
	.add(new Tween(lineStroke3).to({opacity: 0.9}, 13450), 3000)
	.add(new Tween(lineStroke3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 2
	.add(new Tween(lineStroke2).to({scale: 1}, 200).easing(Easing.Cubic.Out), 2825)
	.add(new Tween(lineStroke2).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 2825)
	.add(new Tween(lineStroke2).to({opacity: 0.9}, 13525), 2925)
	.add(new Tween(lineStroke2).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line stroke 1
	.add(new Tween(lineStroke1).to({scale: 1}, 200).easing(Easing.Cubic.Out), 2750)
	.add(new Tween(lineStroke1).to({opacity: 0.9}, 100).easing(Easing.Quadratic.Out), 2750)
	.add(new Tween(lineStroke1).to({opacity: 0.9}, 13600), 2850)
	.add(new Tween(lineStroke1).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line rule 3
	.add(new Tween(lineRule3).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2200)
	.add(new Tween(lineRule3).to({opacity: 1}, 13950), 2500)
	.add(new Tween(lineRule3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line rule 2
	.add(new Tween(lineRule2).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2150)
	.add(new Tween(lineRule2).to({opacity: 1}, 14000), 2450)
	.add(new Tween(lineRule2).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line rule 1
	.add(new Tween(lineRule1).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2100)
	.add(new Tween(lineRule1).to({opacity: 1}, 14050), 2400)
	.add(new Tween(lineRule1).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line note
	.add(new Tween(lineNote).to({y: 180}, 500).easing(Easing.Cubic.Out), 1950)
	.add(new Tween(lineNote).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1950)
	.add(new Tween(lineNote).to({opacity: 1}, 14200), 2250)
	.add(new Tween(lineNote).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line name
	.add(new Tween(lineName).to({y: 166}, 500).easing(Easing.Cubic.Out), 1900)
	.add(new Tween(lineName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1900)
	.add(new Tween(lineName).to({opacity: 1}, 14250), 2200)
	.add(new Tween(lineName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Line card
	.add(new Tween(lineCard).to({y: 245}, 600).easing(Easing.Cubic.Out), 1750)
	.add(new Tween(lineCard).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1750)
	.add(new Tween(lineCard).to({opacity: 1}, 14400), 2050)
	.add(new Tween(lineCard).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars note 11.0k
	.add(new Tween(barsNote110k).to({x: 340, y: 204}, 700).easing(Easing.Cubic.InOut), 6700)
	.add(new Tween(barsNote110k).to({x: 340, y: 204}, 4500), 7400)
	.add(new Tween(barsNote110k).to({x: 285.4, y: 194}, 700).easing(Easing.Cubic.InOut), 11900)
	.add(new Tween(barsNote110k).to({opacity: 1}, 140).easing(Easing.Quadratic.Out), 12200)
	.add(new Tween(barsNote110k).to({opacity: 1}, 4110), 12340)
	.add(new Tween(barsNote110k).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars note 10.0k
	.add(new Tween(barsNote100k).to({x: 340, y: 204}, 700).easing(Easing.Cubic.InOut), 6700)
	.add(new Tween(barsNote100k).to({opacity: 1}, 140).easing(Easing.Quadratic.Out), 7000)
	.add(new Tween(barsNote100k).to({opacity: 1}, 4910), 7140)
	.add(new Tween(barsNote100k).to({x: 340, y: 204}, 4500), 7400)
	.add(new Tween(barsNote100k).to({x: 285.4, y: 194}, 700).easing(Easing.Cubic.InOut), 11900)
	.add(new Tween(barsNote100k).to({opacity: 0}, 120).easing(Easing.Quadratic.In), 12050)
	// Bars note text
	.add(new Tween(barsNoteText).to({scale: 1}, 350).easing(Easing.Back.Out), 3550)
	.add(new Tween(barsNoteText).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3550)
	.add(new Tween(barsNoteText).to({opacity: 1}, 3120), 3730)
	.add(new Tween(barsNoteText).to({x: 340, y: 204}, 700).easing(Easing.Cubic.InOut), 6700)
	.add(new Tween(barsNoteText).to({opacity: 0}, 120).easing(Easing.Quadratic.In), 6850)
	.add(new Tween(barsNoteText).to({x: 340, y: 204}, 4500), 7400)
	.add(new Tween(barsNoteText).to({x: 285.4, y: 194}, 700).easing(Easing.Cubic.InOut), 11900)
	// Bars note card
	.add(new Tween(barsNoteCard).to({scale: 1}, 400).easing(Easing.Back.Out), 3500)
	.add(new Tween(barsNoteCard).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 3500)
	.add(new Tween(barsNoteCard).to({opacity: 1}, 12770), 3680)
	.add(new Tween(barsNoteCard).to({x: 340, y: 204}, 700).easing(Easing.Cubic.InOut), 6700)
	.add(new Tween(barsNoteCard).to({x: 340, y: 204}, 4500), 7400)
	.add(new Tween(barsNoteCard).to({x: 285.4, y: 194}, 700).easing(Easing.Cubic.InOut), 11900)
	.add(new Tween(barsNoteCard).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars day Wed
	.add(new Tween(barsDayWed).to({y: 328}, 500).easing(Easing.Cubic.Out), 2680)
	.add(new Tween(barsDayWed).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2680)
	.add(new Tween(barsDayWed).to({opacity: 1}, 13470), 2980)
	.add(new Tween(barsDayWed).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars day Sun
	.add(new Tween(barsDaySun).to({y: 328}, 500).easing(Easing.Cubic.Out), 2620)
	.add(new Tween(barsDaySun).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2620)
	.add(new Tween(barsDaySun).to({opacity: 1}, 13530), 2920)
	.add(new Tween(barsDaySun).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars day Thu
	.add(new Tween(barsDayThu).to({y: 328}, 500).easing(Easing.Cubic.Out), 2560)
	.add(new Tween(barsDayThu).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2560)
	.add(new Tween(barsDayThu).to({opacity: 1}, 13590), 2860)
	.add(new Tween(barsDayThu).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars day Mon
	.add(new Tween(barsDayMon).to({y: 328}, 500).easing(Easing.Cubic.Out), 2500)
	.add(new Tween(barsDayMon).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2500)
	.add(new Tween(barsDayMon).to({opacity: 1}, 13650), 2800)
	.add(new Tween(barsDayMon).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars foot
	.add(new Tween(barsFoot).to({opacity: 1}, 100).easing(Easing.Quadratic.Out), 1950)
	.add(new Tween(barsFoot).to({opacity: 1}, 14400), 2050)
	.add(new Tween(barsFoot).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars below
	.add(new Tween(barsBelow).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars floor
	.add(new Tween(barsFloor).to({opacity: 1}, 100).easing(Easing.Quadratic.Out), 1950)
	.add(new Tween(barsFloor).to({opacity: 1}, 14400), 2050)
	.add(new Tween(barsFloor).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar lit
	.add(new Tween(barLit).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(barLit).to({opacity: 1}, 14400), 2050)
	.add(new Tween(barLit).to({y: 282}, 700).easing(Easing.Back.Out), 2455)
	.add(new Tween(barLit).to({y: 282}, 3395), 3155)
	.add(new Tween(barLit).to({y: 374}, 300).easing(Easing.Quadratic.In), 6550)
	.add(new Tween(barLit).to({x: 340}, 1), 6850)
	.add(new Tween(barLit).to({y: 374}, 50), 6850)
	.add(new Tween(barLit).to({x: 340}, 5199), 6851)
	.add(new Tween(barLit).to({y: 274}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6900)
	.add(new Tween(barLit).to({y: 274}, 4150), 7600)
	.add(new Tween(barLit).to({y: 374}, 300).easing(Easing.Quadratic.In), 11750)
	.add(new Tween(barLit).to({x: 285.4}, 1), 12050)
	.add(new Tween(barLit).to({y: 374}, 50), 12050)
	.add(new Tween(barLit).to({y: 264}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 12100)
	.add(new Tween(barLit).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 12
	.add(new Tween(bar12).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar12).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar12).to({y: 302}, 700).easing(Easing.Back.Out), 2545)
	.add(new Tween(bar12).to({y: 302}, 3735), 3245)
	.add(new Tween(bar12).to({y: 290}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6980)
	.add(new Tween(bar12).to({y: 290}, 4500), 7680)
	.add(new Tween(bar12).to({y: 276}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 12180)
	.add(new Tween(bar12).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 11
	.add(new Tween(bar11).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar11).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar11).to({y: 314}, 700).easing(Easing.Back.Out), 2500)
	.add(new Tween(bar11).to({y: 314}, 3750), 3200)
	.add(new Tween(bar11).to({y: 274}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6950)
	.add(new Tween(bar11).to({y: 274}, 4500), 7650)
	.add(new Tween(bar11).to({y: 268}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 12150)
	.add(new Tween(bar11).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 10
	.add(new Tween(bar10).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar10).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar10).to({y: 282}, 700).easing(Easing.Back.Out), 2455)
	.add(new Tween(bar10).to({y: 282}, 3765), 3155)
	.add(new Tween(bar10).to({y: 296}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6920)
	.add(new Tween(bar10).to({y: 296}, 4500), 7620)
	.add(new Tween(bar10).to({y: 296}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 12120)
	.add(new Tween(bar10).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 9
	.add(new Tween(bar9).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar9).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar9).to({y: 298}, 700).easing(Easing.Back.Out), 2410)
	.add(new Tween(bar9).to({y: 298}, 3780), 3110)
	.add(new Tween(bar9).to({y: 320}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6890)
	.add(new Tween(bar9).to({y: 320}, 4500), 7590)
	.add(new Tween(bar9).to({y: 282}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 12090)
	.add(new Tween(bar9).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 8
	.add(new Tween(bar8).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar8).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar8).to({y: 326}, 700).easing(Easing.Back.Out), 2365)
	.add(new Tween(bar8).to({y: 326}, 3795), 3065)
	.add(new Tween(bar8).to({y: 304}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6860)
	.add(new Tween(bar8).to({y: 304}, 4500), 7560)
	.add(new Tween(bar8).to({y: 264}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 12060)
	.add(new Tween(bar8).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 7
	.add(new Tween(bar7).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar7).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar7).to({y: 310}, 700).easing(Easing.Back.Out), 2320)
	.add(new Tween(bar7).to({y: 310}, 3810), 3020)
	.add(new Tween(bar7).to({y: 278}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6830)
	.add(new Tween(bar7).to({y: 278}, 4500), 7530)
	.add(new Tween(bar7).to({y: 292}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 12030)
	.add(new Tween(bar7).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 6
	.add(new Tween(bar6).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar6).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar6).to({y: 288}, 700).easing(Easing.Back.Out), 2275)
	.add(new Tween(bar6).to({y: 288}, 3825), 2975)
	.add(new Tween(bar6).to({y: 312}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6800)
	.add(new Tween(bar6).to({y: 312}, 4500), 7500)
	.add(new Tween(bar6).to({y: 270}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 12000)
	.add(new Tween(bar6).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 5
	.add(new Tween(bar5).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar5).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar5).to({y: 316}, 700).easing(Easing.Back.Out), 2230)
	.add(new Tween(bar5).to({y: 316}, 3840), 2930)
	.add(new Tween(bar5).to({y: 286}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6770)
	.add(new Tween(bar5).to({y: 286}, 4500), 7470)
	.add(new Tween(bar5).to({y: 300}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 11970)
	.add(new Tween(bar5).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 4
	.add(new Tween(bar4).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar4).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar4).to({y: 304}, 700).easing(Easing.Back.Out), 2185)
	.add(new Tween(bar4).to({y: 304}, 3855), 2885)
	.add(new Tween(bar4).to({y: 324}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6740)
	.add(new Tween(bar4).to({y: 324}, 4500), 7440)
	.add(new Tween(bar4).to({y: 278}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 11940)
	.add(new Tween(bar4).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 3
	.add(new Tween(bar3).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar3).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar3).to({y: 330}, 700).easing(Easing.Back.Out), 2140)
	.add(new Tween(bar3).to({y: 330}, 3870), 2840)
	.add(new Tween(bar3).to({y: 302}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6710)
	.add(new Tween(bar3).to({y: 302}, 4500), 7410)
	.add(new Tween(bar3).to({y: 314}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 11910)
	.add(new Tween(bar3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 2
	.add(new Tween(bar2).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar2).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar2).to({y: 322}, 700).easing(Easing.Back.Out), 2095)
	.add(new Tween(bar2).to({y: 322}, 3885), 2795)
	.add(new Tween(bar2).to({y: 334}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6680)
	.add(new Tween(bar2).to({y: 334}, 4500), 7380)
	.add(new Tween(bar2).to({y: 290}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 11880)
	.add(new Tween(bar2).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bar 1
	.add(new Tween(bar1).to({opacity: 1}, 50).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(bar1).to({y: 340}, 700).easing(Easing.Back.Out), 2050)
	.add(new Tween(bar1).to({opacity: 1}, 14400), 2050)
	.add(new Tween(bar1).to({y: 340}, 3900), 2750)
	.add(new Tween(bar1).to({y: 318}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6650)
	.add(new Tween(bar1).to({y: 318}, 4500), 7350)
	.add(new Tween(bar1).to({y: 304}, 700).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 11850)
	.add(new Tween(bar1).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars rule 3
	.add(new Tween(barsRule3).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2050)
	.add(new Tween(barsRule3).to({opacity: 1}, 14100), 2350)
	.add(new Tween(barsRule3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars rule 2
	.add(new Tween(barsRule2).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2000)
	.add(new Tween(barsRule2).to({opacity: 1}, 14150), 2300)
	.add(new Tween(barsRule2).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars rule 1
	.add(new Tween(barsRule1).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1950)
	.add(new Tween(barsRule1).to({opacity: 1}, 14200), 2250)
	.add(new Tween(barsRule1).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars note
	.add(new Tween(barsNote).to({y: 180}, 500).easing(Easing.Cubic.Out), 1800)
	.add(new Tween(barsNote).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1800)
	.add(new Tween(barsNote).to({opacity: 1}, 14350), 2100)
	.add(new Tween(barsNote).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars name
	.add(new Tween(barsName).to({y: 166}, 500).easing(Easing.Cubic.Out), 1750)
	.add(new Tween(barsName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1750)
	.add(new Tween(barsName).to({opacity: 1}, 14400), 2050)
	.add(new Tween(barsName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Bars card
	.add(new Tween(barsCard).to({y: 245}, 600).easing(Easing.Cubic.Out), 1600)
	.add(new Tween(barsCard).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1600)
	.add(new Tween(barsCard).to({opacity: 1}, 14550), 1900)
	.add(new Tween(barsCard).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 20
	.add(new Tween(goalTrack20).to({y: 118}, 250).easing(Easing.Cubic.Out), 1978)
	.add(new Tween(goalTrack20).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1978)
	.add(new Tween(goalTrack20).to({opacity: 1}, 14222), 2228)
	.add(new Tween(goalTrack20).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 19
	.add(new Tween(goalTrack19).to({y: 118}, 250).easing(Easing.Cubic.Out), 1966)
	.add(new Tween(goalTrack19).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1966)
	.add(new Tween(goalTrack19).to({opacity: 1}, 14234), 2216)
	.add(new Tween(goalTrack19).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 18
	.add(new Tween(goal18).to({scale: 1}, 250).easing(Easing.Back.Out), 12290)
	.add(new Tween(goal18).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 12290)
	.add(new Tween(goal18).to({opacity: 1}, 3980), 12470)
	.add(new Tween(goal18).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 18
	.add(new Tween(goalTrack18).to({y: 118}, 250).easing(Easing.Cubic.Out), 1954)
	.add(new Tween(goalTrack18).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1954)
	.add(new Tween(goalTrack18).to({opacity: 1}, 14246), 2204)
	.add(new Tween(goalTrack18).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 17
	.add(new Tween(goal17).to({scale: 1}, 250).easing(Easing.Back.Out), 12230)
	.add(new Tween(goal17).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 12230)
	.add(new Tween(goal17).to({opacity: 1}, 4040), 12410)
	.add(new Tween(goal17).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 17
	.add(new Tween(goalTrack17).to({y: 118}, 250).easing(Easing.Cubic.Out), 1942)
	.add(new Tween(goalTrack17).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1942)
	.add(new Tween(goalTrack17).to({opacity: 1}, 14258), 2192)
	.add(new Tween(goalTrack17).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 16
	.add(new Tween(goal16).to({scale: 1}, 250).easing(Easing.Back.Out), 12170)
	.add(new Tween(goal16).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 12170)
	.add(new Tween(goal16).to({opacity: 1}, 4100), 12350)
	.add(new Tween(goal16).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 16
	.add(new Tween(goalTrack16).to({y: 118}, 250).easing(Easing.Cubic.Out), 1930)
	.add(new Tween(goalTrack16).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1930)
	.add(new Tween(goalTrack16).to({opacity: 1}, 14270), 2180)
	.add(new Tween(goalTrack16).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 15
	.add(new Tween(goal15).to({scale: 1}, 250).easing(Easing.Back.Out), 12110)
	.add(new Tween(goal15).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 12110)
	.add(new Tween(goal15).to({opacity: 1}, 4160), 12290)
	.add(new Tween(goal15).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 15
	.add(new Tween(goalTrack15).to({y: 118}, 250).easing(Easing.Cubic.Out), 1918)
	.add(new Tween(goalTrack15).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1918)
	.add(new Tween(goalTrack15).to({opacity: 1}, 14282), 2168)
	.add(new Tween(goalTrack15).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 14
	.add(new Tween(goal14).to({scale: 1}, 250).easing(Easing.Back.Out), 12050)
	.add(new Tween(goal14).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 12050)
	.add(new Tween(goal14).to({opacity: 1}, 4220), 12230)
	.add(new Tween(goal14).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 14
	.add(new Tween(goalTrack14).to({y: 118}, 250).easing(Easing.Cubic.Out), 1906)
	.add(new Tween(goalTrack14).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1906)
	.add(new Tween(goalTrack14).to({opacity: 1}, 14294), 2156)
	.add(new Tween(goalTrack14).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 13
	.add(new Tween(goal13).to({scale: 1}, 250).easing(Easing.Back.Out), 7090)
	.add(new Tween(goal13).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 7090)
	.add(new Tween(goal13).to({opacity: 1}, 9180), 7270)
	.add(new Tween(goal13).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 13
	.add(new Tween(goalTrack13).to({y: 118}, 250).easing(Easing.Cubic.Out), 1894)
	.add(new Tween(goalTrack13).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1894)
	.add(new Tween(goalTrack13).to({opacity: 1}, 14306), 2144)
	.add(new Tween(goalTrack13).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 12
	.add(new Tween(goal12).to({scale: 1}, 250).easing(Easing.Back.Out), 7030)
	.add(new Tween(goal12).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 7030)
	.add(new Tween(goal12).to({opacity: 1}, 9240), 7210)
	.add(new Tween(goal12).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 12
	.add(new Tween(goalTrack12).to({y: 118}, 250).easing(Easing.Cubic.Out), 1882)
	.add(new Tween(goalTrack12).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1882)
	.add(new Tween(goalTrack12).to({opacity: 1}, 14318), 2132)
	.add(new Tween(goalTrack12).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 11
	.add(new Tween(goal11).to({scale: 1}, 250).easing(Easing.Back.Out), 6970)
	.add(new Tween(goal11).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 6970)
	.add(new Tween(goal11).to({opacity: 1}, 9300), 7150)
	.add(new Tween(goal11).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 11
	.add(new Tween(goalTrack11).to({y: 118}, 250).easing(Easing.Cubic.Out), 1870)
	.add(new Tween(goalTrack11).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1870)
	.add(new Tween(goalTrack11).to({opacity: 1}, 14330), 2120)
	.add(new Tween(goalTrack11).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 10
	.add(new Tween(goal10).to({scale: 1}, 250).easing(Easing.Back.Out), 6910)
	.add(new Tween(goal10).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 6910)
	.add(new Tween(goal10).to({opacity: 1}, 9360), 7090)
	.add(new Tween(goal10).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 10
	.add(new Tween(goalTrack10).to({y: 118}, 250).easing(Easing.Cubic.Out), 1858)
	.add(new Tween(goalTrack10).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1858)
	.add(new Tween(goalTrack10).to({opacity: 1}, 14342), 2108)
	.add(new Tween(goalTrack10).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 9
	.add(new Tween(goal9).to({scale: 1}, 250).easing(Easing.Back.Out), 6850)
	.add(new Tween(goal9).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 6850)
	.add(new Tween(goal9).to({opacity: 1}, 9420), 7030)
	.add(new Tween(goal9).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 9
	.add(new Tween(goalTrack9).to({y: 118}, 250).easing(Easing.Cubic.Out), 1846)
	.add(new Tween(goalTrack9).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1846)
	.add(new Tween(goalTrack9).to({opacity: 1}, 14354), 2096)
	.add(new Tween(goalTrack9).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 8
	.add(new Tween(goal8).to({scale: 1}, 250).easing(Easing.Back.Out), 2450)
	.add(new Tween(goal8).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2450)
	.add(new Tween(goal8).to({opacity: 1}, 13820), 2630)
	.add(new Tween(goal8).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 8
	.add(new Tween(goalTrack8).to({y: 118}, 250).easing(Easing.Cubic.Out), 1834)
	.add(new Tween(goalTrack8).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1834)
	.add(new Tween(goalTrack8).to({opacity: 1}, 14366), 2084)
	.add(new Tween(goalTrack8).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 7
	.add(new Tween(goal7).to({scale: 1}, 250).easing(Easing.Back.Out), 2400)
	.add(new Tween(goal7).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2400)
	.add(new Tween(goal7).to({opacity: 1}, 13870), 2580)
	.add(new Tween(goal7).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 7
	.add(new Tween(goalTrack7).to({y: 118}, 250).easing(Easing.Cubic.Out), 1822)
	.add(new Tween(goalTrack7).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1822)
	.add(new Tween(goalTrack7).to({opacity: 1}, 14378), 2072)
	.add(new Tween(goalTrack7).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 6
	.add(new Tween(goal6).to({scale: 1}, 250).easing(Easing.Back.Out), 2350)
	.add(new Tween(goal6).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2350)
	.add(new Tween(goal6).to({opacity: 1}, 13920), 2530)
	.add(new Tween(goal6).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 6
	.add(new Tween(goalTrack6).to({y: 118}, 250).easing(Easing.Cubic.Out), 1810)
	.add(new Tween(goalTrack6).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1810)
	.add(new Tween(goalTrack6).to({opacity: 1}, 14390), 2060)
	.add(new Tween(goalTrack6).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 5
	.add(new Tween(goal5).to({scale: 1}, 250).easing(Easing.Back.Out), 2300)
	.add(new Tween(goal5).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2300)
	.add(new Tween(goal5).to({opacity: 1}, 13970), 2480)
	.add(new Tween(goal5).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 5
	.add(new Tween(goalTrack5).to({y: 118}, 250).easing(Easing.Cubic.Out), 1798)
	.add(new Tween(goalTrack5).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1798)
	.add(new Tween(goalTrack5).to({opacity: 1}, 14402), 2048)
	.add(new Tween(goalTrack5).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 4
	.add(new Tween(goal4).to({scale: 1}, 250).easing(Easing.Back.Out), 2250)
	.add(new Tween(goal4).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2250)
	.add(new Tween(goal4).to({opacity: 1}, 14020), 2430)
	.add(new Tween(goal4).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 4
	.add(new Tween(goalTrack4).to({y: 118}, 250).easing(Easing.Cubic.Out), 1786)
	.add(new Tween(goalTrack4).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1786)
	.add(new Tween(goalTrack4).to({opacity: 1}, 14414), 2036)
	.add(new Tween(goalTrack4).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 3
	.add(new Tween(goal3).to({scale: 1}, 250).easing(Easing.Back.Out), 2200)
	.add(new Tween(goal3).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2200)
	.add(new Tween(goal3).to({opacity: 1}, 14070), 2380)
	.add(new Tween(goal3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 3
	.add(new Tween(goalTrack3).to({y: 118}, 250).easing(Easing.Cubic.Out), 1774)
	.add(new Tween(goalTrack3).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1774)
	.add(new Tween(goalTrack3).to({opacity: 1}, 14426), 2024)
	.add(new Tween(goalTrack3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 2
	.add(new Tween(goal2).to({scale: 1}, 250).easing(Easing.Back.Out), 2150)
	.add(new Tween(goal2).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2150)
	.add(new Tween(goal2).to({opacity: 1}, 14120), 2330)
	.add(new Tween(goal2).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 2
	.add(new Tween(goalTrack2).to({y: 118}, 250).easing(Easing.Cubic.Out), 1762)
	.add(new Tween(goalTrack2).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1762)
	.add(new Tween(goalTrack2).to({opacity: 1}, 14438), 2012)
	.add(new Tween(goalTrack2).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 1
	.add(new Tween(goal1).to({scale: 1}, 250).easing(Easing.Back.Out), 2100)
	.add(new Tween(goal1).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2100)
	.add(new Tween(goal1).to({opacity: 1}, 14170), 2280)
	.add(new Tween(goal1).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal track 1
	.add(new Tween(goalTrack1).to({y: 118}, 250).easing(Easing.Cubic.Out), 1750)
	.add(new Tween(goalTrack1).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 1750)
	.add(new Tween(goalTrack1).to({opacity: 1}, 14450), 2000)
	.add(new Tween(goalTrack1).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 3
	.add(new Tween(goal32).to({scale: 1}, 350).easing(Easing.Back.Out), 12100)
	.add(new Tween(goal32).to({opacity: 1}, 160).easing(Easing.Quadratic.Out), 12100)
	.add(new Tween(goal32).to({opacity: 1}, 4190), 12260)
	.add(new Tween(goal32).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal 2
	.add(new Tween(goal22).to({scale: 1}, 350).easing(Easing.Back.Out), 6900)
	.add(new Tween(goal22).to({opacity: 1}, 160).easing(Easing.Quadratic.Out), 6900)
	.add(new Tween(goal22).to({opacity: 1}, 4940), 7060)
	.add(new Tween(goal22).to({opacity: 0}, 140).easing(Easing.Quadratic.In), 12000)
	// Goal 1
	.add(new Tween(goal110).to({y: 98}, 500).easing(Easing.Cubic.Out), 1660)
	.add(new Tween(goal110).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1660)
	.add(new Tween(goal110).to({opacity: 1}, 4840), 1960)
	.add(new Tween(goal110).to({opacity: 0}, 140).easing(Easing.Quadratic.In), 6800)
	// Goal name
	.add(new Tween(goalName).to({y: 74}, 500).easing(Easing.Cubic.Out), 1560)
	.add(new Tween(goalName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1560)
	.add(new Tween(goalName).to({opacity: 1}, 14590), 1860)
	.add(new Tween(goalName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Goal card
	.add(new Tween(goalCard).to({y: 94}, 550).easing(Easing.Cubic.Out), 1460)
	.add(new Tween(goalCard).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1460)
	.add(new Tween(goalCard).to({opacity: 1}, 14690), 1760)
	.add(new Tween(goalCard).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Churn 3
	.add(new Tween(churn3).to({y: 102}, 340).easing(Easing.Back.Out), 11970)
	.add(new Tween(churn3).to({opacity: 1}, 160).easing(Easing.Quadratic.Out), 11970)
	.add(new Tween(churn3).to({opacity: 1}, 4320), 12130)
	.add(new Tween(churn3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Churn 2
	.add(new Tween(churn2).to({y: 102}, 340).easing(Easing.Back.Out), 6770)
	.add(new Tween(churn2).to({opacity: 1}, 160).easing(Easing.Quadratic.Out), 6770)
	.add(new Tween(churn2).to({opacity: 1}, 4960), 6930)
	.add(new Tween(churn2).to({y: 102}, 4780), 7110)
	.add(new Tween(churn2).to({y: 90}, 220).easing(Easing.Quadratic.In), 11890)
	.add(new Tween(churn2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11890)
	// Churn 1
	.add(new Tween(churn1).to({y: 102}, 500).easing(Easing.Cubic.Out), 1540)
	.add(new Tween(churn1).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1540)
	.add(new Tween(churn1).to({opacity: 1}, 4850), 1840)
	.add(new Tween(churn1).to({y: 102}, 4650), 2040)
	.add(new Tween(churn1).to({y: 90}, 220).easing(Easing.Quadratic.In), 6690)
	.add(new Tween(churn1).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 6690)
	// Churn change text
	.add(new Tween(churnChangeText).to({scale: 1}, 350).easing(Easing.Back.Out), 2140)
	.add(new Tween(churnChangeText).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2140)
	.add(new Tween(churnChangeText).to({opacity: 1}, 14130), 2320)
	.add(new Tween(churnChangeText).to({scale: 1}, 4500), 2490)
	.add(new Tween(churnChangeText).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 6990)
	.add(new Tween(churnChangeText).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 7170)
	.add(new Tween(churnChangeText).to({scale: 1}, 4800), 7390)
	.add(new Tween(churnChangeText).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 12190)
	.add(new Tween(churnChangeText).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 12370)
	.add(new Tween(churnChangeText).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Churn change
	.add(new Tween(churnChange).to({scale: 1}, 400).easing(Easing.Back.Out), 2090)
	.add(new Tween(churnChange).to({opacity: 0.92}, 180).easing(Easing.Quadratic.Out), 2090)
	.add(new Tween(churnChange).to({opacity: 0.92}, 14180), 2270)
	.add(new Tween(churnChange).to({scale: 1}, 4500), 2490)
	.add(new Tween(churnChange).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 6990)
	.add(new Tween(churnChange).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 7170)
	.add(new Tween(churnChange).to({scale: 1}, 4800), 7390)
	.add(new Tween(churnChange).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 12190)
	.add(new Tween(churnChange).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 12370)
	.add(new Tween(churnChange).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Churn name
	.add(new Tween(churnName).to({y: 74}, 500).easing(Easing.Cubic.Out), 1440)
	.add(new Tween(churnName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1440)
	.add(new Tween(churnName).to({opacity: 1}, 14710), 1740)
	.add(new Tween(churnName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Churn card
	.add(new Tween(churnCard).to({y: 94}, 550).easing(Easing.Cubic.Out), 1340)
	.add(new Tween(churnCard).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1340)
	.add(new Tween(churnCard).to({opacity: 1}, 14810), 1640)
	.add(new Tween(churnCard).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Sign-ups 3
	.add(new Tween(signUps3).to({y: 102}, 340).easing(Easing.Back.Out), 11900)
	.add(new Tween(signUps3).to({opacity: 1}, 160).easing(Easing.Quadratic.Out), 11900)
	.add(new Tween(signUps3).to({opacity: 1}, 4390), 12060)
	.add(new Tween(signUps3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Sign-ups 2
	.add(new Tween(signUps2).to({y: 102}, 340).easing(Easing.Back.Out), 6700)
	.add(new Tween(signUps2).to({opacity: 1}, 160).easing(Easing.Quadratic.Out), 6700)
	.add(new Tween(signUps2).to({opacity: 1}, 4960), 6860)
	.add(new Tween(signUps2).to({y: 102}, 4780), 7040)
	.add(new Tween(signUps2).to({y: 90}, 220).easing(Easing.Quadratic.In), 11820)
	.add(new Tween(signUps2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11820)
	// Sign-ups 1
	.add(new Tween(signUps1).to({y: 102}, 500).easing(Easing.Cubic.Out), 1420)
	.add(new Tween(signUps1).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1420)
	.add(new Tween(signUps1).to({opacity: 1}, 4900), 1720)
	.add(new Tween(signUps1).to({y: 102}, 4700), 1920)
	.add(new Tween(signUps1).to({y: 90}, 220).easing(Easing.Quadratic.In), 6620)
	.add(new Tween(signUps1).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 6620)
	// Sign-ups change text
	.add(new Tween(signUpsChangeText).to({scale: 1}, 350).easing(Easing.Back.Out), 2020)
	.add(new Tween(signUpsChangeText).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 2020)
	.add(new Tween(signUpsChangeText).to({opacity: 1}, 14250), 2200)
	.add(new Tween(signUpsChangeText).to({scale: 1}, 4550), 2370)
	.add(new Tween(signUpsChangeText).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 6920)
	.add(new Tween(signUpsChangeText).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 7100)
	.add(new Tween(signUpsChangeText).to({scale: 1}, 4800), 7320)
	.add(new Tween(signUpsChangeText).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 12120)
	.add(new Tween(signUpsChangeText).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 12300)
	.add(new Tween(signUpsChangeText).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Sign-ups change
	.add(new Tween(signUpsChange).to({scale: 1}, 400).easing(Easing.Back.Out), 1970)
	.add(new Tween(signUpsChange).to({opacity: 0.92}, 180).easing(Easing.Quadratic.Out), 1970)
	.add(new Tween(signUpsChange).to({opacity: 0.92}, 14300), 2150)
	.add(new Tween(signUpsChange).to({scale: 1}, 4550), 2370)
	.add(new Tween(signUpsChange).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 6920)
	.add(new Tween(signUpsChange).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 7100)
	.add(new Tween(signUpsChange).to({scale: 1}, 4800), 7320)
	.add(new Tween(signUpsChange).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 12120)
	.add(new Tween(signUpsChange).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 12300)
	.add(new Tween(signUpsChange).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Sign-ups name
	.add(new Tween(signUpsName).to({y: 74}, 500).easing(Easing.Cubic.Out), 1320)
	.add(new Tween(signUpsName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1320)
	.add(new Tween(signUpsName).to({opacity: 1}, 14830), 1620)
	.add(new Tween(signUpsName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Sign-ups card
	.add(new Tween(signUpsCard).to({y: 94}, 550).easing(Easing.Cubic.Out), 1220)
	.add(new Tween(signUpsCard).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1220)
	.add(new Tween(signUpsCard).to({opacity: 1}, 14930), 1520)
	.add(new Tween(signUpsCard).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Visitors 3
	.add(new Tween(visitors3).to({y: 102}, 340).easing(Easing.Back.Out), 11830)
	.add(new Tween(visitors3).to({opacity: 1}, 160).easing(Easing.Quadratic.Out), 11830)
	.add(new Tween(visitors3).to({opacity: 1}, 4460), 11990)
	.add(new Tween(visitors3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Visitors 2
	.add(new Tween(visitors2).to({y: 102}, 340).easing(Easing.Back.Out), 6630)
	.add(new Tween(visitors2).to({opacity: 1}, 160).easing(Easing.Quadratic.Out), 6630)
	.add(new Tween(visitors2).to({opacity: 1}, 4960), 6790)
	.add(new Tween(visitors2).to({y: 102}, 4780), 6970)
	.add(new Tween(visitors2).to({y: 90}, 220).easing(Easing.Quadratic.In), 11750)
	.add(new Tween(visitors2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11750)
	// Visitors 1
	.add(new Tween(visitors1).to({y: 102}, 500).easing(Easing.Cubic.Out), 1300)
	.add(new Tween(visitors1).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1300)
	.add(new Tween(visitors1).to({opacity: 1}, 4950), 1600)
	.add(new Tween(visitors1).to({y: 102}, 4750), 1800)
	.add(new Tween(visitors1).to({y: 90}, 220).easing(Easing.Quadratic.In), 6550)
	.add(new Tween(visitors1).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 6550)
	// Visitors change text
	.add(new Tween(visitorsChangeText).to({scale: 1}, 350).easing(Easing.Back.Out), 1900)
	.add(new Tween(visitorsChangeText).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 1900)
	.add(new Tween(visitorsChangeText).to({opacity: 1}, 14370), 2080)
	.add(new Tween(visitorsChangeText).to({scale: 1}, 4600), 2250)
	.add(new Tween(visitorsChangeText).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 6850)
	.add(new Tween(visitorsChangeText).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 7030)
	.add(new Tween(visitorsChangeText).to({scale: 1}, 4800), 7250)
	.add(new Tween(visitorsChangeText).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 12050)
	.add(new Tween(visitorsChangeText).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 12230)
	.add(new Tween(visitorsChangeText).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Visitors change
	.add(new Tween(visitorsChange).to({scale: 1}, 400).easing(Easing.Back.Out), 1850)
	.add(new Tween(visitorsChange).to({opacity: 0.92}, 180).easing(Easing.Quadratic.Out), 1850)
	.add(new Tween(visitorsChange).to({opacity: 0.92}, 14420), 2030)
	.add(new Tween(visitorsChange).to({scale: 1}, 4600), 2250)
	.add(new Tween(visitorsChange).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 6850)
	.add(new Tween(visitorsChange).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 7030)
	.add(new Tween(visitorsChange).to({scale: 1}, 4800), 7250)
	.add(new Tween(visitorsChange).to({scale: 1.18}, 180).easing(Easing.Sinusoidal.InOut), 12050)
	.add(new Tween(visitorsChange).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 12230)
	.add(new Tween(visitorsChange).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Visitors name
	.add(new Tween(visitorsName).to({y: 74}, 500).easing(Easing.Cubic.Out), 1200)
	.add(new Tween(visitorsName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1200)
	.add(new Tween(visitorsName).to({opacity: 1}, 14950), 1500)
	.add(new Tween(visitorsName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Visitors card
	.add(new Tween(visitorsCard).to({y: 94}, 550).easing(Easing.Cubic.Out), 1100)
	.add(new Tween(visitorsCard).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1100)
	.add(new Tween(visitorsCard).to({opacity: 1}, 15050), 1400)
	.add(new Tween(visitorsCard).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Avatar text
	.add(new Tween(avatarText).to({y: 30}, 500).easing(Easing.Cubic.Out), 980)
	.add(new Tween(avatarText).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 980)
	.add(new Tween(avatarText).to({opacity: 1}, 15170), 1280)
	.add(new Tween(avatarText).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Avatar
	.add(new Tween(avatar).to({scale: 1}, 400).easing(Easing.Back.Out), 900)
	.add(new Tween(avatar).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 900)
	.add(new Tween(avatar).to({opacity: 1}, 15370), 1080)
	.add(new Tween(avatar).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Range text
	.add(new Tween(rangeText).to({y: 30}, 500).easing(Easing.Cubic.Out), 850)
	.add(new Tween(rangeText).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 850)
	.add(new Tween(rangeText).to({opacity: 1}, 15300), 1150)
	.add(new Tween(rangeText).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Range
	.add(new Tween(range).to({y: 30}, 500).easing(Easing.Cubic.Out), 800)
	.add(new Tween(range).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 800)
	.add(new Tween(range).to({opacity: 1}, 15350), 1100)
	.add(new Tween(range).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Title 3
	.add(new Tween(title3).to({x: 140}, 350).easing(Easing.Cubic.Out), 11950)
	.add(new Tween(title3).to({opacity: 1}, 200).easing(Easing.Quadratic.Out), 11950)
	.add(new Tween(title3).to({opacity: 1}, 4300), 12150)
	.add(new Tween(title3).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Title 2
	.add(new Tween(title2).to({x: 140}, 350).easing(Easing.Cubic.Out), 6750)
	.add(new Tween(title2).to({opacity: 1}, 200).easing(Easing.Quadratic.Out), 6750)
	.add(new Tween(title2).to({opacity: 1}, 4800), 6950)
	.add(new Tween(title2).to({x: 140}, 4650), 7100)
	.add(new Tween(title2).to({x: 126}, 250).easing(Easing.Quadratic.In), 11750)
	.add(new Tween(title2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11750)
	// Title
	.add(new Tween(title).to({y: 30}, 500).easing(Easing.Cubic.Out), 600)
	.add(new Tween(title).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 600)
	.add(new Tween(title).to({opacity: 1}, 5650), 900)
	.add(new Tween(title).to({x: 126}, 250).easing(Easing.Quadratic.In), 6550)
	.add(new Tween(title).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 6550)
	// Plan meter edge
	.add(new Tween(planMeterEdge).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Plan meter mask
	.add(new Tween(planMeterMask).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Plan meter used
	.add(new Tween(planMeterUsed).to({x: 57}, 850).easing(Easing.Cubic.Out), 1450)
	.add(new Tween(planMeterUsed).to({opacity: 1}, 100).easing(Easing.Quadratic.Out), 1450)
	.add(new Tween(planMeterUsed).to({opacity: 1}, 14900), 1550)
	.add(new Tween(planMeterUsed).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Plan meter
	.add(new Tween(planMeter).to({opacity: 1}, 220).easing(Easing.Quadratic.Out), 1300)
	.add(new Tween(planMeter).to({opacity: 1}, 14930), 1520)
	.add(new Tween(planMeter).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Plan use
	.add(new Tween(planUse).to({y: 302}, 500).easing(Easing.Cubic.Out), 1270)
	.add(new Tween(planUse).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1270)
	.add(new Tween(planUse).to({opacity: 1}, 14880), 1570)
	.add(new Tween(planUse).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Plan name
	.add(new Tween(planName).to({y: 288}, 500).easing(Easing.Cubic.Out), 1220)
	.add(new Tween(planName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1220)
	.add(new Tween(planName).to({opacity: 1}, 14930), 1520)
	.add(new Tween(planName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Plan
	.add(new Tween(plan).to({y: 300}, 500).easing(Easing.Cubic.Out), 1150)
	.add(new Tween(plan).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 1150)
	.add(new Tween(plan).to({opacity: 1}, 15000), 1450)
	.add(new Tween(plan).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav Settings
	.add(new Tween(navSettings).to({y: 198}, 500).easing(Easing.Cubic.Out), 1020)
	.add(new Tween(navSettings).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 1020)
	.add(new Tween(navSettings).to({opacity: 0.45}, 15130), 1320)
	.add(new Tween(navSettings).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav Settings icon
	.add(new Tween(navSettingsIcon).to({y: 198}, 500).easing(Easing.Cubic.Out), 990)
	.add(new Tween(navSettingsIcon).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 990)
	.add(new Tween(navSettingsIcon).to({opacity: 0.45}, 15160), 1290)
	.add(new Tween(navSettingsIcon).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav Teams
	.add(new Tween(navTeams).to({y: 168}, 500).easing(Easing.Cubic.Out), 960)
	.add(new Tween(navTeams).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 960)
	.add(new Tween(navTeams).to({opacity: 0.45}, 15190), 1260)
	.add(new Tween(navTeams).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav Teams icon
	.add(new Tween(navTeamsIcon).to({y: 168}, 500).easing(Easing.Cubic.Out), 930)
	.add(new Tween(navTeamsIcon).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 930)
	.add(new Tween(navTeamsIcon).to({opacity: 0.45}, 15220), 1230)
	.add(new Tween(navTeamsIcon).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav Revenue
	.add(new Tween(navRevenue).to({y: 138}, 500).easing(Easing.Cubic.Out), 900)
	.add(new Tween(navRevenue).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 900)
	.add(new Tween(navRevenue).to({opacity: 0.45}, 10550), 1200)
	.add(new Tween(navRevenue).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 11750)
	.add(new Tween(navRevenue).to({opacity: 1}, 4400), 12050)
	.add(new Tween(navRevenue).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav Revenue icon
	.add(new Tween(navRevenueIcon).to({y: 138}, 500).easing(Easing.Cubic.Out), 870)
	.add(new Tween(navRevenueIcon).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 870)
	.add(new Tween(navRevenueIcon).to({opacity: 0.45}, 10580), 1170)
	.add(new Tween(navRevenueIcon).to({scale: 1.6}, 180).easing(Easing.Sinusoidal.InOut), 11750)
	.add(new Tween(navRevenueIcon).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 11750)
	.add(new Tween(navRevenueIcon).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 11930)
	.add(new Tween(navRevenueIcon).to({opacity: 1}, 4400), 12050)
	.add(new Tween(navRevenueIcon).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav Traffic
	.add(new Tween(navTraffic).to({y: 108}, 500).easing(Easing.Cubic.Out), 840)
	.add(new Tween(navTraffic).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 840)
	.add(new Tween(navTraffic).to({opacity: 0.45}, 5410), 1140)
	.add(new Tween(navTraffic).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 6550)
	.add(new Tween(navTraffic).to({opacity: 1}, 4900), 6850)
	.add(new Tween(navTraffic).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 11750)
	.add(new Tween(navTraffic).to({opacity: 0.45}, 4400), 12050)
	.add(new Tween(navTraffic).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav Traffic icon
	.add(new Tween(navTrafficIcon).to({y: 108}, 500).easing(Easing.Cubic.Out), 810)
	.add(new Tween(navTrafficIcon).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 810)
	.add(new Tween(navTrafficIcon).to({opacity: 0.45}, 5440), 1110)
	.add(new Tween(navTrafficIcon).to({scale: 1.6}, 180).easing(Easing.Sinusoidal.InOut), 6550)
	.add(new Tween(navTrafficIcon).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 6550)
	.add(new Tween(navTrafficIcon).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 6730)
	.add(new Tween(navTrafficIcon).to({opacity: 1}, 4900), 6850)
	.add(new Tween(navTrafficIcon).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 11750)
	.add(new Tween(navTrafficIcon).to({opacity: 0.45}, 4400), 12050)
	.add(new Tween(navTrafficIcon).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav Overview
	.add(new Tween(navOverview).to({y: 78}, 500).easing(Easing.Cubic.Out), 780)
	.add(new Tween(navOverview).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 780)
	.add(new Tween(navOverview).to({opacity: 1}, 5470), 1080)
	.add(new Tween(navOverview).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 6550)
	.add(new Tween(navOverview).to({opacity: 0.45}, 9600), 6850)
	.add(new Tween(navOverview).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav Overview icon
	.add(new Tween(navOverviewIcon).to({y: 78}, 500).easing(Easing.Cubic.Out), 750)
	.add(new Tween(navOverviewIcon).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 750)
	.add(new Tween(navOverviewIcon).to({opacity: 1}, 5500), 1050)
	.add(new Tween(navOverviewIcon).to({opacity: 0.45}, 300).easing(Easing.Quadratic.Out), 6550)
	.add(new Tween(navOverviewIcon).to({opacity: 0.45}, 9600), 6850)
	.add(new Tween(navOverviewIcon).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Nav active
	.add(new Tween(navActive).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 950)
	.add(new Tween(navActive).to({opacity: 1}, 15250), 1200)
	.add(new Tween(navActive).to({y: 108}, 400).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 6550)
	.add(new Tween(navActive).to({y: 108}, 4800), 6950)
	.add(new Tween(navActive).to({y: 138}, 400).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 11750)
	.add(new Tween(navActive).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Logo name
	.add(new Tween(logoName).to({y: 34}, 500).easing(Easing.Cubic.Out), 580)
	.add(new Tween(logoName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 580)
	.add(new Tween(logoName).to({opacity: 1}, 15570), 880)
	.add(new Tween(logoName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Logo
	.add(new Tween(logo).to({scale: 1}, 450).easing(Easing.Back.Out), 500)
	.add(new Tween(logo).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 500)
	.add(new Tween(logo).to({opacity: 1}, 15770), 680)
	.add(new Tween(logo).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
	// Side bar
	.add(new Tween(sideBar).to({x: 68}, 600).easing(Easing.Cubic.Out), 150)
	.add(new Tween(sideBar).to({opacity: 1}, 400).easing(Easing.Quadratic.Out), 150)
	.add(new Tween(sideBar).to({opacity: 1}, 15900), 550)
	.add(new Tween(sideBar).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 16450)
