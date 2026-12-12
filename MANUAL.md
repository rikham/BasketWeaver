# Basket Weaver manual

Basket Weaver makes disc golf hole maps, tee signs and a course map. It is one file that runs in your browser and works offline.

## Quick start (10 minutes)

1. **Open the app.** Download `index.html` from the `docs` folder and double-click it, or open the published page.
2. **Name your course.** Click the course name in the top bar and type it.
3. **Add a course image (optional but recommended).** Open the **Course** tab, then **Add image** in the panel on the right. Use a screenshot or aerial photo of the whole course. Pick **Set scale** in the panel, click two points a known distance apart (for example a tee and a basket), type the distance and click **Apply scale**.
4. **Add a hole.** Click **Add hole**. The hole starts empty. Pick the **Tee pad** and **Basket** tools and click to place them, or add a GPS survey (see below).
5. **Draw the hole.** On the **Map** tab pick the **Flight path** tool and click from the tee to the basket. Click the basket to end the path there, or double-click to finish anywhere else. Add OB lines, mandos, trees and so on from the toolbar.
6. **Fill in the details.** In the panel on the right set the hole number, par and notes. The distance comes from the flight path unless you type one.
7. **Make the sign.** Open the **Sign** tab. The map turns so the tee is at the bottom and the basket at the top. Pick a look in **Template editor**, add your logo and title, then **Save sign as PNG**.
8. **Back up.** Open **Files → Export this course** and keep the file somewhere safe. Your work is also saved in the browser, but a backup file is the only copy that survives clearing browser data.

## How it fits together

The app has three views, chosen with the buttons at the top.

| View | What it is for |
| --- | --- |
| **Map** | Draw one hole: tee, basket, flight path, OB, mandos, trees and so on. |
| **Course** | The whole course on one image: where each hole is, plus toilets, parking and other facilities. |
| **Sign** | Turn the current hole into a printable tee sign and design the sign template. |

Typical workflow for a new course:

1. Course tab: add the course image and set its scale.
2. Map tab: add every hole and draw it. Holes show the course image behind them.
3. Course tab: use **Move holes** if holes are not where they belong on the image, then add facilities.
4. Sign tab: choose a template, add your logo and sponsors, then export the signs.
5. Files: export the course as a backup.

## The Map tab

Click **Add hole** for a new hole. Click a hole number in the list to open it.

### Tools

Pick a tool in the toolbar at the bottom of the map. Press **Esc** to go back to Select. Keyboard shortcuts are in brackets.

