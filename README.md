# tween.js timeline editor

A small keyframe editor for [tween.js](https://github.com/tweenjs/tween.js), in the spirit of After Effects or
Premiere: layers, keyframes, a curve tool for custom easings, and a compiler that keeps the timeline and its
tween.js code in sync in both directions. Built with dependency-free custom elements (declarative `html` templates, no framework). No web server is needed: open `index.html` and it works.

- **Timeline**: layers (rectangle, circle, text) with `x`, `y`, `scale`, `rotation` and `opacity` tracks.
- **Curve tool**: draw an easing by hand, or start from any built-in tween.js easing.
- **Timeline ⇄ code**: every edit rewrites the code; typing code updates the timeline.
- **Menu**: File (create, open, save, share link), Edit (scale time, restack layers), Media, Format (format and check code), Help.

How to use it is described in the docs, a [Docsify](https://docsify.js.org) site of markdown pages in [`public/docs/`](public/docs/README.md): getting started, guides, how it works, and a reference of every function. The editor links it from **Help › Docs**. The ready-made timelines are in **File › Premade templates**, and are not in the editor's script: each is a file of its own (`dist/templates/<name>.js`, made by `bun run build`), read when it is chosen. The docs show code as text, and where it helps as **live code**: the real editor in the page (its stage, its playback bar and its code panel), with the code of the block to change (`<div data-live></div>` before a ` ```js ` block, see `public/docs/widgets.js`); what a reader changes is kept in that browser's `localStorage`, and the Templates page plays every template, each with **Open in editor**. The templates are also a templates pack, one `.tar.gz` with `pack.json`, the code of every template (`code/`) and its picture (`embeds/`): the docs' Templates page offers it, **File › Import templates…** reads one, and **File › Export template…** writes a timeline the same way. The pack is made from [`public/docs/templates/src/`](public/docs/templates/src) by `bun run templates`; `.npmignore` and `.dockerignore` leave the docs out of packages and images. Docsify is not served from this project, and neither is [Mermaid](https://mermaid.js.org), which draws the diagrams (a ` ```mermaid ` block in a page; no ASCII drawings): the docs page reads both from the jsDelivr CDN, a third party, at the exact versions of the devDependencies and with the hash of each file (`integrity`), so the docs need the network; and the pictures are made by `bun run docs:shots`.

## Run

The editor needs the tween.js `Timeline`, which is not in a published release yet (25.0.0 on npm has none).
`package.json` therefore depends on the upstream commit that has it, `github:tweenjs/tween.js#<commit>`; its
`dist/` is committed, so nothing is built on install. Move to a release when one has the `Timeline`.

Live: <https://tweenjs.github.io/timeline/> (assembled and published from `main` by `.github/workflows/ci.yml`).

```sh
bun install                     # dependencies (only @tweenjs/tween.js is a runtime one)
bun run build                   # dist/editor.js: then open index.html, with no web server
bun run dev                     # the same, built again whenever a file of src/ changes
bun run assemble                # site/: the editor and its docs, as they are published
bun run test                    # model tests, browser unit tests, browser tests
```

The editor is written as ES modules, and a browser does not load modules from a page that was opened as a
file. So `bun run build` (Bun's bundler, no other tool) puts them in one classic script, `dist/editor.js`,
which `index.html` loads: the page then works from a double click as well as from any static host. The docs do
the same in `site/docs/index.html`: opened as a file, they read their pages from a script instead of fetching
them. Only the installed app (the service worker, for offline use) needs http(s), as every service worker does.

Not everything is in that script. The premade templates are scripts of their own beside it, each read when it
is chosen: scripts and not modules, because a page that is a file may not import a module file. three.js, which only a `three` layer needs, and the Lezer grammar, which only
the colours of the code panel need, are read when they are wanted from the jsDelivr CDN (`cdn.jsdelivr.net`, a
third party): the import map in `index.html` names one exact version of each, the one of the devDependency, and
a model test checks that the two agree. That works from a file as well. With no network the editor starts and
works as before, apart from those two: a `three` layer says that three.js could not be loaded, and the code stays
uncoloured. The installed app keeps what it has read from the CDN, so both work offline after they were used once
online. The docs read Docsify and Mermaid from the same CDN, and show nothing without it (or without a kept copy).

The browser tests open the assembled `site/` as files, with no server, and fail on any console warning or
error. They need Playwright's Chromium (`bunx playwright install chromium`), and, for the tests of a 3D scene
and of the code's colours, a network that reaches `cdn.jsdelivr.net`. `bun run lint` and
`bun run format` are Bun's own formatter (`bun fmt`), which reads `.prettierrc.json`.

## How it is built

```
src/model/     the document and everything computed from it; plain ES modules, no DOM, no framework
  types.js         Doc, Layer, Keyframe, Ease
  easingCurve.js   curve easings (cubicBezier, curveEasing), which the editor runs; generated code imports them from @tweenjs/tween.js
  curveTools.js    tracing easings into curves, sampling tracks
  compiler.js      generateCode(doc) and parseCode(code)
  demo.js          the starting timeline
  templates.js     the names of the premade templates (their code is read by src/templates.js when one is chosen)
  share.js         share links: the code in base64, in the URL fragment
src/lib/nimble/  the tiny declarative-reactive custom-element setup (vendored from nimble-html)
src/           the editor as custom elements (state.js, player.js, components/), each with its own ShadowDOM CSS
scripts/build.mjs  bundles src/main.js into dist/editor.js, the one script index.html loads (without three.js and Lezer: the CDN)
test/web/      the same model through Web Test Runner, in a real browser, from the sources
```

### Smooth playback

Playback runs at the refresh rate of the display, and a frame does as little as possible:

- The playhead is **not reactive state**. `player.js` advances it from the `requestAnimationFrame` timestamp,
  updates the tween.js `Timeline`, and calls its listeners. No framework computation runs during playback.
- Per frame, each layer gets one `transform` and one `opacity` write (skipped when unchanged), and the playhead
  one `transform`. These are composited: nothing is laid out or painted again. Moving parts have `will-change`,
  panels have `contain`.
- Text and form fields that follow the playhead (the time readout, the value fields) update at most 30 times a
  second while playing.
- The frame loop only runs while playing.
- Pointer drags are applied once per frame with the latest pointer position; the code panel and storage are
  written once, when the drag ends.
- Edits notify the subscribed custom elements, which re-render their templates; the templates patch only what changed.

### Scrubbing

The player does not tween the layers themselves. It adds one tween per keyframe pair to the `Timeline`, each
driving a private 0 → 1 progress with the segment's easing, and reads a value from the segment under the
playhead. The reason: when several tweens animate the same property one after another, seeking a tween.js
`Timeline` backwards leaves the property at a later tween's value (0 → 100 then 100 → 300, `update(1500)` then
`update(500)` gives 100, not 50). Generated code plays forwards and is not affected.

### Timeline ⇄ code

`generateCode()` writes a module with one plain object per layer and a `Timeline` with one `Tween` per keyframe
pair. `parseCode()` does not parse JavaScript: it runs the code with recording stand-ins for `Tween` and
`Timeline`, and builds the document from what the code animates. So loops, variables, labels and nested
timelines all work, and code the editor cannot show (`repeat`, `yoyo`, `chain()`, overlapping tweens of one
property) is refused with a message.

**Code typed, opened or imported is executed in the page.** Only open code you trust. A shared link is the page's address
with the code in base64 as its fragment (`https://example.org/#aW1wb3J0…`, URL-safe alphabet, readable with
`atob()`, never sent to a server). Since that code would be run, opening a link shows the code and asks first.
Links from before this (`#t=…`, the document as deflated JSON) still open, as data validated field by field.

## Releases

Every push to `main` that passes the checks and the tests is published to the site and, beside that, released: [release-me](https://github.com/dalisoft/release-me) reads the commits since the last tag as [Conventional Commits](https://www.conventionalcommits.org), the way semantic-release does, tags the next version and publishes a GitHub release with the changes. `fix`, `perf` and `revert` make a patch, `feat` and `refactor` a minor, and a breaking change (`feat!:`, or `BREAKING CHANGE:` in the body) a major, or a minor while the version is 0.x. Commits such as `docs`, `test`, `chore` and `ci` make no release.

The docs match the release. The build finds the version the same way before it assembles the site, the docs show it in their sidebar, and every release stays on the site whole, its docs with its editor, under `v/<version>/` (`bun run assemble:versions` assembles each one again from its tag, the newest 20). So the docs of `v0.1.0` open, embed and describe the editor of `v0.1.0`. The tag is made in the name of the committer of the commit it is put on.

## Licence

MIT, see [LICENSE](LICENSE).

## Styling

The interface is styled with CSS only, to look like [Radix Themes](https://www.radix-ui.com/themes): its Button
(soft, solid, ghost), Text Field, Select, Slider, Tabs, Card, Dropdown Menu and Dialog, written as rules on
native elements from Radix Themes's own stylesheets. Radix's components are React-only, so what is shared is
its tokens: [Radix Colors](https://www.radix-ui.com/colors)
(`@radix-ui/colors`: slate as `--gray-*`, indigo as `--accent-*`, plus red, green, amber) and the space, type,
radius and shadow scales of Radix Themes, in `src/radix.css`. The joined light and dark scales live committed in
`src/radix-scales.css`.

What would be script elsewhere is the platform here:

- **Light and dark**: `color-scheme: light dark` and `light-dark()`. The system theme needs no script at all;
  the switcher only sets `data-theme` (and saves it), which overrides it.
- **Menus**: `popover` with `popovertarget` (click, Escape and click-outside close), placed by CSS anchor
  positioning; submenus open by `:hover` and `:focus-within`. The menu bar has no state.
- **Dialog**: the native `<dialog>`, faded in with `@starting-style`.

Still script, because CSS cannot do it: dragging the panel dividers and remembering their sizes, the
playhead and keyframe dragging, and the timeline itself. Anchor positioning needs Chrome 125, Safari 26 or
Firefox 147 or newer. Opening a menu by hovering over its neighbour while another is open is gone: a click
opens each one.
