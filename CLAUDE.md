# Basket Weaver

Disc golf hole maps and tee signs, in one HTML file that runs offline in a browser.
Users draw holes on a map (tees, baskets, flight paths, OB lines, trees, mandos, hazards, drop zones, paths),
then turn each hole into a printable tee sign from a shared, editable template.

## Files

- `src/index.html` is the whole app: HTML, CSS and JavaScript in one file. Edit this.
- `src/tracker.html` is a separate phone page that records a GPS survey of one hole (tee as the anchor, then flight paths, OB lines, basket, trees, mandos, drop zones) and saves it as a GPX file (typed `<wpt>` and `<trk>`). `build.mjs` copies it to `docs/tracker.html`.
- `src/designer.html` is a second app, the sign designer: a graphical editor for custom sign layouts. It saves a template file (`app: 'hole-mapper-template'`, `layout.style: 'custom'`, plus `design`) that Basket Weaver imports. `build.mjs` embeds fonts and `signdesign.js` and writes `docs/designer.html`.
- `src/signdesign.js` is shared by both apps: `PRESETS`, `COLOR_FIELDS`, `FONTS` and `SignDesign` (sanitizer and SVG renderer for custom designs). `build.mjs` inlines it into `docs/index.html` and `docs/designer.html`; `src/index.html` and `src/designer.html` load it with a plain `<script src="signdesign.js">`. Keep its top-level names free of clashes with either app.
- `src/vendor/` holds the fonts (Barlow, Barlow Condensed) and jsPDF, loaded locally so `src/index.html` also runs offline.
- `src/vendor/swish-qr.svg` is the Swish donation QR (number 123-133 49 37, message “Donation - BasketWeaver”). It was made once with Swish’s QR service: `curl -X POST https://mpc.getswish.net/qrg-swish/api/v1/prefilled -H "Content-Type: application/json" --data '{"format":"svg","payee":{"value":"1231334937","editable":false},"message":{"value":"Donation - BasketWeaver","editable":true},"border":0,"transparent":true}'`. `build.mjs` embeds it in the Stötta oss dialog.
- `build.mjs` builds `docs/index.html`, a single self-contained file with the fonts and jsPDF embedded. Run `node build.mjs` (no npm install needed).
- `docs/index.html` is the built app. It is what users download, and what GitHub Pages serves. Never edit it by hand; rebuild it.

After changing `src/index.html`, run `node build.mjs` and commit both files.

Versions: the app is in alpha, numbered `0.minor.patch-alpha` in the `VERSION` file (shown under the logo; `build.mjs` fills it in, and `src/index.html` shows `dev`). In each commit, raise the minor number for a new feature and the patch number for a fix, small change or docs edit, and add a row to `CHANGELOG.md` (the commit hash can be filled in on the next commit). Drop `-alpha` only when the final release is made.

## Testing

Open `src/index.html` directly in a browser (double-click, or `start src\index.html` on Windows). No server is needed.
There is no test suite yet. When checking a change, exercise it in the browser: draw elements in Map view,
switch to Sign view, and try export (PNG, PDF, Export course, Import course).
If Playwright is available, a headless check of `docs/index.html` with network blocked confirms it works offline.

## Code map (src/index.html, top to bottom)

1. **CSS.** Color tokens on `:root` with dark-mode overrides. Layouts: three columns above 1100px, map plus sidebar from 600 to 1100px, one column with the map pinned on phones.
2. **Helpers.** `$`, `esc` (HTML escape), `num`, `clamp`, `f3` (round to 3 decimals), `safeColor`, `txt()` (SVG text with halo), and the geometry helpers (`pathD`, `samplePath`, `pointAtLen`, Catmull-Rom curves).
3. **Element registry.** Every map graphic is one `registerType({...})` block: `type`, `label`, `key` (keyboard shortcut), `kind` (`point` | `line` | `area`), `icon`, `hint`, `defaults`, `fields` (drive the side panel), `render(el, ctx)`, optional `renderUnder` (drawn beneath everything, e.g. fairway corridors and paths), `shape`, `hitRadius`, `layer`, `noFit` (ignored when fitting the view), `angleKeys` (props that rotate with the map on signs), `sticky` (tool stays active), `scope` (`course` = course map only, such as the facilities; `both` = holes and course map; unset = holes only; `typesFor(mode)` filters by it). Fields with `remember: true` become the default for the next element of that type (`rememberProp`, `startProps`).
   - To add a new graphic, add one `registerType` block. The toolbar and panel pick it up automatically.
   - Renders work in world meters. `ctx.k` converts screen pixels to meters, so `12 * k` means 12 px.
   - `ctx.theme` is set on signs (from the template). Use `th(ctx, key, value, default)` so elements left at their default color take the template color.
   - A flight path whose first point sits on a tee (or last point on a basket, or either end on a landing zone, the `lz` type) follows it when it is dragged (`linkedEnds()`). `holeDistance()` adds paths that run on from each other through a landing zone; the flight field `linked` turns this off. The link is simply that the points coincide, so dragging an end away breaks it and snapping it back restores it.
   - The `scalebar` type (course only, key `1`) draws a true-length bar from `scaleBarShape()`. When the course map has none, the PNG export adds an automatic one (`scaleBarSVG`) in the bottom-left corner.
   - The measure tool (`MEASURE_TOOL`, key `2`) is not an element type. Its points live in `S.measure` (never saved or exported, tied to the hole or course map they were drawn on) and are drawn in `draw()`; clicks go through `measureClick()`.
   - Type ids must be unique across `registerType` calls and `FACILITIES` (the course facility `water` is drinking water; the body-of-water tool is `lake`).
