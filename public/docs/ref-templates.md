# Templates

The editor starts with one small demo, and has nine ready-made timelines in its menu: **File › Premade templates**. Choose one, and press <kbd>Space</kbd> to play. There is nothing to download first.

Each of them plays on this page, [further down](ref-templates?id=at-a-glance): press Play on one, and **Open in editor** to have it in the editor. The menu leads here too: **File › Premade templates › See them play…** and **Help › Templates**.

- A template **replaces your timeline**, as **one undo step**: press **Undo** (<kbd>Ctrl</kbd>+<kbd>Z</kbd>) and your timeline is back.
- It opens **paused at 0 s**. The code panel shows its code as it is written, and the status reads **In sync**.
- **Every scene loops**: the end is the same as the start.
- The templates are not part of the editor's own script: each is a file of 40 to 160 kB, **read when it is chosen** and not before. The first time, that needs the network; the installed app keeps the ones it has read.
- On a phone or a tablet, the menu button lists them under **Premade templates…**.

A link can open one: `…/timeline/?template=dot-globe` opens the editor with the Dot globe, as choosing it in the menu does. The names are those of the files: `dot-globe`, `double-helix`, `planet-and-moons`, `card-carousel`, `warp-tunnel`, `sign-in-flow`, `launch-film`, `dashboard`, `black-hole`.

## Templates packs

Templates of your own, or of someone else, travel as a **templates pack**: one `.tar.gz` file that holds templates, each with its code and its picture. The nine templates above are also a pack: <a href="templates/templates.tar.gz" download>templates.tar.gz</a> (0.8 MB).

### Import a pack

1. In the editor, choose **File › Import templates…** and pick the pack. (**File › Open…** takes a pack too.)
2. A dialog lists the templates, each with its picture, its name and a line about it.
3. Choose one. Press <kbd>Space</kbd> to play.

- The pack is read **in your browser**: nothing is uploaded.
- Importing a pack runs nothing. **Choosing a template runs its code in the page**, like opening a file, so import only packs from someone you trust.
- A template of a pack opens as a premade one does: in place of your timeline, as one undo step, paused at 0 s.
- The pack stays loaded while the page is open: **File › Import templates…** shows the list again, and **Import another pack…** in it loads a different one. After a reload, import the pack again.

If a pack cannot be read, a dialog says why: for example `This is not a templates pack: it has no pack.json.` or `Dot globe: code/dot-globe.js is not in the pack.`

### Export a template

**File › Export template…** saves your timeline the same way: it asks for a name and a line about it, and downloads a pack of that one template, such as `my-bounce.tar.gz`. Anybody imports it like the pack above. It holds the code of the code panel and no picture.

### What is in a pack

A pack is a gzipped tar archive of a manifest, `pack.json`, and the files it names:

```text
pack.json
code/dot-globe.js
embeds/dot-globe.png
code/double-helix.js
embeds/double-helix.png
…
```

```json
{
	"format": "tweenjs-timeline-templates",
	"version": 1,
	"name": "My templates",
	"templates": [
		{"name": "Bounce", "description": "A ball that bounces", "file": "code/bounce.js", "image": "embeds/bounce.png"}
	]
}
```

- `file` is the code of a timeline, exactly as **File › Save** writes it ([Code format](ref-code)). By habit it is in `code/`.
- `image` is optional: a `.png`, `.jpg`, `.webp`, `.gif` or `.svg`, best at 16:9. By habit it is in `embeds/`.
- `description` is optional. A pack may hold up to 200 templates and 64 MB.

To make a pack of several templates by hand, put `pack.json` and the files in a folder and archive it: `tar czf my-templates.tar.gz -C my-templates .` The files may be at the top of the archive or inside one folder.

The pack on this page is made that way from `public/docs/templates/src/` by `bun run templates`. The files of **File › Premade templates** are made from the same sources, by `bun run build`.

## At a glance

| Template                                              | Layers | Length | Keyframes | Made of                                               |
| ----------------------------------------------------- | ------ | ------ | --------- | ----------------------------------------------------- |
| [Dot globe](ref-templates?id=dot-globe)               | 42     | 6 s    | 1,004     | 42 circles                                            |
| [Double helix](ref-templates?id=double-helix)         | 42     | 4 s    | 553       | 28 circles, 14 rectangles                             |
| [Planet and moons](ref-templates?id=planet-and-moons) | 71     | 8 s    | 545       | 71 circles                                            |
| [Card carousel](ref-templates?id=card-carousel)       | 15     | 6 s    | 960       | 10 rectangles (5 cards, front and back), 5 pager dots |
| [Warp tunnel](ref-templates?id=warp-tunnel)           | 51     | 3.6 s  | 1,474     | 51 circles                                            |
| [Sign-in flow](ref-templates?id=sign-in-flow)         | 127    | 16.4 s | 793       | 31 rectangles, 69 circles, 27 texts                   |
| [Launch film](ref-templates?id=launch-film)           | 138    | 15.6 s | 1,387     | 78 rectangles, 42 circles, 18 texts                   |
| [Dashboard](ref-templates?id=dashboard)               | 173    | 17.2 s | 1,801     | 102 rectangles, 23 circles, 48 texts                  |
| [Black hole](ref-templates?id=black-hole)             | 3      | 16 s   | 14        | 1 three.js scene, 2 texts                             |

