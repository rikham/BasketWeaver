/* Shared by Basket Weaver (index.html) and the sign designer (designer.html).
   It holds the color styles, the fonts, and SignDesign: the sanitizer and renderer for custom sign designs.
   A design is a list of elements (text, shapes, images, and placeholders for the hole map, logo and sponsor logo)
   on the 924 x 1307 sign. Text can contain variables such as {{number}}; colors can be a hex value or a style color like $frame.
   Keep this file free of top-level names that index.html or designer.html also declare. */

const PRESETS = {
  parkland: { label: 'Parkland (dark green)', opacity: .42, colors: { page: '#efefef', title: '#134a3c', frame: '#134a3c', numberBox: '#ffffff', number: '#134a3c', bandText: '#ffffff', notesBox: '#ffffff', notesText: '#3b3b3b', map: '#0e6a59', tree: '#0a5244', fairway: '#ffffff', flight: '#e8743b', ob: '#ffffff', tee: '#3dd6a0', ring: '#ffffff', path: '#b08d5a' } },
  meadow: { label: 'Meadow (light)', opacity: .5, colors: { page: '#ffffff', title: '#26332b', frame: '#26332b', numberBox: '#ffffff', number: '#26332b', bandText: '#ffffff', notesBox: '#f3f3ef', notesText: '#26332b', map: '#8db36b', tree: '#4f7a3a', fairway: '#f6f2cf', flight: '#ffffff', ob: '#d93a3a', tee: '#4a4a4a', ring: '#ffffff', path: '#d8c9a8' } },
  night: { label: 'Night (navy and gold)', opacity: .28, colors: { page: '#10182b', title: '#ffffff', frame: '#f2c230', numberBox: '#1b2742', number: '#f2c230', bandText: '#10182b', notesBox: '#1b2742', notesText: '#e8ecf5', map: '#1f3a4f', tree: '#152a3a', fairway: '#9fd3ff', flight: '#f2c230', ob: '#ff6b6b', tee: '#7be0b0', ring: '#ffffff', path: '#5e6b7e' } },
  lakeside: { label: 'Lakeside (blue)', opacity: .38, colors: { page: '#eaf2f7', title: '#0d3b5c', frame: '#0d3b5c', numberBox: '#ffffff', number: '#0d3b5c', bandText: '#ffffff', notesBox: '#ffffff', notesText: '#22384a', map: '#2f7f9e', tree: '#1f5f78', fairway: '#e6f6ff', flight: '#ffd447', ob: '#ffffff', tee: '#ffd447', ring: '#ffffff', path: '#9fb8c4' } },
  autumn: { label: 'Autumn (rust and olive)', opacity: .4, colors: { page: '#f3ece0', title: '#6b3212', frame: '#7a3b16', numberBox: '#fff8ee', number: '#7a3b16', bandText: '#fff8ee', notesBox: '#fff8ee', notesText: '#4a2a14', map: '#5f6b2f', tree: '#3f4a1e', fairway: '#f2d79a', flight: '#ffffff', ob: '#ffffff', tee: '#e07a2e', ring: '#fff3d6', path: '#c49a5e' } },
  winter: { label: 'Winter (snow)', opacity: .9, opts: { flightDash: false }, colors: { page: '#f5f8fa', title: '#1e2a36', frame: '#3a5a78', numberBox: '#ffffff', number: '#3a5a78', bandText: '#ffffff', notesBox: '#ffffff', notesText: '#1e2a36', map: '#dfe8ee', tree: '#5b7a6b', fairway: '#ffffff', flight: '#2f6fd1', ob: '#d6453d', tee: '#3a5a78', ring: '#3a5a78', path: '#b9c6cf' } },
  club: { label: 'Club red', opacity: .4, colors: { page: '#ffffff', title: '#b3202a', frame: '#b3202a', numberBox: '#ffffff', number: '#b3202a', bandText: '#ffffff', notesBox: '#fff3f2', notesText: '#3a1416', map: '#3f7a3a', tree: '#28552a', fairway: '#ffffff', flight: '#ffffff', ob: '#ff5a5a', tee: '#b3202a', ring: '#ffffff', path: '#c8a46e' } },
  sunset: { label: 'Sunset (plum and peach)', opacity: .25, colors: { page: '#2b1830', title: '#ffb86b', frame: '#ff7a59', numberBox: '#3a2140', number: '#ffb86b', bandText: '#2b1830', notesBox: '#3a2140', notesText: '#fbe8dc', map: '#4a2a4f', tree: '#341c39', fairway: '#ffb86b', flight: '#ffd166', ob: '#ff7a59', tee: '#ffd166', ring: '#ffd6b8', path: '#7a5a7f' } },
  ink: { label: 'Black and white (cheap to print)', opacity: 1, opts: { flightDash: false, showArrow: true }, colors: { page: '#ffffff', title: '#111111', frame: '#111111', numberBox: '#ffffff', number: '#111111', bandText: '#ffffff', notesBox: '#ffffff', notesText: '#111111', map: '#ececec', tree: '#bdbdbd', fairway: '#ffffff', flight: '#111111', ob: '#111111', tee: '#111111', ring: '#111111', path: '#d4d4d4' } },
  pirate: { label: 'Pirate treasure map', opacity: .4, opts: { flightDash: true, showArrow: true, effect: 'treasure', showCompass: true }, layout: { font: 'oldmap', radius: 6, frameW: 6 }, colors: { page: '#e9d3a1', title: '#4a2c12', frame: '#5b3a1a', numberBox: '#f3e2b8', number: '#7a1f12', bandText: '#f3e2b8', notesBox: '#f3e2b8', notesText: '#3d2410', map: '#dcbf86', tree: '#6b7a3a', fairway: '#fff4d6', flight: '#a3241a', ob: '#4a2c12', tee: '#7a1f12', ring: '#4a2c12', path: '#a8824a', mando: '#a3241a' } },
};
/* Mando colour per style (red unless the style needs something else). */
for (const [key, p] of Object.entries(PRESETS)) if (!p.colors.mando) p.colors.mando = { ink: '#111111', night: '#ff4d4d', sunset: '#ff5a4a' }[key] || '#d62828';
const COLOR_FIELDS = [['mando', 'Mandos'], ['page', 'Page'], ['title', 'Title'], ['frame', 'Frame and par band'], ['numberBox', 'Number box'], ['number', 'Hole number'], ['bandText', 'Par text'], ['notesBox', 'Notes box'], ['notesText', 'Notes text'], ['map', 'Map ground'], ['tree', 'Trees'], ['fairway', 'Fairway'], ['flight', 'Flight line'], ['ob', 'OB lines'], ['tee', 'Tee pad'], ['ring', 'Circle'], ['path', 'Paths']];
const FONTS = {
  arial: ['Arial', 'Arial, Helvetica, sans-serif'],
  verdana: ['Verdana (wide)', 'Verdana, Geneva, sans-serif'],
  trebuchet: ['Trebuchet (soft)', '"Trebuchet MS", Tahoma, sans-serif'],
  georgia: ['Georgia (serif)', 'Georgia, "Times New Roman", serif'],
  impact: ['Impact (heavy)', 'Impact, "Arial Black", sans-serif'],
  oldmap: ['Old map (serif italic)', 'Georgia, "Times New Roman", serif', 'italic'],
};

