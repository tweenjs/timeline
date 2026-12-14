# Menus and actions

The menu bar has five menus. Every item is an _action_: the same action can also be reached from a button or a key, which is noted where it applies.

## How the menus behave

- **Click** a menu title to open its menu. Nothing opens by hovering alone.
- Once a menu is open, **moving the pointer over another title opens that one instead**.
- **Moving the pointer out** of the menu bar and the open menu closes it.
- **Escape**, or a click anywhere outside, closes it too. Choosing an item closes the menu and runs the action.
- A **submenu** (an item with ▸) opens while the pointer is over it or the keyboard focus is inside it.
- Menu items are buttons, so they can be reached with <kbd>Tab</kbd> and pressed with <kbd>Enter</kbd> or <kbd>Space</kbd>.
- A **disabled** item is greyed out and says so in its tooltip.

> [!NOTE]
> Edits made from a menu (New layer, Bring to top, Scale…) are refused while the timeline plays, like any other edit. Pause first. See [the editing lock](ref-timeline?id=the-editing-lock).

## File

<figure class="themed">
<img class="light" src="img/menu-file.png" alt="The File menu: Create, Open, Save and Share" loading="lazy">
<img class="dark" src="img/menu-file-dark.png" alt="The File menu in the dark theme" loading="lazy">
</figure>

| Item                    | Hint                                       | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Create**              | Empty timeline                             | Replaces the timeline with an empty one (4 s, no layers), as one undo step. Stops playback and puts the playhead at 0 s.                                                                                                                                                                                                                                                                                                                                  |
| **Open…**               | JS timeline · <kbd>Ctrl</kbd>+<kbd>O</kbd> | Opens a file picker for `.js`, `.mjs` or `.ts` files. The file's text is put in the Code panel exactly as written and compiled, the same as typing it. If it compiles, playback stops at 0 s and the toast says `Opened <name>`. If it does not, the code stays in the panel and the _Check code_ dialog shows why. **The code is run in this page: open only files you trust.** Choosing a [templates pack](ref-templates) here imports it instead.      |
| **Save**                | JS timeline · <kbd>Ctrl</kbd>+<kbd>S</kbd> | Downloads the code panel's text as `timeline.js`.                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Premade templates ▸** |                                            | A submenu of the nine [templates](ref-templates) that come with the editor. Choosing one opens it as one undo step, paused at 0 s. **See them play…**, the last item, opens the [templates](ref-templates) page, where each one plays and has an **Open in editor** button. The code of a template is read when it is chosen, so the first time needs the network. On a phone or a tablet the item is **Premade templates…**, and lists them in a dialog. |
| **Import templates…**   | .tar.gz pack                               | Opens a file picker for a [templates pack](ref-templates), a `.tar.gz` file. A dialog then lists its templates with their pictures, and choosing one opens it as one undo step, paused at 0 s. While a pack is loaded, the item shows the list again.                                                                                                                                                                                                     |
| **Export template…**    | .tar.gz pack                               | Asks for a name and a line about the timeline, and downloads it as a [templates pack](ref-templates) of one template, such as `my-bounce.tar.gz`.                                                                                                                                                                                                                                                                                                         |
| **Share…**              | Link                                       | Makes a [share link](ref-share) of the code (the code as written if it compiles, else the code of the timeline shown). On devices with a share sheet it opens that; otherwise it copies the link to the clipboard (_Link copied to the clipboard._); if even that is refused, a dialog shows the link selected so you can copy it.                                                                                                                        |

<figure class="themed">
<img class="light" src="img/share-dialog.png" alt="The Share dialog showing a link" loading="lazy">
<img class="dark" src="img/share-dialog-dark.png" alt="The Share dialog in the dark theme" loading="lazy">
<figcaption>The Share dialog, when the link cannot be copied automatically.</figcaption>
</figure>

## Edit

<figure class="themed">
<img class="light" src="img/menu-edit.png" alt="The Edit menu: Scale and the layer items" loading="lazy">
<img class="dark" src="img/menu-edit-dark.png" alt="The Edit menu in the dark theme" loading="lazy">
</figure>

