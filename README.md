# Basket Weaver

Make disc golf hole maps and tee signs. Works offline in your browser.

- Draw holes: tee pads, baskets with circles, flight paths with fairway corridors, OB lines with tick marks, mandos, trees, hazards, drop zones, direction arrows, paths and notes.
- Trace over an aerial screenshot and set its scale, for the whole course or for a single hole.
- Show the whole course on one map with toilets, parking and other facilities.
- Survey a hole with your phone (`tracker.html`): mark the tee, walk flight paths and OB lines, mark the basket and trees, then import the file.
- Turn every hole into a tee sign. The map turns so the tee is at the bottom and the basket at the top.
- Design your own sign template: layout, colors, fonts, logo, and a sponsor logo that can be set per hole. Ten starting styles, including a pirate treasure map.
- Lay out a sign freely in the sign designer (`designer.html`): move text, shapes and the hole map around, connect text to the hole’s number, par, distance and notes with variables, and import the result as a template.
- Save signs as PNG, or all holes as one PDF.
- Keep several courses, and export or import them as files.

## Use it

See the [manual](MANUAL.md) for a quick start and the full workflow.

Download [`docs/index.html`](docs/index.html) and open it in your browser. That's all.
Your work is saved in that browser. Use **Files → Export this course** now and then as a backup.

To see a finished course, import [`Example/downlake-discgolf.basketweaver.json`](Example/downlake-discgolf.basketweaver.json) with **Files → Import course**.

## Develop

Edit `src/index.html`, then build the single offline file:

    node build.mjs

See `CLAUDE.md` for how the code is organised.

## Licences

Fonts: Barlow and Barlow Condensed, SIL Open Font License. PDF export: jsPDF, MIT. See `licenses/`.