| Tool | Use it for |
| --- | --- |
| Select and move (V) | Click anything to edit it in the panel. Drag to move it. Drag the white dots on a line to reshape it, and the yellow dots to add a point. Click a white dot (it turns yellow) and press Delete, or double-click it, to remove that point. With no point picked, Delete removes the whole item. To work on several items at once, hold Shift and drag a box around them (anything fully inside is picked), Shift-click items to add or remove them, press Ctrl+A or use **Select all**. Drag any picked item to move them all together; Delete removes them all, and Undo brings them back in one step. |
| Measure distance (2) | Click points along the way you want to measure; the length of each step and the total show on the map and in the panel. Double-click to finish, then click to start a new measurement. Esc clears it. It works on holes and on the course map, and adds nothing to the map: it is never saved or exported. |
| Tee pad (T) | A tee. Set its direction, color and label in the panel. With **Point along the flight path** ticked (the default), a tee turns to point along a flight path that starts on it, when you draw the path, edit its first points, move the tee, add a GPS survey or tick the box. Changing the **Throwing direction** yourself unticks it, so your direction is kept. Tick it again to follow the path. |
| Basket (B) | A basket with a 10 m circle. A second circle is optional. |
| Flight path (F) | The line from tee to basket. Points snap to the tee, basket and landing zones, clicking the basket or a landing zone ends the path there, and the ends follow them when you move the tee or basket. Untick “Follow the tee and basket when they move” in the panel, or drag an end away, to disconnect it. Shows length and an optional fairway corridor. |
| Landing zone (L) | Where a disc is expected to land. Flight paths snap to it and follow it when you move it, so draw one path from the tee to the landing zone and another from it to the basket. The hole distance adds the paths together, and the fairway corridor runs on through the landing zone as one: it widens from the first tee to the last basket, using the width settings of the first and last path. Set its size, color, label and tinted area in the panel. Drag the label and distance text on the map to move it as one; **Reset position** puts it back. Tick **Show distance from the tee** to print the distance to it, measured along the flight paths that lead there. |
| Distance marker (E) | A small marker that shows its distance from the tee, for example one every 50 m along the flight path. Click on the flight path: the marker snaps onto it, and the tool stays active so you can drop several (pick Select when done). The distance is measured along the path, adding earlier paths when it runs on through a landing zone. Choose **To the basket** in the panel for the distance still to go. A marker away from any path shows the straight-line distance. |
| Mando (M) | A mandatory marker. Point its arrow the way the disc must pass. |
| Drop zone (D) | A drop zone marker. |
| Direction arrow (A) | For example the way to the next tee. |
| Tree (R) | Click to drop many trees. Esc when done. |
| OB line (O) | Out of bounds, with tick marks. Add arrows at the start, the end or both to show that the line continues. Double-click to finish. |
| Path, road or creek (P) | A line drawn under everything else. Pick the blue color for a creek. |
| Water (Q) | A pond or lake: click around it and close the shape. |
| Hazard area (H) | An area such as water. Click the first point or press Finish to close it. |
| Text note (N) | A label you type in the panel. |

Pan by dragging empty ground (or Space and drag). Zoom with the scroll wheel or by pinching. The buttons on the right zoom and fit the hole to the screen. **Delete** removes the selected item.

**Hole number badge.** The number next to a tee on the map can be dragged to a better spot. Reset it from the tee’s panel. On the Course tab you can drag the numbers too; those positions are kept separately for the course map.

**Layer order.** Each type has its own place in the stack (areas at the back, then lines, then points). To change that for one item, select it and use **Bring to front** or **Send to back** in the panel. **Normal** puts it back. Paths, roads and creeks are always drawn under everything else.

### Hole details

In the panel: hole number (short text such as `5b` works), par, name, distance and notes. Leave distance blank to use the length of the main flight path. Alternate lines (dashed) are not counted.

### Aerial image

Each hole shows the course image if there is one. In the **Aerial image** card you can:

- **Use own image** to give this hole its own screenshot, then **Move image**, **Set scale** and set the opacity.
- **No image** to show nothing behind this hole.
- **Use course image** to go back to the course image.

### Survey a hole with your phone (GPS)

1. Open `tracker.html` on your phone (it is published next to the app). Type a name for the track, for example “Hole 5”, in **Name of this track**. Then tap **Start GPS** and wait until the dot is green.
2. Stand on the tee pad and tap **Mark tee here**. The tee is the anchor point for everything else on the hole.
3. Record what you like, in any order:
   - **Flight path** or **OB line**: tap to start, walk the line, tap again to stop. Record as many lines as you want.
   - **Basket**, **Tree**, **Mando**, **Drop zone** and **OB point**: stand on the spot and tap, then keep still for 10 seconds while the button turns from red to green. Marking the basket while a flight path is recording ends the path there.
   - **OB point**: mark it at an important spot along an OB line, such as a corner. On import the OB line passes exactly through it and is only simplified between such points. OB points with no recorded line near them are joined, in the order you marked them, into an OB line.
4. Tap **Save GPX file**. The file is named after the track plus the date and time, for example `Hole_5_20261205_143012.gpx`, so an older survey is never overwritten. Without a name the file starts with `survey`. After a save the name is cleared. Use **Undo last** for mistakes. Tap **Discard everything** before the next hole.
5. Move the `.gpx` file to your computer. In the app, open the hole, choose a **Line detail** in the **Survey from GPS** card, click **Add GPS survey** and pick the file. Everything becomes normal, editable elements. Line detail sets how closely flight paths and OB lines follow your walk: **Simple** keeps very few points, **Medium** (the default) keeps the main bends, **Detailed** and **As recorded** keep almost everything. If a line looks too rough, undo and add the file again with a higher level.