| Item               | Hint                                          | What it does                                                                                                                                                                                                                                                                                                                               |
| ------------------ | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Scale…**         | Stretch time                                  | Opens a dialog with a percentage (1 to 10000, default 100). Every keyframe time and the duration are multiplied by it and rounded; values and easings are kept, the playhead keeps its place proportionally. 50% plays twice as fast, 200% half as fast. Keyframes that would round onto the same time are kept 1 ms apart. One undo step. |
| _Layers_           | (heading)                                     |                                                                                                                                                                                                                                                                                                                                            |
| **New layer**      |                                               | Adds a rectangle named `Rect 2`, `Rect 3`… (the count of rectangles plus one) at the centre of the stage, on top of the stack, and selects it.                                                                                                                                                                                             |
| **Bring to top**   | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>]</kbd> | Moves the selected layer to the top of the stack (first in the list, drawn last).                                                                                                                                                                                                                                                          |
| **Bring forward**  | <kbd>Ctrl</kbd>+<kbd>]</kbd>                  | One step towards the top.                                                                                                                                                                                                                                                                                                                  |
| **Send backward**  | <kbd>Ctrl</kbd>+<kbd>[</kbd>                  | One step towards the bottom.                                                                                                                                                                                                                                                                                                               |
| **Send to bottom** | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>[</kbd> | To the bottom of the stack.                                                                                                                                                                                                                                                                                                                |

The four restacking items need a selected layer (_Select a layer first._ otherwise) and say so if the layer is already there (_Card is already at the top._). The selection follows the layer. Each move is one undo step. Undo and Redo are not in a menu: they are the header buttons and <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd>.

## Media

<figure class="themed">
<img class="light" src="img/menu-media.png" alt="The Media menu: Play, Pause, Stop and Restart" loading="lazy">
<img class="dark" src="img/menu-media-dark.png" alt="The Media menu in the dark theme" loading="lazy">
</figure>

| Item        | Hint             | What it does                                                                                                                                                           |
| ----------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Play**    | <kbd>Space</kbd> | Starts playing from the playhead (from 0 s if it is at the end). Remembers that _you_ chose to play: see the [autoplay rule](ref-timeline?id=when-it-plays-by-itself). |
| **Pause**   | <kbd>Space</kbd> | Pauses. The playhead rests on the 10 ms grid.                                                                                                                          |
| **Stop**    | Pause at start   | Pauses and puts the playhead at 0 s.                                                                                                                                   |
| **Restart** | Play from start  | Pauses, goes to 0 s and plays.                                                                                                                                         |

They are the same actions as the buttons of the playback bar. Pause is never greyed out in the menu (pausing when nothing plays does nothing); the toolbar's Pause button is.

## Format

<figure class="themed">
<img class="light" src="img/menu-format.png" alt="The Format menu: Format code and Check code" loading="lazy">
<img class="dark" src="img/menu-format-dark.png" alt="The Format menu in the dark theme" loading="lazy">

</figure>

| Item            | What it does                                                                                                                                                                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Format code** | Compiles the code in the Code panel and, if it compiles, rewrites it in the editor's own style (the same text the editor would have generated). Toast: _Code formatted._ If it does not compile, shows _Check code_ instead. Your comments and layout are replaced. |
| **Check code**  | Compiles the code **without changing the timeline** and reports in a dialog: _No problems found._ with a summary (`3 layers, 12 keyframes, 4000ms.`), or _The code compiles, with notes:_ and each warning, or _The code does not compile_ and the error.           |

## Help

| Item          | What it does                                                                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **About**     | A dialog: what the editor is, the tween.js version it runs, and that timelines are saved in this browser only and links carry the code (nothing is uploaded). |
| **Docs**      | Opens these docs in a new tab.                                                                                                                                |
| **Templates** | Opens the [templates](ref-templates) page in a new tab: each template, playing.                                                                               |
