/**
 * The tokenizer: Lezer's JavaScript grammar (the parser CodeMirror 6 uses).
 *
 * The grammar and its parser are not in the editor's bundle: they are read from
 * the jsDelivr CDN, a third party, when the Code box first has code to show
 * (see mirror.js). The import map of index.html gives the package names their
 * addresses, at exact versions. Without the network the code stays plain.
 */

/**
 * Each kind of token is a CSS highlight named `code-<kind>`.
 * @typedef {'kw' | 'str' | 'esc' | 'num' | 'atom' | 'com' | 'prop' | 'def' | 'fn' | 'type' | 'op' | 'punct'} Kind
 */

/** Each kind of token is a CSS highlight named `code-<kind>`. */
export const KINDS = ['kw', 'str', 'esc', 'num', 'atom', 'com', 'prop', 'def', 'fn', 'type', 'op', 'punct']

/**
 * Reads Lezer, and gives what finds the tokens of a text that have a colour:
 * `[from, to, kind]`, in order. Rejects when Lezer cannot be read.
 * @returns {Promise<(text: string) => Array<[number, number, Kind]>>}
 */
export async function tokenizer() {
	const [{parser}, {highlightTree, tagHighlighter, tags: t}] = await Promise.all([
		import('@lezer/javascript'),
		import('@lezer/highlight'),
	])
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
	return text => {
		/** @type {Array<[number, number, Kind]>} */
		const found = []
		highlightTree(parser.parse(text), highlighter, (from, to, kind) => {
			found.push([from, to, /** @type {Kind} */ (kind)])
		})
		return found
	}
}