The **Placement** setting decides how the survey is laid on the hole. **Keep north up** (the default) keeps the orientation you recorded, so the hole lies on the map the way it lies on the ground. Its tee goes on the hole’s tee, or at the centre of an empty hole. The sign still turns the hole so the tee is at the bottom. **Fit to the tee and basket on this map** turns and scales the survey so its tee and basket land on the ones already drawn (for example when you traced the hole on an aerial image), and they are not duplicated. A flight path always runs from the tee to the basket on the map, scaled to the distance between them. If you walked past the basket and back, the path ends where it came closest to the marked basket. Older files with a single trail still work and become a flight path.

The tracker needs location permission and a secure (https) page. Your marks are kept on the phone until you discard them.

## The Course tab

Shows every hole over the course image.

- **Course image** card: add, replace, move and set the scale of the image. Every hole uses it as its background unless it has its own.
- **Move holes** tool (G): drag a hole to place it on the image. This only moves the hole on the course map.
- **Map frame** (tool Z): the course map export works like a sign. Add a frame, then resize it by dragging its white corner handles, rotate it with the slider and move it (drag with the Move frame tool). The PNG shows only what is inside the yellow frame, turned so the frame is upright, with a compass rose pointing north (the top of the course map). The compass starts in the bottom-left corner; drag it to move it, drag the dot on its edge to resize it, or untick **Compass rose** to remove it. **Fit to course** frames everything, **Use current view** takes what is on screen, **Remove** goes back to exporting everything.
- **Scale bar** (tool 1): click the map to place one. Set its length in your units (m or ft), direction, size and color in the panel, and drag it to move it. It is saved in the PNG. If the course map has no scale bar, the PNG gets a small automatic one in the bottom-left corner instead.
- **Facilities**: toilet, trash bin, parking, information, bench, shelter, drinking water, first aid, start area, entrance and practice basket. Pick one in the toolbar and click the map. Set size, color and a label in the panel. You can also draw trees, paths and roads, hazard areas and text notes on the course map.
- **Show from the holes**: choose what to show from the holes: hole numbers, tees, baskets, basket circles, flight paths and their lengths, fairway corridors, and other element types.
- **Save course map as PNG** in the top bar exports the course map.

Tip: set the scale of the course image first. New holes start empty, and holes you drew before the course image existed start at one spot, so use Move holes once to place them.

## The Sign tab

Each sign shows the hole map, hole number, par, length and notes.

### This hole

- **Extra rotation, Zoom, Shift** fine-tune how the map sits in the frame. **Reset view** undoes this.
- Par, distance and the sign text (rules and notes) can be edited here too.
- **Sponsor logo**: starts from the template. Show or hide it for this hole, give this hole its own logo, choose card or no card, and set the height.
- **Save sign as PNG** saves this hole. **Save all signs as PDF** makes one A4 page per hole.

### Template editor

The template decides how every sign looks.

- **Templates**: pick one of ten starting styles (including a pirate treasure map), then save your own design under a name. You can export and import templates as files.
- **Content**: title, footer text, logo and the default sponsor logo.
- **Layout**: a custom design made in the sign designer (see below), the info rail (a side column), or an overlay on the map (the map fills the sign; a number badge with a par and length capsule sits in a top corner, and the notes go in a card along the bottom edge), which side the info sits on, header size, frame thickness, corner rounding, typeface, number size, title size, par and length labels, sign text size.
- **Colors and map**: fairway opacity, flight path style and arrows, aerial image on the sign, label size, map rotation (auto or north up), paper effect (the old treasure map look) and compass.

The title, logo, footer and sponsor settings belong to the course. Look settings belong to the template and can be shared between courses.

