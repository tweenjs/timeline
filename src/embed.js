/**
 * The editor inside another page (the docs): `index.html?embed=<view>`.
 *
 * It is the whole editor running for real, not a picture of it, so everything
 * works: play, drag, type code. Three things differ.
 *
 * - It remembers nothing and reads nothing it remembered (the timeline, the
 *   panel sizes): an example on a docs page must not replace the user's own
 *   work, which is in the same storage. The theme is only read.
 * - It shows one part of the editor, or all of it (`view`, see styles.css).
 * - Its start can be set by the address: which layer and
 *   keyframe are selected, where the playhead is, which menu is open.
 *
 *   embed     window | stage | properties | curve | timeline | transport | code | menu | live | player
 *             (curve: the keyframe fields with the curve tool, over the transport;
 *             live: the stage and the transport, over the code the stage draws;
 *             player: the stage with the transport)
 *   template  the name of a premade template to start from (model/templates.js)
 *   code      `parent`: the timeline to start from is code that the page around
 *             this one hands over. Only a page of the editor's own site is
 *             listened to (state.js), and nothing is asked: that page is the docs.
 *
 * An editor that was given its timeline in one of these two ways also tells
 * that page what its code is, whenever it is code that works: the docs keep
 * what a reader made of an example. The editor itself still keeps nothing.
 *   select    the name of a layer to select; with `prop` (x, y, scale,
 *             rotation, opacity) and `key` (index) a keyframe
 *   seek      the playhead, in ms
 *   play      any value: start playing
 *   menu      the title of a menu to open (File, Edit…)
 *   do        actions to run, as named in the menus ("share,check")
 *
 * A link with a `#…` fragment opens as it does in the editor: the code is
 * shown and nothing runs before it is accepted. That is how code reaches an
 * editor from a page that is not of its site.
 */
const query = new URLSearchParams(location.search)

export const embedView = query.get('embed')
export const embedded = embedView !== null
export const embedQuery = query

// Which part of the editor to show: a rule in styles.css for each.
if (embedded && embedView !== null) document.documentElement.dataset.embed = embedView