const SignDesign = (() => {
  const W = 924, H = 1307;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const num = (v, d) => { v = parseFloat(v); return isFinite(v) ? v : d; };
  const f3 = v => Math.round(v * 1000) / 1000;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TYPES = ['text', 'rect', 'ellipse', 'line', 'image', 'map', 'logo', 'sponsor'];
  const TOKENS = COLOR_FIELDS.map(c => c[0]);
  /* The variables a text can use, with what the designer shows as sample data. */
  const VARS = [
    ['number', 'Hole number', '7'], ['par', 'Par', '4'], ['distance', 'Distance with unit', '112 m'], ['distanceNum', 'Distance, number only', '112'], ['unit', 'Unit', 'm'],
    ['name', 'Hole name', 'The Long One'], ['notes', 'Notes', 'Slight dogleg right. Stay left of the trees; OB along the creek on the right.'],
    ['title', 'Sign title', 'Downlake Disc Golf'], ['course', 'Course name', 'Downlake Disc Golf'], ['footer', 'Footer text', 'downlake.example'],
    ['parLabel', 'Par label', 'Par'], ['distLabel', 'Length label', 'Length'],
  ];
  const HIDE_IF = [['', 'Always show'], ['number', 'Only if there is a hole number'], ['name', 'Only if the hole has a name'], ['notes', 'Only if the hole has notes'], ['distance', 'Only if there is a distance'], ['footer', 'Only if there is footer text'], ['logo', 'Only if a logo is set'], ['sponsor', 'Only if a sponsor logo is shown']];
  let seq = 0; const newId = () => 'e' + Date.now().toString(36).slice(-4) + (seq++).toString(36) + Math.random().toString(36).slice(2, 5);

  function color(c, d, nullable) {
    if (c === null && nullable) return null;
    if (typeof c === 'string') {
      if (/^#[0-9a-f]{3,8}$/i.test(c)) return c;
      if (c[0] === '$' && TOKENS.includes(c.slice(1))) return c;
    }
    return d;
  }
  const resolve = (c, colors, d) => { if (c == null) return d || 'none'; if (c[0] === '$') return (colors && colors[c.slice(1)]) || d || '#888888'; return c; };

  function sanitizeEl(x) {
    if (!x || typeof x !== 'object' || !TYPES.includes(x.type)) return null;
    const e = {
      id: String(x.id || '').replace(/[^\w-]/g, '').slice(0, 24) || newId(), type: x.type, name: String(x.name || '').slice(0, 40),
      x: clamp(num(x.x, 0), -2000, 4000), y: clamp(num(x.y, 0), -2000, 4000), w: clamp(num(x.w, 100), 1, 4000), h: clamp(num(x.h, 100), 1, 4000),
      rot: ((num(x.rot, 0) % 360) + 360) % 360, opacity: clamp(num(x.opacity, 1), 0, 1), hideIfEmpty: HIDE_IF.some(h => h[0] === x.hideIfEmpty) ? x.hideIfEmpty || '' : '',
    };
    if (x.type === 'text') Object.assign(e, {
      text: String(x.text ?? '').slice(0, 2000), font: x.font && FONTS[x.font] ? x.font : '', size: clamp(num(x.size, 40), 6, 400), weight: x.weight === 400 ? 400 : 700, italic: !!x.italic,
      align: ['left', 'center', 'right'].includes(x.align) ? x.align : 'left', valign: ['top', 'middle', 'bottom'].includes(x.valign) ? x.valign : 'middle',
      color: color(x.color, '$title'), lineH: clamp(num(x.lineH, 1.15), .8, 2.2), fit: x.fit === 'shrink' ? 'shrink' : 'none', wrap: x.wrap !== false, pad: clamp(num(x.pad, 0), 0, 200),
    });
    if (x.type === 'rect' || x.type === 'ellipse') Object.assign(e, { fill: color(x.fill, '$frame', true), stroke: color(x.stroke, null, true), strokeW: clamp(num(x.strokeW, 0), 0, 80), radius: clamp(num(x.radius, 0), 0, 1000) });
    if (x.type === 'line') Object.assign(e, { stroke: color(x.stroke, '$frame'), strokeW: clamp(num(x.strokeW, 4), .5, 80), dash: !!x.dash });
    if (x.type === 'image') Object.assign(e, { src: /^data:image\/(png|jpeg|gif|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(x.src || '') && x.src.length < 700000 ? x.src : '', fitMode: x.fitMode === 'cover' ? 'cover' : 'contain', radius: clamp(num(x.radius, 0), 0, 1000) });
    if (x.type === 'map') Object.assign(e, { radius: clamp(num(x.radius, 16), 0, 500), rot: 0 });
    if (x.type === 'logo' || x.type === 'sponsor') Object.assign(e, { fitMode: 'contain', card: x.type === 'sponsor' ? x.card !== false : false });
    return e;
  }
  /* A design is { w, h, elements } or null when it has nothing usable. Only one map element is kept. */
  function sanitizeDesign(d) {
    if (!d || typeof d !== 'object' || !Array.isArray(d.elements)) return null;
    const out = []; let img = 0, haveMap = false, haveLogo = false, haveSponsor = false;
    for (const x of d.elements.slice(0, 120)) {
      const e = sanitizeEl(x); if (!e) continue;
      if (e.type === 'map') { if (haveMap) continue; haveMap = true; }
      if (e.type === 'logo') { if (haveLogo) continue; haveLogo = true; }
      if (e.type === 'sponsor') { if (haveSponsor) continue; haveSponsor = true; }
      if (e.type === 'image') { img += e.src.length; if (img > 1500000) e.src = ''; }
      out.push(e);
    }
    return out.length ? { w: W, h: H, elements: out } : null;
  }

  const substitute = (text, vars) => String(text).replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (k in vars ? String(vars[k] ?? '') : ''));
  const mctx = document.createElement('canvas').getContext('2d');
  function wrapLines(text, font, maxW, wrap) {
    mctx.font = font; const out = [];
    for (const para of String(text).split('\n')) {
      if (!wrap) { out.push(para); continue; }
      if (!para.trim()) { out.push(''); continue; }
      let line = '';
      for (const w of para.trim().split(/\s+/)) { const t = line ? line + ' ' + w : w; if (mctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
      out.push(line);
    }
    return out;
  }
  function layoutText(el, text, stack) {
    const maxW = Math.max(4, el.w - 2 * el.pad), maxH = Math.max(4, el.h - 2 * el.pad);
    let size = el.size, lines;
    for (let i = 0; i < 40; i++) {
      const font = (el.italic ? 'italic ' : '') + el.weight + ' ' + size + 'px ' + stack;
      lines = wrapLines(text, font, maxW, el.wrap);
      if (el.fit !== 'shrink') break;
      const widest = Math.max(0, ...lines.map(l => mctx.measureText(l).width));
      if ((lines.length * size * el.lineH <= maxH + .5 && widest <= maxW + .5) || size <= 8) break;
      size = Math.max(8, size * .94);
    }
    return { lines, size };
  }

  /* Draws the design. o: { vars, colors, fontStack(key), logo, has: { logo, sponsor }, map(el), skipSponsor, placeholders, base (default font key) }. */
  function render(design, o) {
    const vars = o.vars || {}, colors = o.colors || {}, stack = key => (o.fontStack ? o.fontStack(key || o.base) : 'Arial, sans-serif');
    let s = '';
    for (const el of design.elements) {
      if (el.hideIfEmpty) {
        const v = el.hideIfEmpty === 'logo' ? (o.has && o.has.logo) : el.hideIfEmpty === 'sponsor' ? (o.has && o.has.sponsor) : String(vars[el.hideIfEmpty] ?? '').trim();
        if (!v && !o.placeholders) continue;
        if (!v && o.placeholders) { /* shown in the designer, with a note */ }
      }
      const cx = el.x + el.w / 2, cy = el.y + el.h / 2;
      const col = c => resolve(c, colors);
      let g = '';
      if (el.type === 'text') {
        const raw = o.showVars ? el.text : substitute(el.text, vars), st = stack(el.font), italic = (FONTS[el.font || o.base] || [])[2] === 'italic' || el.italic;
        if (String(raw).trim() === '' && !o.placeholders) continue;
        const L = layoutText({ ...el, italic }, raw, st), lh = L.size * el.lineH, total = L.lines.length * lh;
        const top = el.valign === 'top' ? el.y + el.pad : el.valign === 'bottom' ? el.y + el.h - el.pad - total : el.y + (el.h - total) / 2;
        const ax = el.align === 'left' ? el.x + el.pad : el.align === 'right' ? el.x + el.w - el.pad : cx, anchor = el.align === 'left' ? 'start' : el.align === 'right' ? 'end' : 'middle';
        L.lines.forEach((ln, i) => { if (ln !== '') g += '<text x="' + f3(ax) + '" y="' + f3(top + (i + .5) * lh) + '" font-size="' + f3(L.size) + '" font-weight="' + el.weight + '" font-style="' + (italic ? 'italic' : 'normal') + '" font-family="' + esc(st) + '" fill="' + col(el.color) + '" text-anchor="' + anchor + '" dominant-baseline="central">' + esc(ln) + '</text>'; });
      } else if (el.type === 'rect') {
        g = '<rect x="' + f3(el.x) + '" y="' + f3(el.y) + '" width="' + f3(el.w) + '" height="' + f3(el.h) + '" rx="' + f3(Math.min(el.radius, el.w / 2, el.h / 2)) + '" fill="' + col(el.fill) + '"' + (el.stroke && el.strokeW ? ' stroke="' + col(el.stroke) + '" stroke-width="' + el.strokeW + '"' : '') + '/>';
      } else if (el.type === 'ellipse') {
        g = '<ellipse cx="' + f3(cx) + '" cy="' + f3(cy) + '" rx="' + f3(el.w / 2) + '" ry="' + f3(el.h / 2) + '" fill="' + col(el.fill) + '"' + (el.stroke && el.strokeW ? ' stroke="' + col(el.stroke) + '" stroke-width="' + el.strokeW + '"' : '') + '/>';
      } else if (el.type === 'line') {
        g = '<line x1="' + f3(el.x) + '" y1="' + f3(cy) + '" x2="' + f3(el.x + el.w) + '" y2="' + f3(cy) + '" stroke="' + col(el.stroke) + '" stroke-width="' + el.strokeW + '" stroke-linecap="round"' + (el.dash ? ' stroke-dasharray="' + f3(el.strokeW * 2.2) + ' ' + f3(el.strokeW * 2) + '"' : '') + '/>';
      } else if (el.type === 'image') {
        if (!el.src) { if (o.placeholders) g = placeholder(el, 'Image'); }
        else g = '<image href="' + esc(el.src) + '" x="' + f3(el.x) + '" y="' + f3(el.y) + '" width="' + f3(el.w) + '" height="' + f3(el.h) + '" preserveAspectRatio="xMidYMid ' + (el.fitMode === 'cover' ? 'slice' : 'meet') + '"/>';
      } else if (el.type === 'logo') {
        if (o.logo) g = '<image href="' + esc(o.logo) + '" x="' + f3(el.x) + '" y="' + f3(el.y) + '" width="' + f3(el.w) + '" height="' + f3(el.h) + '" preserveAspectRatio="xMidYMid meet"/>';
        else if (o.placeholders) g = placeholder(el, 'Logo');
      } else if (el.type === 'sponsor') {
        if (o.placeholders && !o.skipSponsor) g = placeholder(el, 'Sponsor logo');
      } else if (el.type === 'map') {
        g = o.map ? o.map(el) : '';
        if (o.map) { s += g; continue; } // the map block is positioned by the host and is never rotated or faded
      }
      if (!g) continue;
      const tf = el.rot ? ' transform="rotate(' + f3(el.rot) + ' ' + f3(cx) + ' ' + f3(cy) + ')"' : '';
      s += (tf || el.opacity < 1) ? '<g' + tf + (el.opacity < 1 ? ' opacity="' + el.opacity + '"' : '') + '>' + g + '</g>' : g;
    }
    return s;
  }
  function placeholder(el, label) {
    return '<rect x="' + f3(el.x) + '" y="' + f3(el.y) + '" width="' + f3(el.w) + '" height="' + f3(el.h) + '" fill="rgba(120,120,120,.12)" stroke="#8a8a8a" stroke-width="2" stroke-dasharray="10 7"/>'
      + '<text x="' + f3(el.x + el.w / 2) + '" y="' + f3(el.y + el.h / 2) + '" font-size="' + f3(clamp(Math.min(el.w, el.h) * .22, 14, 34)) + '" font-family="Arial, sans-serif" fill="#6a6a6a" text-anchor="middle" dominant-baseline="central">' + esc(label) + '</text>';
  }
  return { W, H, TYPES, TOKENS, VARS, HIDE_IF, newId, color, resolve, sanitizeEl, sanitizeDesign, substitute, render };
})();
