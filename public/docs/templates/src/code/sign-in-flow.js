// Sign-in flow: a button, a form, a code and a profile.
// A template for the tween.js timeline editor: it comes in a templates pack (File › Import templates).

import {Easing, cubicBezier, Timeline, Tween} from '@tweenjs/tween.js'

const pointer = {
	name: 'Pointer',
	shape: 'circle',
	color: '#17181c',
	width: 15,
	height: 15,
	x: 520,
	y: 318,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const pointerEdge = {
	name: 'Pointer edge',
	shape: 'circle',
	color: '#ffffff',
	width: 20,
	height: 20,
	x: 520,
	y: 318,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const messageText = {
	name: 'Message text',
	shape: 'text',
	color: '#ffffff',
	width: 80,
	height: 11,
	text: 'Welcome back, Ada',
	x: 326,
	y: -24,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const messageDot = {
	name: 'Message dot',
	shape: 'circle',
	color: '#1fa971',
	width: 9,
	height: 9,
	x: 234,
	y: -24,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const message = {
	name: 'Message',
	shape: 'rect',
	color: '#101114',
	width: 214,
	height: 34,
	radius: 17,
	x: 320,
	y: -24,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const badge4 = {
	name: 'Badge 4',
	shape: 'text',
	color: '#ffffff',
	width: 80,
	height: 10,
	text: '4',
	x: 457,
	y: 63,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const badge3 = {
	name: 'Badge 3',
	shape: 'text',
	color: '#ffffff',
	width: 80,
	height: 10,
	text: '3',
	x: 457,
	y: 55,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const badge = {
	name: 'Badge',
	shape: 'circle',
	color: '#f0483e',
	width: 17,
	height: 17,
	x: 457,
	y: 55,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const bellClapper = {
	name: 'Bell clapper',
	shape: 'circle',
	color: '#101114',
	width: 4,
	height: 4,
	x: 446,
	y: 76,
	scale: 0.4,
	rotation: 0,
	opacity: 0,
}
const bellRim = {
	name: 'Bell rim',
	shape: 'rect',
	color: '#101114',
	width: 18,
	height: 3,
	radius: 1.5,
	x: 446,
	y: 72,
	scale: 0.4,
	rotation: 0,
	opacity: 0,
}
const bell = {
	name: 'Bell',
	shape: 'rect',
	color: '#101114',
	width: 12,
	height: 9,
	radius: 2,
	x: 446,
	y: 66,
	scale: 0.4,
	rotation: 0,
	opacity: 0,
}
const bellTop = {
	name: 'Bell top',
	shape: 'circle',
	color: '#101114',
	width: 12,
	height: 12,
	x: 446,
	y: 62,
	scale: 0.4,
	rotation: 0,
	opacity: 0,
}
const bellGround = {
	name: 'Bell ground',
	shape: 'circle',
	color: '#f1f1ec',
	width: 34,
	height: 34,
	x: 446,
	y: 66,
	scale: 0.4,
	rotation: 0,
	opacity: 0,
}
const statAlertsName = {
	name: 'Stat alerts name',
	shape: 'text',
	color: '#8d8d86',
	width: 80,
	height: 9,
	text: 'alerts',
	x: 408,
	y: 249,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const statAlertsValue = {
	name: 'Stat alerts value',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 16,
	text: '9',
	x: 408,
	y: 232,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const statAlerts = {
	name: 'Stat alerts',
	shape: 'rect',
	color: '#f1f1ec',
	width: 78,
	height: 48,
	radius: 11,
	x: 408,
	y: 242,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const statTeamsName = {
	name: 'Stat teams name',
	shape: 'text',
	color: '#8d8d86',
	width: 80,
	height: 9,
	text: 'teams',
	x: 320,
	y: 249,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const statTeamsValue = {
	name: 'Stat teams value',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 16,
	text: '24',
	x: 320,
	y: 232,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const statTeams = {
	name: 'Stat teams',
	shape: 'rect',
	color: '#f1f1ec',
	width: 78,
	height: 48,
	radius: 11,
	x: 320,
	y: 242,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const statPostsName = {
	name: 'Stat posts name',
	shape: 'text',
	color: '#8d8d86',
	width: 80,
	height: 9,
	text: 'posts',
	x: 232,
	y: 249,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const statPostsValue = {
	name: 'Stat posts value',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 16,
	text: '128',
	x: 232,
	y: 232,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const statPosts = {
	name: 'Stat posts',
	shape: 'rect',
	color: '#f1f1ec',
	width: 78,
	height: 48,
	radius: 11,
	x: 232,
	y: 242,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const role = {
	name: 'Role',
	shape: 'text',
	color: '#8d8d86',
	width: 80,
	height: 11,
	text: 'Analytical engines',
	x: 320,
	y: 192,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const name = {
	name: 'Name',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 18,
	text: 'Ada Lovelace',
	x: 320,
	y: 172,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const initials = {
	name: 'Initials',
	shape: 'text',
	color: '#ffffff',
	width: 80,
	height: 21,
	text: 'AL',
	x: 320,
	y: 106,
	scale: 0.5,
	rotation: 0,
	opacity: 0,
}
const avatar = {
	name: 'Avatar',
	shape: 'circle',
	color: '#2f6bff',
	width: 60,
	height: 60,
	x: 320,
	y: 106,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const avatarHalo = {
	name: 'Avatar halo',
	shape: 'circle',
	color: '#dde6ff',
	width: 74,
	height: 74,
	x: 320,
	y: 106,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const waiting3 = {
	name: 'Waiting 3',
	shape: 'circle',
	color: '#1fa971',
	width: 7,
	height: 7,
	x: 332,
	y: 224,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const waiting2 = {
	name: 'Waiting 2',
	shape: 'circle',
	color: '#1fa971',
	width: 7,
	height: 7,
	x: 320,
	y: 224,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const waiting1 = {
	name: 'Waiting 1',
	shape: 'circle',
	color: '#1fa971',
	width: 7,
	height: 7,
	x: 308,
	y: 224,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const code6 = {
	name: 'Code 6',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 20,
	text: '6',
	x: 430,
	y: 161,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const code5 = {
	name: 'Code 5',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 20,
	text: '1',
	x: 386,
	y: 161,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const code4 = {
	name: 'Code 4',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 20,
	text: '9',
	x: 342,
	y: 161,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const code3 = {
	name: 'Code 3',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 20,
	text: '2',
	x: 298,
	y: 161,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const code2 = {
	name: 'Code 2',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 20,
	text: '8',
	x: 254,
	y: 161,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const code1 = {
	name: 'Code 1',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 20,
	text: '4',
	x: 210,
	y: 161,
	scale: 0.3,
	rotation: 0,
	opacity: 0,
}
const codeMarker = {
	name: 'Code marker',
	shape: 'rect',
	color: '#2f6bff',
	width: 22,
	height: 3,
	radius: 1.5,
	x: 210,
	y: 178,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeRight6 = {
	name: 'Code right 6',
	shape: 'rect',
	color: '#d5f2e4',
	width: 36,
	height: 46,
	radius: 9,
	x: 430,
	y: 162,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeRight5 = {
	name: 'Code right 5',
	shape: 'rect',
	color: '#d5f2e4',
	width: 36,
	height: 46,
	radius: 9,
	x: 386,
	y: 162,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeRight4 = {
	name: 'Code right 4',
	shape: 'rect',
	color: '#d5f2e4',
	width: 36,
	height: 46,
	radius: 9,
	x: 342,
	y: 162,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeRight3 = {
	name: 'Code right 3',
	shape: 'rect',
	color: '#d5f2e4',
	width: 36,
	height: 46,
	radius: 9,
	x: 298,
	y: 162,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeRight2 = {
	name: 'Code right 2',
	shape: 'rect',
	color: '#d5f2e4',
	width: 36,
	height: 46,
	radius: 9,
	x: 254,
	y: 162,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeRight1 = {
	name: 'Code right 1',
	shape: 'rect',
	color: '#d5f2e4',
	width: 36,
	height: 46,
	radius: 9,
	x: 210,
	y: 162,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeBox6 = {
	name: 'Code box 6',
	shape: 'rect',
	color: '#f1f1ec',
	width: 36,
	height: 46,
	radius: 9,
	x: 430,
	y: 176,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeBox5 = {
	name: 'Code box 5',
	shape: 'rect',
	color: '#f1f1ec',
	width: 36,
	height: 46,
	radius: 9,
	x: 386,
	y: 176,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeBox4 = {
	name: 'Code box 4',
	shape: 'rect',
	color: '#f1f1ec',
	width: 36,
	height: 46,
	radius: 9,
	x: 342,
	y: 176,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeBox3 = {
	name: 'Code box 3',
	shape: 'rect',
	color: '#f1f1ec',
	width: 36,
	height: 46,
	radius: 9,
	x: 298,
	y: 176,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeBox2 = {
	name: 'Code box 2',
	shape: 'rect',
	color: '#f1f1ec',
	width: 36,
	height: 46,
	radius: 9,
	x: 254,
	y: 176,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const codeBox1 = {
	name: 'Code box 1',
	shape: 'rect',
	color: '#f1f1ec',
	width: 36,
	height: 46,
	radius: 9,
	x: 210,
	y: 176,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const subtitle2 = {
	name: 'Subtitle 2',
	shape: 'text',
	color: '#8d8d86',
	width: 80,
	height: 11,
	text: 'We sent a 6-digit code',
	align: 'left',
	x: 192,
	y: 116,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const title2 = {
	name: 'Title 2',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 19,
	text: 'Check your email',
	align: 'left',
	x: 192,
	y: 94,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const click2 = {
	name: 'Click 2',
	shape: 'circle',
	color: '#2f6bff',
	width: 44,
	height: 44,
	x: 350,
	y: 254,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const continueText = {
	name: 'Continue text',
	shape: 'text',
	color: '#ffffff',
	width: 80,
	height: 12,
	text: 'Continue',
	x: 320,
	y: 262,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const continueLayer = {
	name: 'Continue',
	shape: 'rect',
	color: '#101114',
	width: 256,
	height: 34,
	radius: 10,
	x: 320,
	y: 262,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const password10 = {
	name: 'Password 10',
	shape: 'circle',
	color: '#101114',
	width: 7,
	height: 7,
	x: 313,
	y: 201,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const password9 = {
	name: 'Password 9',
	shape: 'circle',
	color: '#101114',
	width: 7,
	height: 7,
	x: 300,
	y: 201,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const password8 = {
	name: 'Password 8',
	shape: 'circle',
	color: '#101114',
	width: 7,
	height: 7,
	x: 287,
	y: 201,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const password7 = {
	name: 'Password 7',
	shape: 'circle',
	color: '#101114',
	width: 7,
	height: 7,
	x: 274,
	y: 201,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const password6 = {
	name: 'Password 6',
	shape: 'circle',
	color: '#101114',
	width: 7,
	height: 7,
	x: 261,
	y: 201,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const password5 = {
	name: 'Password 5',
	shape: 'circle',
	color: '#101114',
	width: 7,
	height: 7,
	x: 248,
	y: 201,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const password4 = {
	name: 'Password 4',
	shape: 'circle',
	color: '#101114',
	width: 7,
	height: 7,
	x: 235,
	y: 201,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const password3 = {
	name: 'Password 3',
	shape: 'circle',
	color: '#101114',
	width: 7,
	height: 7,
	x: 222,
	y: 201,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const password2 = {
	name: 'Password 2',
	shape: 'circle',
	color: '#101114',
	width: 7,
	height: 7,
	x: 209,
	y: 201,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const password1 = {
	name: 'Password 1',
	shape: 'circle',
	color: '#101114',
	width: 7,
	height: 7,
	x: 196,
	y: 201,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const passwordFocus = {
	name: 'Password focus',
	shape: 'rect',
	color: '#2f6bff',
	width: 256,
	height: 2,
	radius: 1,
	x: 320,
	y: 215,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const passwordLine = {
	name: 'Password line',
	shape: 'rect',
	color: '#deded7',
	width: 256,
	height: 2,
	radius: 1,
	x: 320,
	y: 215,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const passwordLabel = {
	name: 'Password label',
	shape: 'text',
	color: '#8d8d86',
	width: 80,
	height: 8,
	text: 'PASSWORD',
	align: 'left',
	x: 192,
	y: 192,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const emailCaret = {
	name: 'Email caret',
	shape: 'rect',
	color: '#2f6bff',
	width: 2,
	height: 17,
	radius: 1,
	x: 191,
	y: 149,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const emailCover = {
	name: 'Email cover',
	shape: 'rect',
	color: '#ffffff',
	width: 147.776,
	height: 21,
	radius: 0,
	x: 263.888,
	y: 149,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const email = {
	name: 'Email',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 13,
	text: 'ada@lovelace.dev',
	align: 'left',
	x: 192,
	y: 149,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const emailFocus = {
	name: 'Email focus',
	shape: 'rect',
	color: '#2f6bff',
	width: 256,
	height: 2,
	radius: 1,
	x: 320,
	y: 163,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const emailLine = {
	name: 'Email line',
	shape: 'rect',
	color: '#deded7',
	width: 256,
	height: 2,
	radius: 1,
	x: 320,
	y: 163,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const emailLabel = {
	name: 'Email label',
	shape: 'text',
	color: '#8d8d86',
	width: 80,
	height: 8,
	text: 'EMAIL',
	align: 'left',
	x: 192,
	y: 140,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const subtitle = {
	name: 'Subtitle',
	shape: 'text',
	color: '#8d8d86',
	width: 80,
	height: 11,
	text: 'Sign in to continue',
	align: 'left',
	x: 192,
	y: 116,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const title = {
	name: 'Title',
	shape: 'text',
	color: '#101114',
	width: 80,
	height: 19,
	text: 'Welcome back',
	align: 'left',
	x: 192,
	y: 94,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const card = {
	name: 'Card',
	shape: 'rect',
	color: '#ffffff',
	width: 316,
	height: 258,
	radius: 20,
	x: 320,
	y: 180,
	scale: 0.42,
	rotation: 0,
	opacity: 0,
}
const cardShadow = {
	name: 'Card shadow',
	shape: 'rect',
	color: '#d6d6cf',
	width: 316,
	height: 262,
	radius: 22,
	x: 320,
	y: 188,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const click1 = {
	name: 'Click 1',
	shape: 'circle',
	color: '#2f6bff',
	width: 44,
	height: 44,
	x: 344,
	y: 186,
	scale: 0.2,
	rotation: 0,
	opacity: 0,
}
const buttonText = {
	name: 'Button text',
	shape: 'text',
	color: '#ffffff',
	width: 80,
	height: 21,
	text: 'Sign in',
	x: 320,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const button = {
	name: 'Button',
	shape: 'rect',
	color: '#101114',
	width: 190,
	height: 58,
	radius: 29,
	x: 320,
	y: 180,
	scale: 0.4,
	rotation: 0,
	opacity: 0,
}
const buttonShadow = {
	name: 'Button shadow',
	shape: 'rect',
	color: '#c9c9c2',
	width: 190,
	height: 58,
	radius: 29,
	x: 320,
	y: 187,
	scale: 1,
	rotation: 0,
	opacity: 0,
}
const grid59 = {
	name: 'Grid 5.9',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 600,
	y: 320,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid58 = {
	name: 'Grid 5.8',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 530,
	y: 320,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid57 = {
	name: 'Grid 5.7',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 460,
	y: 320,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid56 = {
	name: 'Grid 5.6',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 390,
	y: 320,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid55 = {
	name: 'Grid 5.5',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 320,
	y: 320,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid54 = {
	name: 'Grid 5.4',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 250,
	y: 320,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid53 = {
	name: 'Grid 5.3',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 180,
	y: 320,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid52 = {
	name: 'Grid 5.2',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 110,
	y: 320,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid51 = {
	name: 'Grid 5.1',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 40,
	y: 320,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid49 = {
	name: 'Grid 4.9',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 600,
	y: 250,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid48 = {
	name: 'Grid 4.8',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 530,
	y: 250,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid47 = {
	name: 'Grid 4.7',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 460,
	y: 250,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid46 = {
	name: 'Grid 4.6',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 390,
	y: 250,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid45 = {
	name: 'Grid 4.5',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 320,
	y: 250,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid44 = {
	name: 'Grid 4.4',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 250,
	y: 250,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid43 = {
	name: 'Grid 4.3',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 180,
	y: 250,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid42 = {
	name: 'Grid 4.2',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 110,
	y: 250,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid41 = {
	name: 'Grid 4.1',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 40,
	y: 250,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid39 = {
	name: 'Grid 3.9',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 600,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid38 = {
	name: 'Grid 3.8',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 530,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid37 = {
	name: 'Grid 3.7',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 460,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid36 = {
	name: 'Grid 3.6',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 390,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid35 = {
	name: 'Grid 3.5',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 320,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid34 = {
	name: 'Grid 3.4',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 250,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid33 = {
	name: 'Grid 3.3',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 180,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid32 = {
	name: 'Grid 3.2',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 110,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid31 = {
	name: 'Grid 3.1',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 40,
	y: 180,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid29 = {
	name: 'Grid 2.9',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 600,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid28 = {
	name: 'Grid 2.8',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 530,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid27 = {
	name: 'Grid 2.7',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 460,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid26 = {
	name: 'Grid 2.6',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 390,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid25 = {
	name: 'Grid 2.5',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 320,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid24 = {
	name: 'Grid 2.4',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 250,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid23 = {
	name: 'Grid 2.3',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 180,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid22 = {
	name: 'Grid 2.2',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 110,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid21 = {
	name: 'Grid 2.1',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 40,
	y: 110,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid19 = {
	name: 'Grid 1.9',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 600,
	y: 40,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid18 = {
	name: 'Grid 1.8',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 530,
	y: 40,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid17 = {
	name: 'Grid 1.7',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 460,
	y: 40,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid16 = {
	name: 'Grid 1.6',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 390,
	y: 40,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid15 = {
	name: 'Grid 1.5',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 320,
	y: 40,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid14 = {
	name: 'Grid 1.4',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 250,
	y: 40,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid13 = {
	name: 'Grid 1.3',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 180,
	y: 40,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid12 = {
	name: 'Grid 1.2',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 110,
	y: 40,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const grid11 = {
	name: 'Grid 1.1',
	shape: 'circle',
	color: '#cfcfc8',
	width: 3,
	height: 3,
	x: 40,
	y: 40,
	scale: 1,
	rotation: 0,
	opacity: 1,
}
const ground = {
	name: 'Ground',
	shape: 'rect',
	color: '#ecece7',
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
	pointer,
	pointerEdge,
	messageText,
	messageDot,
	message,
	badge4,
	badge3,
	badge,
	bellClapper,
	bellRim,
	bell,
	bellTop,
	bellGround,
	statAlertsName,
	statAlertsValue,
	statAlerts,
	statTeamsName,
	statTeamsValue,
	statTeams,
	statPostsName,
	statPostsValue,
	statPosts,
	role,
	name,
	initials,
	avatar,
	avatarHalo,
	waiting3,
	waiting2,
	waiting1,
	code6,
	code5,
	code4,
	code3,
	code2,
	code1,
	codeMarker,
	codeRight6,
	codeRight5,
	codeRight4,
	codeRight3,
	codeRight2,
	codeRight1,
	codeBox6,
	codeBox5,
	codeBox4,
	codeBox3,
	codeBox2,
	codeBox1,
	subtitle2,
	title2,
	click2,
	continueText,
	continueLayer,
	password10,
	password9,
	password8,
	password7,
	password6,
	password5,
	password4,
	password3,
	password2,
	password1,
	passwordFocus,
	passwordLine,
	passwordLabel,
	emailCaret,
	emailCover,
	email,
	emailFocus,
	emailLine,
	emailLabel,
	subtitle,
	title,
	card,
	cardShadow,
	click1,
	buttonText,
	button,
	buttonShadow,
	grid59,
	grid58,
	grid57,
	grid56,
	grid55,
	grid54,
	grid53,
	grid52,
	grid51,
	grid49,
	grid48,
	grid47,
	grid46,
	grid45,
	grid44,
	grid43,
	grid42,
	grid41,
	grid39,
	grid38,
	grid37,
	grid36,
	grid35,
	grid34,
	grid33,
	grid32,
	grid31,
	grid29,
	grid28,
	grid27,
	grid26,
	grid25,
	grid24,
	grid23,
	grid22,
	grid21,
	grid19,
	grid18,
	grid17,
	grid16,
	grid15,
	grid14,
	grid13,
	grid12,
	grid11,
	ground,
]
export const duration = 16400

export const timeline = new Timeline()
	// Pointer
	.add(new Tween(pointer).to({opacity: 1}, 250).easing(Easing.Quadratic.Out), 900)
	.add(new Tween(pointer).to({x: 344}, 750).easing(Easing.Cubic.InOut), 1000)
	.add(new Tween(pointer).to({y: 186}, 750).easing(Easing.Quartic.InOut), 1000)
	.add(new Tween(pointer).to({opacity: 1}, 14050), 1150)
	.add(new Tween(pointer).to({x: 344, y: 186}, 750), 1750)
	.add(new Tween(pointer).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 1850)
	.add(new Tween(pointer).to({scale: 1}, 270).easing(Easing.Back.Out), 1940)
	.add(new Tween(pointer).to({scale: 1}, 4540), 2210)
	.add(new Tween(pointer).to({x: 416}, 700).easing(Easing.Cubic.InOut), 2500)
	.add(new Tween(pointer).to({y: 150}, 700).easing(Easing.Quartic.InOut), 2500)
	.add(new Tween(pointer).to({x: 416, y: 150}, 1700), 3200)
	.add(new Tween(pointer).to({x: 416}, 250).easing(Easing.Cubic.InOut), 4900)
	.add(new Tween(pointer).to({y: 202}, 250).easing(Easing.Quartic.InOut), 4900)
	.add(new Tween(pointer).to({x: 416, y: 202}, 950), 5150)
	.add(new Tween(pointer).to({x: 350}, 550).easing(Easing.Cubic.InOut), 6100)
	.add(new Tween(pointer).to({y: 254}, 550).easing(Easing.Quartic.InOut), 6100)
	.add(new Tween(pointer).to({x: 350, y: 254}, 550), 6650)
	.add(new Tween(pointer).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 6750)
	.add(new Tween(pointer).to({scale: 1}, 270).easing(Easing.Back.Out), 6840)
	.add(new Tween(pointer).to({x: 470}, 700).easing(Easing.Cubic.InOut), 7200)
	.add(new Tween(pointer).to({y: 250}, 700).easing(Easing.Quartic.InOut), 7200)
	.add(new Tween(pointer).to({x: 470, y: 250}, 4600), 7900)
	.add(new Tween(pointer).to({x: 468}, 450).easing(Easing.Cubic.InOut), 12500)
	.add(new Tween(pointer).to({y: 90}, 450).easing(Easing.Quartic.InOut), 12500)
	.add(new Tween(pointer).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 15200)
	// Pointer edge
	.add(new Tween(pointerEdge).to({opacity: 0.9}, 250).easing(Easing.Quadratic.Out), 900)
	.add(new Tween(pointerEdge).to({x: 344}, 750).easing(Easing.Cubic.InOut), 1000)
	.add(new Tween(pointerEdge).to({y: 186}, 750).easing(Easing.Quartic.InOut), 1000)
	.add(new Tween(pointerEdge).to({opacity: 0.9}, 14050), 1150)
	.add(new Tween(pointerEdge).to({x: 344, y: 186}, 750), 1750)
	.add(new Tween(pointerEdge).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 1850)
	.add(new Tween(pointerEdge).to({scale: 1}, 270).easing(Easing.Back.Out), 1940)
	.add(new Tween(pointerEdge).to({scale: 1}, 4540), 2210)
	.add(new Tween(pointerEdge).to({x: 416}, 700).easing(Easing.Cubic.InOut), 2500)
	.add(new Tween(pointerEdge).to({y: 150}, 700).easing(Easing.Quartic.InOut), 2500)
	.add(new Tween(pointerEdge).to({x: 416, y: 150}, 1700), 3200)
	.add(new Tween(pointerEdge).to({x: 416}, 250).easing(Easing.Cubic.InOut), 4900)
	.add(new Tween(pointerEdge).to({y: 202}, 250).easing(Easing.Quartic.InOut), 4900)
	.add(new Tween(pointerEdge).to({x: 416, y: 202}, 950), 5150)
	.add(new Tween(pointerEdge).to({x: 350}, 550).easing(Easing.Cubic.InOut), 6100)
	.add(new Tween(pointerEdge).to({y: 254}, 550).easing(Easing.Quartic.InOut), 6100)
	.add(new Tween(pointerEdge).to({x: 350, y: 254}, 550), 6650)
	.add(new Tween(pointerEdge).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 6750)
	.add(new Tween(pointerEdge).to({scale: 1}, 270).easing(Easing.Back.Out), 6840)
	.add(new Tween(pointerEdge).to({x: 470}, 700).easing(Easing.Cubic.InOut), 7200)
	.add(new Tween(pointerEdge).to({y: 250}, 700).easing(Easing.Quartic.InOut), 7200)
	.add(new Tween(pointerEdge).to({x: 470, y: 250}, 4600), 7900)
	.add(new Tween(pointerEdge).to({x: 468}, 450).easing(Easing.Cubic.InOut), 12500)
	.add(new Tween(pointerEdge).to({y: 90}, 450).easing(Easing.Quartic.InOut), 12500)
	.add(new Tween(pointerEdge).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 15200)
	// Message text
	.add(new Tween(messageText).to({y: 26}, 550).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 13500)
	.add(new Tween(messageText).to({y: 26}, 1250), 14050)
	.add(new Tween(messageText).to({y: -24}, 350).easing(Easing.Cubic.In), 15300)
	.add(new Tween(messageText).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Message dot
	.add(new Tween(messageDot).to({y: 26}, 550).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 13500)
	.add(new Tween(messageDot).to({y: 26}, 1250), 14050)
	.add(new Tween(messageDot).to({y: -24}, 350).easing(Easing.Cubic.In), 15300)
	.add(new Tween(messageDot).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Message
	.add(new Tween(message).to({y: 26}, 550).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 13500)
	.add(new Tween(message).to({y: 26}, 1250), 14050)
	.add(new Tween(message).to({y: -24}, 350).easing(Easing.Cubic.In), 15300)
	.add(new Tween(message).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Badge 4
	.add(new Tween(badge4).to({y: 55}, 250).easing(Easing.Back.Out), 14050)
	.add(new Tween(badge4).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 14050)
	.add(new Tween(badge4).to({opacity: 1}, 1550), 14200)
	.add(new Tween(badge4).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Badge 3
	.add(new Tween(badge3).to({scale: 1}, 300).easing(Easing.Back.Out), 13220)
	.add(new Tween(badge3).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 13220)
	.add(new Tween(badge3).to({opacity: 1}, 600), 13400)
	.add(new Tween(badge3).to({y: 47}, 200).easing(Easing.Quadratic.In), 14000)
	.add(new Tween(badge3).to({opacity: 0}, 180).easing(Easing.Quadratic.In), 14000)
	// Badge
	.add(new Tween(badge).to({scale: 1}, 400).easing(Easing.Back.Out), 13150)
	.add(new Tween(badge).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 13150)
	.add(new Tween(badge).to({opacity: 1}, 2420), 13330)
	.add(new Tween(badge).to({scale: 1}, 500), 13550)
	.add(new Tween(badge).to({scale: 1.25}, 180).easing(Easing.Sinusoidal.InOut), 14050)
	.add(new Tween(badge).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 14230)
	.add(new Tween(badge).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Bell clapper
	.add(new Tween(bellClapper).to({scale: 1}, 400).easing(Easing.Back.Out), 12300)
	.add(new Tween(bellClapper).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 12300)
	.add(new Tween(bellClapper).to({opacity: 1}, 3270), 12480)
	.add(new Tween(bellClapper).to({x: 439.82, rotation: 18}, 110).easing(Easing.Sinusoidal.InOut), 12950)
	.add(new Tween(bellClapper).to({x: 451.176, rotation: -15}, 110).easing(Easing.Sinusoidal.InOut), 13060)
	.add(new Tween(bellClapper).to({x: 442.527, rotation: 10}, 110).easing(Easing.Sinusoidal.InOut), 13170)
	.add(new Tween(bellClapper).to({x: 448.091, rotation: -6}, 110).easing(Easing.Sinusoidal.InOut), 13280)
	.add(new Tween(bellClapper).to({x: 446, rotation: 0}, 110).easing(Easing.Sinusoidal.InOut), 13390)
	.add(new Tween(bellClapper).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Bell rim
	.add(new Tween(bellRim).to({scale: 1}, 400).easing(Easing.Back.Out), 12300)
	.add(new Tween(bellRim).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 12300)
	.add(new Tween(bellRim).to({opacity: 1}, 3270), 12480)
	.add(new Tween(bellRim).to({x: 441.056, rotation: 18}, 110).easing(Easing.Sinusoidal.InOut), 12950)
	.add(new Tween(bellRim).to({x: 450.141, rotation: -15}, 110).easing(Easing.Sinusoidal.InOut), 13060)
	.add(new Tween(bellRim).to({x: 443.222, rotation: 10}, 110).easing(Easing.Sinusoidal.InOut), 13170)
	.add(new Tween(bellRim).to({x: 447.672, rotation: -6}, 110).easing(Easing.Sinusoidal.InOut), 13280)
	.add(new Tween(bellRim).to({x: 446, rotation: 0}, 110).easing(Easing.Sinusoidal.InOut), 13390)
	.add(new Tween(bellRim).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Bell
	.add(new Tween(bell).to({scale: 1}, 400).easing(Easing.Back.Out), 12300)
	.add(new Tween(bell).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 12300)
	.add(new Tween(bell).to({opacity: 1}, 3270), 12480)
	.add(new Tween(bell).to({x: 442.91, rotation: 18}, 110).easing(Easing.Sinusoidal.InOut), 12950)
	.add(new Tween(bell).to({x: 448.588, rotation: -15}, 110).easing(Easing.Sinusoidal.InOut), 13060)
	.add(new Tween(bell).to({x: 444.264, rotation: 10}, 110).easing(Easing.Sinusoidal.InOut), 13170)
	.add(new Tween(bell).to({x: 447.045, rotation: -6}, 110).easing(Easing.Sinusoidal.InOut), 13280)
	.add(new Tween(bell).to({x: 446, rotation: 0}, 110).easing(Easing.Sinusoidal.InOut), 13390)
	.add(new Tween(bell).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Bell top
	.add(new Tween(bellTop).to({scale: 1}, 400).easing(Easing.Back.Out), 12300)
	.add(new Tween(bellTop).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 12300)
	.add(new Tween(bellTop).to({opacity: 1}, 3270), 12480)
	.add(new Tween(bellTop).to({x: 444.146, rotation: 18}, 110).easing(Easing.Sinusoidal.InOut), 12950)
	.add(new Tween(bellTop).to({x: 447.553, rotation: -15}, 110).easing(Easing.Sinusoidal.InOut), 13060)
	.add(new Tween(bellTop).to({x: 444.958, rotation: 10}, 110).easing(Easing.Sinusoidal.InOut), 13170)
	.add(new Tween(bellTop).to({x: 446.627, rotation: -6}, 110).easing(Easing.Sinusoidal.InOut), 13280)
	.add(new Tween(bellTop).to({x: 446, rotation: 0}, 110).easing(Easing.Sinusoidal.InOut), 13390)
	.add(new Tween(bellTop).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Bell ground
	.add(new Tween(bellGround).to({scale: 1}, 400).easing(Easing.Back.Out), 12300)
	.add(new Tween(bellGround).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 12300)
	.add(new Tween(bellGround).to({opacity: 1}, 3270), 12480)
	.add(new Tween(bellGround).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Stat alerts name
	.add(new Tween(statAlertsName).to({y: 239}, 500).easing(Easing.Cubic.Out), 12220)
	.add(new Tween(statAlertsName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 12220)
	.add(new Tween(statAlertsName).to({opacity: 1}, 3230), 12520)
	.add(new Tween(statAlertsName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Stat alerts value
	.add(new Tween(statAlertsValue).to({y: 222}, 500).easing(Easing.Cubic.Out), 12180)
	.add(new Tween(statAlertsValue).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 12180)
	.add(new Tween(statAlertsValue).to({opacity: 1}, 3270), 12480)
	.add(new Tween(statAlertsValue).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Stat alerts
	.add(new Tween(statAlerts).to({y: 228}, 500).easing(Easing.Cubic.Out), 12110)
	.add(new Tween(statAlerts).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 12110)
	.add(new Tween(statAlerts).to({opacity: 1}, 3340), 12410)
	.add(new Tween(statAlerts).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Stat teams name
	.add(new Tween(statTeamsName).to({y: 239}, 500).easing(Easing.Cubic.Out), 12140)
	.add(new Tween(statTeamsName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 12140)
	.add(new Tween(statTeamsName).to({opacity: 1}, 3310), 12440)
	.add(new Tween(statTeamsName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Stat teams value
	.add(new Tween(statTeamsValue).to({y: 222}, 500).easing(Easing.Cubic.Out), 12100)
	.add(new Tween(statTeamsValue).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 12100)
	.add(new Tween(statTeamsValue).to({opacity: 1}, 3350), 12400)
	.add(new Tween(statTeamsValue).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Stat teams
	.add(new Tween(statTeams).to({y: 228}, 500).easing(Easing.Cubic.Out), 12030)
	.add(new Tween(statTeams).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 12030)
	.add(new Tween(statTeams).to({opacity: 1}, 3420), 12330)
	.add(new Tween(statTeams).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Stat posts name
	.add(new Tween(statPostsName).to({y: 239}, 500).easing(Easing.Cubic.Out), 12060)
	.add(new Tween(statPostsName).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 12060)
	.add(new Tween(statPostsName).to({opacity: 1}, 3390), 12360)
	.add(new Tween(statPostsName).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Stat posts value
	.add(new Tween(statPostsValue).to({y: 222}, 500).easing(Easing.Cubic.Out), 12020)
	.add(new Tween(statPostsValue).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 12020)
	.add(new Tween(statPostsValue).to({opacity: 1}, 3430), 12320)
	.add(new Tween(statPostsValue).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Stat posts
	.add(new Tween(statPosts).to({y: 228}, 500).easing(Easing.Cubic.Out), 11950)
	.add(new Tween(statPosts).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 11950)
	.add(new Tween(statPosts).to({opacity: 1}, 3500), 12250)
	.add(new Tween(statPosts).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Role
	.add(new Tween(role).to({y: 180}, 500).easing(Easing.Cubic.Out), 11800)
	.add(new Tween(role).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 11800)
	.add(new Tween(role).to({opacity: 1}, 3650), 12100)
	.add(new Tween(role).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Name
	.add(new Tween(name).to({y: 160}, 500).easing(Easing.Cubic.Out), 11700)
	.add(new Tween(name).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 11700)
	.add(new Tween(name).to({opacity: 1}, 3750), 12000)
	.add(new Tween(name).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Initials
	.add(new Tween(initials).to({scale: 1}, 400).easing(Easing.Back.Out), 11600)
	.add(new Tween(initials).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 11600)
	.add(new Tween(initials).to({opacity: 1}, 3970), 11780)
	.add(new Tween(initials).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Avatar
	.add(new Tween(avatar).to({scale: 1}, 550).easing(Easing.Back.Out), 11480)
	.add(new Tween(avatar).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 11480)
	.add(new Tween(avatar).to({opacity: 1}, 4090), 11660)
	.add(new Tween(avatar).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Avatar halo
	.add(new Tween(avatarHalo).to({scale: 1}, 600).easing(Easing.Back.Out), 11400)
	.add(new Tween(avatarHalo).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 11400)
	.add(new Tween(avatarHalo).to({opacity: 1}, 4170), 11580)
	.add(new Tween(avatarHalo).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Waiting 3
	.add(new Tween(waiting3).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 10360)
	.add(new Tween(waiting3).to({opacity: 1}, 740), 10510)
	.add(new Tween(waiting3).to({y: 217}, 160).easing(Easing.Quadratic.Out), 10540)
	.add(new Tween(waiting3).to({y: 224}, 200).easing(Easing.Quadratic.In), 10700)
	.add(new Tween(waiting3).to({y: 224}, 60), 10900)
	.add(new Tween(waiting3).to({y: 217}, 160).easing(Easing.Quadratic.Out), 10960)
	.add(new Tween(waiting3).to({y: 224}, 200).easing(Easing.Quadratic.In), 11120)
	.add(new Tween(waiting3).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11250)
	// Waiting 2
	.add(new Tween(waiting2).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 10280)
	.add(new Tween(waiting2).to({y: 217}, 160).easing(Easing.Quadratic.Out), 10420)
	.add(new Tween(waiting2).to({opacity: 1}, 795), 10430)
	.add(new Tween(waiting2).to({y: 224}, 200).easing(Easing.Quadratic.In), 10580)
	.add(new Tween(waiting2).to({y: 224}, 60), 10780)
	.add(new Tween(waiting2).to({y: 217}, 160).easing(Easing.Quadratic.Out), 10840)
	.add(new Tween(waiting2).to({y: 224}, 200).easing(Easing.Quadratic.In), 11000)
	.add(new Tween(waiting2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11225)
	// Waiting 1
	.add(new Tween(waiting1).to({opacity: 1}, 150).easing(Easing.Quadratic.Out), 10200)
	.add(new Tween(waiting1).to({y: 217}, 160).easing(Easing.Quadratic.Out), 10300)
	.add(new Tween(waiting1).to({opacity: 1}, 850), 10350)
	.add(new Tween(waiting1).to({y: 224}, 200).easing(Easing.Quadratic.In), 10460)
	.add(new Tween(waiting1).to({y: 224}, 60), 10660)
	.add(new Tween(waiting1).to({y: 217}, 160).easing(Easing.Quadratic.Out), 10720)
	.add(new Tween(waiting1).to({y: 224}, 200).easing(Easing.Quadratic.In), 10880)
	.add(new Tween(waiting1).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11200)
	// Code 6
	.add(new Tween(code6).to({scale: 1}, 300).easing(Easing.Back.Out), 9550)
	.add(new Tween(code6).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 9550)
	.add(new Tween(code6).to({opacity: 1}, 1445), 9730)
	.add(new Tween(code6).to({scale: 1}, 350), 9850)
	.add(new Tween(code6).to({scale: 1.12}, 180).easing(Easing.Sinusoidal.InOut), 10200)
	.add(new Tween(code6).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10380)
	.add(new Tween(code6).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11175)
	// Code 5
	.add(new Tween(code5).to({scale: 1}, 300).easing(Easing.Back.Out), 9290)
	.add(new Tween(code5).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 9290)
	.add(new Tween(code5).to({opacity: 1}, 1680), 9470)
	.add(new Tween(code5).to({scale: 1}, 560), 9590)
	.add(new Tween(code5).to({scale: 1.12}, 180).easing(Easing.Sinusoidal.InOut), 10150)
	.add(new Tween(code5).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10330)
	.add(new Tween(code5).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11150)
	// Code 4
	.add(new Tween(code4).to({scale: 1}, 300).easing(Easing.Back.Out), 9030)
	.add(new Tween(code4).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 9030)
	.add(new Tween(code4).to({opacity: 1}, 2065), 9210)
	.add(new Tween(code4).to({scale: 1}, 770), 9330)
	.add(new Tween(code4).to({scale: 1.12}, 180).easing(Easing.Sinusoidal.InOut), 10100)
	.add(new Tween(code4).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10280)
	.add(new Tween(code4).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11275)
	// Code 3
	.add(new Tween(code3).to({scale: 1}, 300).easing(Easing.Back.Out), 8770)
	.add(new Tween(code3).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 8770)
	.add(new Tween(code3).to({opacity: 1}, 2300), 8950)
	.add(new Tween(code3).to({scale: 1}, 980), 9070)
	.add(new Tween(code3).to({scale: 1.12}, 180).easing(Easing.Sinusoidal.InOut), 10050)
	.add(new Tween(code3).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10230)
	.add(new Tween(code3).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11250)
	// Code 2
	.add(new Tween(code2).to({scale: 1}, 300).easing(Easing.Back.Out), 8510)
	.add(new Tween(code2).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 8510)
	.add(new Tween(code2).to({opacity: 1}, 2535), 8690)
	.add(new Tween(code2).to({scale: 1}, 1190), 8810)
	.add(new Tween(code2).to({scale: 1.12}, 180).easing(Easing.Sinusoidal.InOut), 10000)
	.add(new Tween(code2).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10180)
	.add(new Tween(code2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11225)
	// Code 1
	.add(new Tween(code1).to({scale: 1}, 300).easing(Easing.Back.Out), 8250)
	.add(new Tween(code1).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 8250)
	.add(new Tween(code1).to({opacity: 1}, 2770), 8430)
	.add(new Tween(code1).to({scale: 1}, 1400), 8550)
	.add(new Tween(code1).to({scale: 1.12}, 180).easing(Easing.Sinusoidal.InOut), 9950)
	.add(new Tween(code1).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10130)
	.add(new Tween(code1).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11200)
	// Code marker
	.add(new Tween(codeMarker).to({opacity: 1}, 220).easing(Easing.Quadratic.Out), 7900)
	.add(new Tween(codeMarker).to({opacity: 1}, 1630), 8120)
	.add(new Tween(codeMarker).to({x: 254}, 140).easing(Easing.Quadratic.InOut), 8350)
	.add(new Tween(codeMarker).to({x: 254}, 120), 8490)
	.add(new Tween(codeMarker).to({x: 298}, 140).easing(Easing.Quadratic.InOut), 8610)
	.add(new Tween(codeMarker).to({x: 298}, 120), 8750)
	.add(new Tween(codeMarker).to({x: 342}, 140).easing(Easing.Quadratic.InOut), 8870)
	.add(new Tween(codeMarker).to({x: 342}, 120), 9010)
	.add(new Tween(codeMarker).to({x: 386}, 140).easing(Easing.Quadratic.InOut), 9130)
	.add(new Tween(codeMarker).to({x: 386}, 120), 9270)
	.add(new Tween(codeMarker).to({x: 430}, 140).easing(Easing.Quadratic.InOut), 9390)
	.add(new Tween(codeMarker).to({opacity: 0}, 150).easing(Easing.Quadratic.In), 9750)
	// Code right 6
	.add(new Tween(codeRight6).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 10200)
	.add(new Tween(codeRight6).to({opacity: 1}, 795), 10380)
	.add(new Tween(codeRight6).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11175)
	// Code right 5
	.add(new Tween(codeRight5).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 10150)
	.add(new Tween(codeRight5).to({opacity: 1}, 820), 10330)
	.add(new Tween(codeRight5).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11150)
	// Code right 4
	.add(new Tween(codeRight4).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 10100)
	.add(new Tween(codeRight4).to({opacity: 1}, 995), 10280)
	.add(new Tween(codeRight4).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11275)
	// Code right 3
	.add(new Tween(codeRight3).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 10050)
	.add(new Tween(codeRight3).to({opacity: 1}, 1020), 10230)
	.add(new Tween(codeRight3).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11250)
	// Code right 2
	.add(new Tween(codeRight2).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 10000)
	.add(new Tween(codeRight2).to({opacity: 1}, 1045), 10180)
	.add(new Tween(codeRight2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11225)
	// Code right 1
	.add(new Tween(codeRight1).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 9950)
	.add(new Tween(codeRight1).to({opacity: 1}, 1070), 10130)
	.add(new Tween(codeRight1).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11200)
	// Code box 6
	.add(new Tween(codeBox6).to({y: 162}, 450).easing(Easing.Cubic.Out), 7750)
	.add(new Tween(codeBox6).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 7750)
	.add(new Tween(codeBox6).to({opacity: 1}, 3125), 8050)
	.add(new Tween(codeBox6).to({scale: 1.08}, 180).easing(Easing.Sinusoidal.InOut), 10200)
	.add(new Tween(codeBox6).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10380)
	.add(new Tween(codeBox6).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11175)
	// Code box 5
	.add(new Tween(codeBox5).to({y: 162}, 450).easing(Easing.Cubic.Out), 7690)
	.add(new Tween(codeBox5).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 7690)
	.add(new Tween(codeBox5).to({opacity: 1}, 3160), 7990)
	.add(new Tween(codeBox5).to({scale: 1.08}, 180).easing(Easing.Sinusoidal.InOut), 10150)
	.add(new Tween(codeBox5).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10330)
	.add(new Tween(codeBox5).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11150)
	// Code box 4
	.add(new Tween(codeBox4).to({y: 162}, 450).easing(Easing.Cubic.Out), 7630)
	.add(new Tween(codeBox4).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 7630)
	.add(new Tween(codeBox4).to({opacity: 1}, 3345), 7930)
	.add(new Tween(codeBox4).to({scale: 1.08}, 180).easing(Easing.Sinusoidal.InOut), 10100)
	.add(new Tween(codeBox4).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10280)
	.add(new Tween(codeBox4).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11275)
	// Code box 3
	.add(new Tween(codeBox3).to({y: 162}, 450).easing(Easing.Cubic.Out), 7570)
	.add(new Tween(codeBox3).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 7570)
	.add(new Tween(codeBox3).to({opacity: 1}, 3380), 7870)
	.add(new Tween(codeBox3).to({scale: 1.08}, 180).easing(Easing.Sinusoidal.InOut), 10050)
	.add(new Tween(codeBox3).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10230)
	.add(new Tween(codeBox3).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11250)
	// Code box 2
	.add(new Tween(codeBox2).to({y: 162}, 450).easing(Easing.Cubic.Out), 7510)
	.add(new Tween(codeBox2).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 7510)
	.add(new Tween(codeBox2).to({opacity: 1}, 3415), 7810)
	.add(new Tween(codeBox2).to({scale: 1.08}, 180).easing(Easing.Sinusoidal.InOut), 10000)
	.add(new Tween(codeBox2).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10180)
	.add(new Tween(codeBox2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11225)
	// Code box 1
	.add(new Tween(codeBox1).to({y: 162}, 450).easing(Easing.Cubic.Out), 7450)
	.add(new Tween(codeBox1).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 7450)
	.add(new Tween(codeBox1).to({opacity: 1}, 3450), 7750)
	.add(new Tween(codeBox1).to({scale: 1.08}, 180).easing(Easing.Sinusoidal.InOut), 9950)
	.add(new Tween(codeBox1).to({scale: 1}, 220).easing(Easing.Sinusoidal.InOut), 10130)
	.add(new Tween(codeBox1).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11200)
	// Subtitle 2
	.add(new Tween(subtitle2).to({y: 104}, 500).easing(Easing.Cubic.Out), 7400)
	.add(new Tween(subtitle2).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 7400)
	.add(new Tween(subtitle2).to({opacity: 1}, 3475), 7700)
	.add(new Tween(subtitle2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11175)
	// Title 2
	.add(new Tween(title2).to({y: 82}, 500).easing(Easing.Cubic.Out), 7300)
	.add(new Tween(title2).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 7300)
	.add(new Tween(title2).to({opacity: 1}, 3550), 7600)
	.add(new Tween(title2).to({opacity: 0}, 200).easing(Easing.Quadratic.In), 11150)
	// Click 2
	.add(new Tween(click2).to({scale: 2.2}, 600).easing(Easing.Cubic.Out), 6750)
	.add(new Tween(click2).to({opacity: 0.32}, 1), 6750)
	.add(new Tween(click2).to({opacity: 0}, 599).easing(Easing.Quadratic.Out), 6751)
	// Continue text
	.add(new Tween(continueText).to({y: 252}, 500).easing(Easing.Cubic.Out), 3100)
	.add(new Tween(continueText).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 3100)
	.add(new Tween(continueText).to({opacity: 1}, 3680), 3400)
	.add(new Tween(continueText).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 6750)
	.add(new Tween(continueText).to({scale: 1}, 270).easing(Easing.Back.Out), 6840)
	.add(new Tween(continueText).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7080)
	// Continue
	.add(new Tween(continueLayer).to({y: 252}, 500).easing(Easing.Cubic.Out), 3050)
	.add(new Tween(continueLayer).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 3050)
	.add(new Tween(continueLayer).to({opacity: 1}, 3700), 3350)
	.add(new Tween(continueLayer).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 6750)
	.add(new Tween(continueLayer).to({scale: 1}, 270).easing(Easing.Back.Out), 6840)
	.add(new Tween(continueLayer).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7050)
	// Password 10
	.add(new Tween(password10).to({scale: 1}, 220).easing(Easing.Back.Out), 6175)
	.add(new Tween(password10).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 6175)
	.add(new Tween(password10).to({opacity: 1}, 815), 6355)
	.add(new Tween(password10).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7170)
	// Password 9
	.add(new Tween(password9).to({scale: 1}, 220).easing(Easing.Back.Out), 6080)
	.add(new Tween(password9).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 6080)
	.add(new Tween(password9).to({opacity: 1}, 880), 6260)
	.add(new Tween(password9).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7140)
	// Password 8
	.add(new Tween(password8).to({scale: 1}, 220).easing(Easing.Back.Out), 5985)
	.add(new Tween(password8).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5985)
	.add(new Tween(password8).to({opacity: 1}, 945), 6165)
	.add(new Tween(password8).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7110)
	// Password 7
	.add(new Tween(password7).to({scale: 1}, 220).easing(Easing.Back.Out), 5890)
	.add(new Tween(password7).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5890)
	.add(new Tween(password7).to({opacity: 1}, 1010), 6070)
	.add(new Tween(password7).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7080)
	// Password 6
	.add(new Tween(password6).to({scale: 1}, 220).easing(Easing.Back.Out), 5675)
	.add(new Tween(password6).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5675)
	.add(new Tween(password6).to({opacity: 1}, 1195), 5855)
	.add(new Tween(password6).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7050)
	// Password 5
	.add(new Tween(password5).to({scale: 1}, 220).easing(Easing.Back.Out), 5580)
	.add(new Tween(password5).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5580)
	.add(new Tween(password5).to({opacity: 1}, 1410), 5760)
	.add(new Tween(password5).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7170)
	// Password 4
	.add(new Tween(password4).to({scale: 1}, 220).easing(Easing.Back.Out), 5485)
	.add(new Tween(password4).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5485)
	.add(new Tween(password4).to({opacity: 1}, 1475), 5665)
	.add(new Tween(password4).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7140)
	// Password 3
	.add(new Tween(password3).to({scale: 1}, 220).easing(Easing.Back.Out), 5390)
	.add(new Tween(password3).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5390)
	.add(new Tween(password3).to({opacity: 1}, 1540), 5570)
	.add(new Tween(password3).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7110)
	// Password 2
	.add(new Tween(password2).to({scale: 1}, 220).easing(Easing.Back.Out), 5295)
	.add(new Tween(password2).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5295)
	.add(new Tween(password2).to({opacity: 1}, 1605), 5475)
	.add(new Tween(password2).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7080)
	// Password 1
	.add(new Tween(password1).to({scale: 1}, 220).easing(Easing.Back.Out), 5200)
	.add(new Tween(password1).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 5200)
	.add(new Tween(password1).to({opacity: 1}, 1670), 5380)
	.add(new Tween(password1).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7050)
	// Password focus
	.add(new Tween(passwordFocus).to({opacity: 1}, 200).easing(Easing.Quadratic.Out), 5050)
	.add(new Tween(passwordFocus).to({opacity: 1}, 1100), 5250)
	.add(new Tween(passwordFocus).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 6350)
	// Password line
	.add(new Tween(passwordLine).to({opacity: 1}, 220).easing(Easing.Quadratic.Out), 3000)
	.add(new Tween(passwordLine).to({opacity: 1}, 3950), 3220)
	.add(new Tween(passwordLine).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7170)
	// Password label
	.add(new Tween(passwordLabel).to({y: 184}, 500).easing(Easing.Cubic.Out), 2950)
	.add(new Tween(passwordLabel).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2950)
	.add(new Tween(passwordLabel).to({opacity: 1}, 3890), 3250)
	.add(new Tween(passwordLabel).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7140)
	// Email caret
	.add(new Tween(emailCaret).to({opacity: 1}, 100).easing(Easing.Quadratic.Out), 3100)
	.add(new Tween(emailCaret).to({opacity: 1}, 1750), 3200)
	.add(new Tween(emailCaret).to({x: 244.199}, 420), 3350)
	.add(new Tween(emailCaret).to({x: 244.199}, 56), 3770)
	.add(new Tween(emailCaret).to({x: 284.099}, 392), 3826)
	.add(new Tween(emailCaret).to({x: 284.099}, 56), 4218)
	.add(new Tween(emailCaret).to({x: 321.043}, 336), 4274)
	.add(new Tween(emailCaret).to({x: 321.043}, 42), 4610)
	.add(new Tween(emailCaret).to({x: 338.776}, 98), 4652)
	.add(new Tween(emailCaret).to({opacity: 0}, 1), 4950)
	.add(new Tween(emailCaret).to({opacity: 0}, 249), 4951)
	.add(new Tween(emailCaret).to({opacity: 1}, 1), 5200)
	.add(new Tween(emailCaret).to({opacity: 1}, 249), 5201)
	.add(new Tween(emailCaret).to({opacity: 0}, 1), 5450)
	.add(new Tween(emailCaret).to({opacity: 0}, 249), 5451)
	.add(new Tween(emailCaret).to({opacity: 1}, 1), 5700)
	.add(new Tween(emailCaret).to({opacity: 1}, 249), 5701)
	.add(new Tween(emailCaret).to({opacity: 0}, 1), 5950)
	// Email cover
	.add(new Tween(emailCover).to({opacity: 1}, 1), 3340)
	.add(new Tween(emailCover).to({opacity: 1}, 1459), 3341)
	.add(new Tween(emailCover).to({x: 317.087}, 420), 3350)
	.add(new Tween(emailCover).to({x: 317.087}, 56), 3770)
	.add(new Tween(emailCover).to({x: 356.987}, 392), 3826)
	.add(new Tween(emailCover).to({x: 356.987}, 56), 4218)
	.add(new Tween(emailCover).to({x: 393.931}, 336), 4274)
	.add(new Tween(emailCover).to({x: 393.931}, 42), 4610)
	.add(new Tween(emailCover).to({x: 411.664}, 98), 4652)
	.add(new Tween(emailCover).to({opacity: 0}, 1), 4800)
	// Email
	.add(new Tween(email).to({opacity: 1}, 1), 3350)
	.add(new Tween(email).to({opacity: 1}, 3759), 3351)
	.add(new Tween(email).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7110)
	// Email focus
	.add(new Tween(emailFocus).to({opacity: 1}, 200).easing(Easing.Quadratic.Out), 3100)
	.add(new Tween(emailFocus).to({opacity: 1}, 1700), 3300)
	.add(new Tween(emailFocus).to({opacity: 0}, 250).easing(Easing.Quadratic.In), 5000)
	// Email line
	.add(new Tween(emailLine).to({opacity: 1}, 220).easing(Easing.Quadratic.Out), 2900)
	.add(new Tween(emailLine).to({opacity: 1}, 3960), 3120)
	.add(new Tween(emailLine).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7080)
	// Email label
	.add(new Tween(emailLabel).to({y: 132}, 500).easing(Easing.Cubic.Out), 2850)
	.add(new Tween(emailLabel).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2850)
	.add(new Tween(emailLabel).to({opacity: 1}, 3900), 3150)
	.add(new Tween(emailLabel).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7050)
	// Subtitle
	.add(new Tween(subtitle).to({y: 104}, 500).easing(Easing.Cubic.Out), 2720)
	.add(new Tween(subtitle).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2720)
	.add(new Tween(subtitle).to({opacity: 1}, 4120), 3020)
	.add(new Tween(subtitle).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7140)
	// Title
	.add(new Tween(title).to({y: 82}, 500).easing(Easing.Cubic.Out), 2600)
	.add(new Tween(title).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 2600)
	.add(new Tween(title).to({opacity: 1}, 4210), 2900)
	.add(new Tween(title).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 7110)
	// Card
	.add(new Tween(card).to({scale: 1}, 650).easing(cubicBezier(0.3, 1.45, 0.6, 1)), 2200)
	.add(new Tween(card).to({opacity: 1}, 200).easing(Easing.Quadratic.Out), 2200)
	.add(new Tween(card).to({opacity: 1}, 13350), 2400)
	.add(new Tween(card).to({scale: 1}, 8300), 2850)
	.add(new Tween(card).to({scale: 0.95}, 200).easing(Easing.Quadratic.InOut), 11150)
	.add(new Tween(card).to({scale: 1}, 500).easing(Easing.Back.Out), 11350)
	.add(new Tween(card).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Card shadow
	.add(new Tween(cardShadow).to({opacity: 0.6}, 500).easing(Easing.Quadratic.Out), 2500)
	.add(new Tween(cardShadow).to({opacity: 0.6}, 12750), 3000)
	.add(new Tween(cardShadow).to({opacity: 0}, 500).easing(Easing.Quadratic.In), 15750)
	// Click 1
	.add(new Tween(click1).to({scale: 2.2}, 600).easing(Easing.Cubic.Out), 1850)
	.add(new Tween(click1).to({opacity: 0.32}, 1), 1850)
	.add(new Tween(click1).to({opacity: 0}, 599).easing(Easing.Quadratic.Out), 1851)
	// Button text
	.add(new Tween(buttonText).to({opacity: 1}, 300).easing(Easing.Quadratic.Out), 400)
	.add(new Tween(buttonText).to({opacity: 1}, 1520), 700)
	.add(new Tween(buttonText).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 1850)
	.add(new Tween(buttonText).to({scale: 1}, 270).easing(Easing.Back.Out), 1940)
	.add(new Tween(buttonText).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 2220)
	// Button
	.add(new Tween(button).to({scale: 1}, 550).easing(Easing.Back.Out), 250)
	.add(new Tween(button).to({opacity: 1}, 180).easing(Easing.Quadratic.Out), 250)
	.add(new Tween(button).to({opacity: 1}, 1790), 430)
	.add(new Tween(button).to({scale: 1}, 1050), 800)
	.add(new Tween(button).to({scale: 0.94}, 90).easing(Easing.Quadratic.Out), 1850)
	.add(new Tween(button).to({scale: 1}, 270).easing(Easing.Back.Out), 1940)
	.add(new Tween(button).to({scale: 1}, 10), 2210)
	.add(new Tween(button).to({scale: 1.5}, 280).easing(Easing.Quadratic.In), 2220)
	.add(new Tween(button).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 2220)
	// Button shadow
	.add(new Tween(buttonShadow).to({opacity: 0.55}, 400).easing(Easing.Quadratic.Out), 450)
	.add(new Tween(buttonShadow).to({opacity: 0.55}, 1370), 850)
	.add(new Tween(buttonShadow).to({opacity: 0}, 220).easing(Easing.Quadratic.In), 2220)
	// Grid 5.9
	.add(new Tween(grid59).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2645)
	.add(new Tween(grid59).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2895)
	// Grid 5.8
	.add(new Tween(grid58).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2501)
	.add(new Tween(grid58).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2751)
	// Grid 5.7
	.add(new Tween(grid57).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2371)
	.add(new Tween(grid57).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2621)
	// Grid 5.6
	.add(new Tween(grid56).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2273)
	.add(new Tween(grid56).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2523)
	// Grid 5.5
	.add(new Tween(grid55).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2233)
	.add(new Tween(grid55).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2483)
	// Grid 5.4
	.add(new Tween(grid54).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2273)
	.add(new Tween(grid54).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2523)
	// Grid 5.3
	.add(new Tween(grid53).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2371)
	.add(new Tween(grid53).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2621)
	// Grid 5.2
	.add(new Tween(grid52).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2501)
	.add(new Tween(grid52).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2751)
	// Grid 5.1
	.add(new Tween(grid51).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2645)
	.add(new Tween(grid51).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2895)
	// Grid 4.9
	.add(new Tween(grid49).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2587)
	.add(new Tween(grid49).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2837)
	// Grid 4.8
	.add(new Tween(grid48).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2427)
	.add(new Tween(grid48).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2677)
	// Grid 4.7
	.add(new Tween(grid47).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2273)
	.add(new Tween(grid47).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2523)
	// Grid 4.6
	.add(new Tween(grid46).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2136)
	.add(new Tween(grid46).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2386)
	// Grid 4.5
	.add(new Tween(grid45).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2067)
	.add(new Tween(grid45).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2317)
	// Grid 4.4
	.add(new Tween(grid44).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2136)
	.add(new Tween(grid44).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2386)
	// Grid 4.3
	.add(new Tween(grid43).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2273)
	.add(new Tween(grid43).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2523)
	// Grid 4.2
	.add(new Tween(grid42).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2427)
	.add(new Tween(grid42).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2677)
	// Grid 4.1
	.add(new Tween(grid41).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2587)
	.add(new Tween(grid41).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2837)
	// Grid 3.9
	.add(new Tween(grid39).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2567)
	.add(new Tween(grid39).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2817)
	// Grid 3.8
	.add(new Tween(grid38).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2400)
	.add(new Tween(grid38).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2650)
	// Grid 3.7
	.add(new Tween(grid37).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2233)
	.add(new Tween(grid37).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2483)
	// Grid 3.6
	.add(new Tween(grid36).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2067)
	.add(new Tween(grid36).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2317)
	// Grid 3.5
	.add(new Tween(grid35).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 1900)
	.add(new Tween(grid35).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2150)
	// Grid 3.4
	.add(new Tween(grid34).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2067)
	.add(new Tween(grid34).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2317)
	// Grid 3.3
	.add(new Tween(grid33).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2233)
	.add(new Tween(grid33).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2483)
	// Grid 3.2
	.add(new Tween(grid32).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2400)
	.add(new Tween(grid32).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2650)
	// Grid 3.1
	.add(new Tween(grid31).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2567)
	.add(new Tween(grid31).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2817)
	// Grid 2.9
	.add(new Tween(grid29).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2587)
	.add(new Tween(grid29).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2837)
	// Grid 2.8
	.add(new Tween(grid28).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2427)
	.add(new Tween(grid28).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2677)
	// Grid 2.7
	.add(new Tween(grid27).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2273)
	.add(new Tween(grid27).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2523)
	// Grid 2.6
	.add(new Tween(grid26).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2136)
	.add(new Tween(grid26).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2386)
	// Grid 2.5
	.add(new Tween(grid25).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2067)
	.add(new Tween(grid25).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2317)
	// Grid 2.4
	.add(new Tween(grid24).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2136)
	.add(new Tween(grid24).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2386)
	// Grid 2.3
	.add(new Tween(grid23).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2273)
	.add(new Tween(grid23).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2523)
	// Grid 2.2
	.add(new Tween(grid22).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2427)
	.add(new Tween(grid22).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2677)
	// Grid 2.1
	.add(new Tween(grid21).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2587)
	.add(new Tween(grid21).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2837)
	// Grid 1.9
	.add(new Tween(grid19).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2645)
	.add(new Tween(grid19).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2895)
	// Grid 1.8
	.add(new Tween(grid18).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2501)
	.add(new Tween(grid18).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2751)
	// Grid 1.7
	.add(new Tween(grid17).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2371)
	.add(new Tween(grid17).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2621)
	// Grid 1.6
	.add(new Tween(grid16).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2273)
	.add(new Tween(grid16).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2523)
	// Grid 1.5
	.add(new Tween(grid15).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2233)
	.add(new Tween(grid15).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2483)
	// Grid 1.4
	.add(new Tween(grid14).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2273)
	.add(new Tween(grid14).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2523)
	// Grid 1.3
	.add(new Tween(grid13).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2371)
	.add(new Tween(grid13).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2621)
	// Grid 1.2
	.add(new Tween(grid12).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2501)
	.add(new Tween(grid12).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2751)
	// Grid 1.1
	.add(new Tween(grid11).to({scale: 2.2}, 250).easing(Easing.Quadratic.Out), 2645)
	.add(new Tween(grid11).to({scale: 1}, 650).easing(Easing.Quadratic.InOut), 2895)