4. **State.** `S` holds the app state: holes, current hole, selection, tool, view, mode (`map` | `sign`). Holes are sanitized on load (`sanitizeHole`, `sanitizeEl`). Hole numbers are short strings like `5b`.
5. **Undo/redo**, per hole, as JSON snapshots.
6. **Storage.** `Store` saves to `localStorage` per course. In the claude.ai version, `Store.db` syncs to a shared database; in the standalone file `STANDALONE` is true and `Store.db` stays null.
7. **Courses.** An index (`holemapper:courses`) plus one record per course (`holemapper:c:<id>`). Aerial images are under `holemapper:bg:<holeId>`, the course image under `holemapper:cbg:<courseId>`, logos under `holemapper:logo:<courseId>`, sponsor logos under `holemapper:sponsor:<courseId>`, a hole’s own sponsor logo under `holemapper:hsp:<holeId>`. Template library: `holemapper:tpllib` (shared by all courses).
8. **Sign templates.** `PRESETS` (color styles, defined in `signdesign.js`), `LAYOUT_DEFAULT`, `sanitizeTemplate`, `signLayout()` (where blocks sit on the 924 × 1307 sign; `layout.style` is `rail`, the default info rail with a number badge, par and length tiles and a notes card, or `custom`, a design from the sign designer (`T.design`, drawn by `SignDesign.render()` in `signSVG()`; the `map` element’s box becomes the map block, the `sponsor` element’s box the sponsor spot; text variables come from `designVars(h)`), or `overlay`, no side column: the map fills the sign and `overlayInfo()` draws a number badge with a par and length capsule and a notes card over it; the old `column` style was removed and saved templates that used it load as `rail`), `signTransform()` (turns the hole so the tee is at the bottom and fits the map box), `signSVG()` (builds the whole sign as SVG), `agedDefs`/`compassRose` (treasure-map effect). The saved template library (`LIB`) stores look only; title, logo, footer and the sponsor logo settings are course content (`CONTENT_KEYS`). An optional sponsor logo takes the bottom-right corner of the sign; `signLayout(sponsorOn, height)` shortens whatever sits there. The template holds the defaults (show, card, height, logo). `hole.sponsor` overrides them per hole (`null` means use the template), and `sponsorFor(h)` returns what a sign should draw. The sponsor is drawn last, above the aged-paper layers, so it is never faded.
9. **Course map.** `S.mode` is `map`, `course` or `sign`. In `course` mode `curHole()` returns `cm()`, a hole-shaped object (`elements`, `bg`) stored in `S.course.cmap`, so the normal tools, undo and image calibration work on it. It holds the course image and the facilities (the `FACILITIES` types). `S.course.show` says which hole elements to draw on top (`courseOverlaySVG`, `overlayEls`). Holes keep their own coordinates; `hole.cpos` places a hole on the course map (the Move holes tool). A hole with no image of its own shows the course image through `effBg(h)`/`effSrc(h)` (shifted by `cpos`); `hole.noBg` turns that off. Use `effBg`/`effSrc`, not `h.bg`, wherever an image is drawn.
10. **Map rendering and interaction.** `draw()` renders the editor map; `elementsSVG()` handles layering. Pointer handling covers pan, pinch zoom, moving, vertex editing and drawing.
11. **Panels.** `renderSide()` (map mode), `renderCourseSide()` (course mode) and `renderSignSide()` (sign mode, with "This hole" and "Template editor" tabs). Panel inputs use `data-k` (element props), `data-hf` (hole fields), `data-bg`, `data-sg` (sign framing), `data-tp`, `data-tl`, `data-tc` (template).
12. **GPS survey import.** `importGpxFlight()` reads a GPX file from tracker.html (waypoints and tracks with a `<type>`; an untyped track is a flight path), converts it to local meters from the tee, simplifies lines (`simplifyPts`), fits it onto the hole’s own tee and basket by rotation and scale (or places it at true scale, north up, on an empty hole), and adds tee, basket, flight, ob, tree, mando and dz elements.
13. **Export and import.** `saveFile()` (browser download in the standalone file), PNG and PDF export through a canvas, `saveProject()`/`openProject()`, `handleImportFile()`.

## Rules

- Keep it one file with no build-time dependencies, so it keeps working offline.
- Never rename existing `localStorage` keys or the `app: 'hole-mapper-project'` tag in export files. Users' saved courses and old exports depend on them. Old names (Hole Mapper, Chainline, Basket Case) still appear in keys and file checks on purpose.
- Escape any user text with `esc()` before it goes into HTML or SVG, and pass colors through `safeColor()`.
- Sanitize anything loaded from storage or files (see the `sanitize*` functions) and keep loading tolerant of old data.
- Interface text: sentence case, plain words, typographic apostrophes (’) and quotes (“ ”) in visible text.
- The sign preview and the exported PNG/PDF come from the same `signSVG()`, so check both when changing signs. Exported images can't load web fonts or external images; images are converted to data URLs first (`toDataURL`).
