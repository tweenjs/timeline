/**
 * The premade templates: the ready-made timelines of File > Premade templates.
 *
 * Only their names are here, and so in the editor's script. The code of a
 * template is large (40 to 160 kB each), so it is a file of its own, which is
 * read when that template is chosen and not before (src/templates.js). The
 * files are made by `bun run build` from the sources of the templates pack,
 * public/docs/templates/src/: this list is that pack's, in its order
 * (test/model.test.mjs checks it).
 *
 * @typedef {{slug: string, name: string, description: string}} Template
 */

/** @type {Template[]} */
export const TEMPLATES = [
	{slug: 'dot-globe', name: 'Dot globe', description: 'A sphere of dots on a tilted axis'},
	{slug: 'double-helix', name: 'Double helix', description: 'Two strands turning in depth'},
	{slug: 'planet-and-moons', name: 'Planet and moons', description: 'Orbits that pass behind and in front'},
	{slug: 'card-carousel', name: 'Card carousel', description: 'A ring of cards, one step at a time'},
	{slug: 'warp-tunnel', name: 'Warp tunnel', description: 'Rings of light in perspective'},
	{slug: 'sign-in-flow', name: 'Sign-in flow', description: 'A button, a form, a code and a profile'},
	{slug: 'launch-film', name: 'Launch film', description: 'A prompt, streaming code and the page it makes'},
	{slug: 'dashboard', name: 'Dashboard', description: 'Numbers that count, bars, a line and a pointer'},
	{slug: 'black-hole', name: 'Black hole', description: 'three.js: light traced around a hole, with planets'},
]

/** @param {string | null | undefined} slug @returns {Template | undefined} */
export const templateOf = slug => TEMPLATES.find(template => template.slug === slug)

/** Where the code of a template is, from the editor's page. @param {Template} template */
export const templateFile = template => `dist/templates/${template.slug}.js`

/** The name of the function a template's file calls with its code. */
export const TEMPLATE_CALL = 'timelineTemplate'

/**
 * The file of a template: a script that hands its code, as text, to the editor
 * that asked for it.
 *
 * It is a classic script and not a module to `import()`, because the editor
 * also has to work opened as a file, with no web server, and a page that is a
 * file may neither import a module file nor fetch a file. A script element has
 * no such rule. The code is text because the editor does not run a timeline's
 * code as a module: it compiles it, as it does what is typed in the code panel.
 * @param {string} slug @param {string} code
 */
export const templateScript = (slug, code) => `${TEMPLATE_CALL}(${JSON.stringify(slug)}, ${JSON.stringify(code)})\n`