_Keyframes_ counts every keyframe of every property of every layer.

## Flat layers that look 3D

The first five are 3D-looking scenes made of **flat layers**. The editor is flat: a layer has a position, a scale, a rotation and an opacity. So depth is drawn the way a 2D animator draws it:

- Each scene is written as 3D motion, **projected** to 2D, and **baked into ordinary keyframes**: between two keyframes the editor can only ease, so each stretch of the motion is matched against the built-in easings (a quarter turn of a circle is exactly `Sinusoidal.In` or `.Out`), then traced with the [curve tool](ref-curve), and split in two where neither follows it closely enough.
- **Far things are smaller and dimmer.**
- Something that passes **behind** another thing is a pair of layers, named _(front)_ and _(back)_, one above and one below the other. Only one shows at a time, and they swap at the crossing.
- Motion that no built-in easing describes, such as perspective, is a curve drawn with the curve tool.

### Dot globe

<div data-live="player" data-template="dot-globe" data-title="Dot globe"></div>

A sphere of dots turning on a tilted axis, with a satellite. Forty dots are spread evenly from pole to pole on a spiral, so that the sphere looks full; the dots on the far side are smaller and dimmer.

### Double helix

<div data-live="player" data-template="double-helix" data-title="Double helix"></div>

A double helix turning on its long axis: two strands of 14 dots (blue and pink) with 14 thin rungs between them. A rung is seen edge on twice a turn, so its scale goes through zero.

### Planet and moons

<div data-live="player" data-template="planet-and-moons" data-title="Planet and moons"></div>

Three moons (Io, Europa and Titan) circle a planet, **passing in front of it and behind it**. A circle seen from a low angle is a flat ellipse, so each orbit is an ellipse turned a little on the screen. A moon is a pair of layers that swap places at the crossing. Around them are the dotted orbits, the planet with its shine and glow, and a field of stars.

### Card carousel

<div data-live="player" data-template="card-carousel" data-title="Card carousel"></div>

Five cards on a ring (each card is a front and a back layer) and five pager dots. It turns **one card at a time**, with a rest between the steps (`Cubic.InOut` over 760 ms of every 1.2 s), and the cards at the back are behind those at the front.

### Warp tunnel

<div data-live="player" data-template="warp-tunnel" data-title="Warp tunnel"></div>

Rings of lights rush past the viewer, twisting as they come: five rings of ten lights, each ring following the last. At the end of a flight the ring jumps back to the far end, with the jump written as two keyframes one millisecond apart.

## Product motion

The next three are **product motion**: an interface that builds itself, a pointer that uses it. They are 15 to 17 seconds long and have 127 to 173 layers, folded in the timeline.

### Sign-in flow

<div data-live="player" data-template="sign-in-flow" data-title="Sign-in flow"></div>

A button, a form, a code and a profile. A button is pressed and becomes a card; an email is typed, then a password, then a six-digit code; a profile appears and its bell rings. On a light ground.

### Launch film

<div data-live="player" data-template="launch-film" data-title="Launch film"></div>

A prompt, streaming code and the page it makes. A mark, a prompt, code streaming past, and then a glass card with a headline and a button that asks to be pressed. On a dark ground with slow warm light.

### Dashboard

<div data-live="player" data-template="dashboard" data-title="Dashboard"></div>

Numbers that count, bars, a line and a pointer: a side bar, numbers that count, bars that grow, a line that draws itself with a reader running along it, and a progress meter. The pointer changes the view twice, and everything answers.

## Real 3D

### Black hole

<div data-live="player" data-template="black-hole" data-title="Black hole"></div>

Light traced around a hole, with planets: a real **three.js** scene, in one layer with the shape `three`, and two captions. The scene is the layer's own code, in the code panel with the timeline, with real `import`s. The timeline flies the camera: `rotation` is where it is on its orbit around the hole (once around in 16 s, so it loops) and `scale` is how close it is. How it works, and how to edit it, is in [Three.js scenes](guide-three) and [Three.js scene contract](ref-scene).

## See also

- [Your first animation](guide-first-animation): start from an empty timeline instead.
- [Menus and actions](ref-menu)
- [Sharing and opening links](guide-share): the links of the big templates are very long, so they travel in a pack.
