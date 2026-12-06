import {curve} from './curveTools.js'
import {createLayer, key, presetEase} from './types.js'

/**
 * The timeline a new editor opens with.
 * @returns {import('./types.js').Doc}
 */
export function demo() {
	const title = createLayer(0, {name: 'Title', shape: 'text', text: 'tween.js', color: '#ffd43b', height: 44})
	title.values = {...title.values, x: 320, y: 300}
	title.tracks.opacity = [key(200, 0, presetEase('Quadratic.Out')), key(1000, 1)]
	title.tracks.y = [key(200, 335, curve('Ease out')), key(1000, 300)]

	const ball = createLayer(1, {name: 'Ball', shape: 'circle', color: '#ff6b6b', width: 56, height: 56})
	ball.tracks.x = [key(0, 90), key(2400, 550)]
	ball.tracks.y = [key(0, 60, curve('Bounce')), key(1600, 230)]
	ball.tracks.scale = [key(2400, 1, presetEase('Back.In')), key(3000, 0)]

	const card = createLayer(2, {name: 'Card', shape: 'rect', color: '#4dabf7', width: 110, height: 70})
	card.values = {...card.values, y: 150}
	card.tracks.x = [key(600, 130, curve('Overshoot')), key(1800, 420)]
	card.tracks.rotation = [key(1800, 0, presetEase('Cubic.InOut')), key(3400, 180)]

	return {duration: 4000, layers: [title, ball, card]}
}