### Design your own layout (the sign designer)

`designer.html` is a second app, published next to Basket Weaver (the Template editor links to it). It works offline too. Use it to place every part of the sign yourself, then bring the result into Basket Weaver as a template.

1. **Start from a layout** (banner and badge, full-map poster, info panel at the side, or blank), or add elements with the buttons on the left: text, rectangle, circle, line, image, **Hole map**, **Course logo** and **Sponsor logo**.
2. **Move things around.** Click an element on the sign to select it. Drag it to move it (pink guide lines snap it to the edges, the middle and other elements; hold Alt to turn snapping off). Drag the square handles to resize, the round handle to rotate (Shift snaps to 15°). Arrow keys nudge (Shift for 10 units), Ctrl+D duplicates, Delete removes, `[` and `]` change the stacking order. The Layers list shows what is in front.
3. **Connect text to information with variables.** Type `{{number}}` or click a variable chip under the text box. On every sign the variable is replaced by that hole’s information: hole number, par, distance (with or without the unit), hole name, notes, and the course’s title, name and footer, plus the par and length labels from the Template tab. Use “Show this element” to leave a part out when its information is missing, for example the notes card when a hole has no notes. Set a text to “Shrink the text to fit the box” so long notes still fit.
4. **Colors.** An element’s color can be a “style color” (such as Frame, Hole number or Notes box) or a fixed color of your own. Style colors follow the template’s color style, so the same design can be re-colored in Basket Weaver. The Template tab sets the style colors, the default font, the par and length labels, and the map options (compass, flight line style, paper effect).
5. **Preview data** lets you try other numbers, names and notes. The Hole map element is drawn with a sample hole; Basket Weaver draws each real hole in that box, turned so the tee is at the bottom. Keep exactly one.
6. **Save template** downloads a `.json` file. In Basket Weaver open the Sign tab, Template editor, **Import template**. The layout is then set to “Custom design from the sign designer” and used for every hole, in the preview and in PNG and PDF exports. The sponsor logo goes where the Sponsor logo element is, the course logo where the Course logo element is.

The designer keeps your work in this browser, so you can close it and come back, and it can also open a template file again (**Open**) to change it. Pictures you add are stored inside the template file, so keep them small.

## Courses, files and backups

The **Files** menu lists your courses and lets you:

- **New course**, or switch to another course.
- **Export this course**: one file with all holes, images, template and sponsor logos.
- **Import course**: opens an exported file as a new course. The repository has an example, `Example/downlake-discgolf.basketweaver.json`, that you can import to see a finished course.
- **Delete this course** (click twice to confirm).

Everything is stored in the browser on this computer. Clearing browser data erases it, so export now and then.

The browser allows about 5 MB per site, shared by all your courses. The **Files** menu shows how full it is, with a size next to each course. Images take almost all of the space (roughly 0.4–1.2 MB each), so a course with one course image costs about one image, while every hole with its own image adds another. When the bar turns red, export the courses you want to keep and delete courses or images you don’t need. Images that nothing uses any more, such as removed images or deleted holes, are cleaned up automatically the next time you open the app or a course.

## Other things

- **m / ft** in the top bar switches units.
- **Undo and redo** are in the top bar (Ctrl+Z, Ctrl+Shift+Z). Each hole has its own history, and the Course tab has one too. Moving a hole with Move holes cannot be undone.
- The heart button in the top bar opens a small page for supporting the club with Swish.

## Troubleshooting

- **My transparent logo shows a checkerboard.** The file itself contains the checkerboard as pixels (common with images saved from the web or screenshots). Export it again from the original with real transparency.
- **The sign preview looks different from the PNG.** They are drawn from the same data. Reload the page and try again, and tell us if it still differs.
- **My work is gone.** The browser data was probably cleared. Import your last exported file from **Files → Import course**.
- **Storage is full.** Check the meter in the **Files** menu. Export the course, then delete courses or images you do not need.
