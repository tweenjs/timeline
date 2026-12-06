/**
 * The tokenizer: Lezer's JavaScript grammar (the parser CodeMirror 6 uses).
 * It is a lazy chunk (see mirror.js), so none of it loads until the Code box
 * has code to show.
 */
import {parser} from '@lezer/javascript'
import {highlightTree, tagHighlighter, tags as t} from '@lezer/highlight'

/**
 * Each kind of token is a CSS highlight named `code-<kind>`.
 * @typedef {'kw' | 'str' | 'esc' | 'num' | 'atom' | 'com' | 'prop' | 'def' | 'fn' | 'type' | 'op' | 'punct'} Kind
 */

/** Each kind of token is a CSS highlight named `code-<kind>`. */
export const KINDS = ['kw', 'str', 'esc', 'num', 'atom', 'com', 'prop', 'def', 'fn', 'type', 'op', 'punct']

const highlighter = tagHighlighter([
	{tag: [t.keyword, t.moduleKeyword, t.controlKeyword, t.definitionKeyword, t.operatorKeyword], class: 'kw'},
	{tag: [t.string, t.docString], class: 'str'},
	{tag: [t.regexp, t.escape, t.special(t.string)], class: 'esc'},
	{tag: t.number, class: 'num'},
	{tag: [t.bool, t.null, t.atom, t.self], class: 'atom'},
	{tag: t.comment, class: 'com'},
	{tag: t.propertyName, class: 'prop'},
	{
		tag: [t.definition(t.variableName), t.definition(t.propertyName), t.definition(t.function(t.variableName))],
		class: 'def',
	},
	{tag: [t.function(t.variableName), t.function(t.propertyName)], class: 'fn'},
	{tag: [t.typeName, t.className, t.namespace], class: 'type'},
	{tag: [t.operator, t.compareOperator, t.logicOperator, t.arithmeticOperator, t.updateOperator], class: 'op'},
	{tag: t.punctuation, class: 'punct'},
])

/**
 * The tokens of `text` that have a colour: `[from, to, kind]`, in order.
 * @param {string} text
 * @returns {Array<[number, number, Kind]>}
 */
export function tokens(text) {
	/** @type {Array<[number, number, Kind]>} */
	const found = []
	highlightTree(parser.parse(text), highlighter, (from, to, kind) => {
		found.push([from, to, /** @type {Kind} */ (kind)])
	})
	return found
}
