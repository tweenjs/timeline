# Phone, tablet and the installed app

The editor fits the window it is in, and works by touch. On a tablet and a phone the menu bar is replaced by the **menu button** (☰) of the toolbar: it opens the same actions as a sheet, with the duration, the theme and **Reset demo**.

## The window

| Window                                      | Layout                                                                                                   |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Wider than 1024 px, with mouse              | The desktop window: menu bar, three panels around the stage.                                             |
| Tablet (up to 1024 px, or any touch screen) | The stage beside **Properties** or **Code** (the tabs over it pick one), the timeline below.             |
| Phone (up to 700 px)                        | The stage, the playback bar, and one panel: the tabs along the bottom pick Timeline, Properties or Code. |
| Phone on its side                           | The stage and the playback bar on the left, one panel on the right.                                      |

## Gestures

| Where      | Gesture                                                          | Action                                       |
| ---------- | ---------------------------------------------------------------- | -------------------------------------------- |
| Stage      | Drag a layer                                                     | Moves it (sets x and y at the playhead).     |
| Stage      | Two fingers, pinch and turn                                      | Scales and rotates the selected layer.       |
| Stage      | Tap the empty stage                                              | Selects nothing.                             |
| Timeline   | Drag with one finger                                             | Scrolls.                                     |
| Timeline   | Two fingers, pinch                                               | Zooms the timeline around the fingers.       |
| Timeline   | <kbd>Ctrl</kbd> + wheel, or a trackpad pinch                     | The same zoom, with a mouse.                 |
| Ruler      | Drag                                                             | Scrubs the playhead.                         |
| Lane       | Tap twice                                                        | Adds a keyframe there.                       |
| Keyframe   | Drag                                                             | Moves it in time.                            |
| Properties | **Delete keyframe**                                              | Removes the selected keyframe.               |
| Curve tool | Drag a point or a handle; tap the graph twice; tap a point twice | Shapes the easing; adds a point; removes it. |

Each gesture is one undo step.

## Install it

The editor is an installable web app, and opens with no network once it has been opened online.

- **Android, and Chrome or Edge on a computer:** the menu button (☰) › **Install as an app**, or the install button of the address bar.
- **iPhone and iPad:** in Safari, **Share** › **Add to Home Screen**.

Online, the app always reads the newest files; the kept copies are only used when there is no network.

Two libraries are the exception: three.js (for a `three` layer) and the grammar that colours the code. They are loaded from the jsDelivr CDN (`cdn.jsdelivr.net`, a third party) at a fixed version, the first time they are needed, and are kept from then on. So with no network a `three` layer draws only after one has been drawn online, and the code is coloured only after it has been coloured online; everything else works at once. The same holds for these docs, which read Docsify and Mermaid from that CDN: they open offline after they were opened online in the installed app.
