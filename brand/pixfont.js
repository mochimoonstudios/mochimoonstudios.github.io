/* Pixel lettering (docs/IDEA_NAME_FONTS_RANK.md §2): an original 5x7 bitmap alphabet drawn in code,
 * so big text (logo, score, banners, popups) matches the pixel animals. No font file, no license, offline.
 * Small UI text stays in SF Pro Rounded (ui-rounded) for readability.
 * Glyphs get a dark 1-pixel outline (like the sprites) and are cached as canvases. */
(function () {
  'use strict';
  const G = {
    A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
    B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
    C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
    D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
    E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
    F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
    G: ['.###.', '#...#', '#....', '#.###', '#...#', '#...#', '.###.'],
    H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
    I: ['###', '.#.', '.#.', '.#.', '.#.', '.#.', '###'],
    J: ['..###', '...#.', '...#.', '...#.', '#..#.', '#..#.', '.##..'],
    K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
    L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
    M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
    N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
    O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
    P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
    Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
    R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
    S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
    T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
    U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
    V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
    W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '##.##', '#...#'],
    X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
    Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
    Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
    0: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
    1: ['.##', '###', '.##', '.##', '.##', '.##', '###'],
    2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
    3: ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
    4: ['#..#.', '#..#.', '#..#.', '#####', '...#.', '...#.', '...#.'],
    5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
    6: ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'],
    7: ['#####', '....#', '...#.', '..#..', '..#..', '..#..', '..#..'],
    8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
    9: ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
    '!': ['##', '##', '##', '##', '##', '..', '##'],
    '?': ['.###.', '#...#', '....#', '..##.', '..#..', '.....', '..#..'],
    '×': ['.....', '.....', '#...#', '.#.#.', '..#..', '.#.#.', '#...#'],
    '+': ['.....', '..#..', '..#..', '#####', '..#..', '..#..', '.....'],
    '-': ['....', '....', '....', '####', '....', '....', '....'],
    '·': ['.', '.', '.', '#', '.', '.', '.'],
    ':': ['.', '#', '#', '.', '#', '#', '.'],
    '.': ['.', '.', '.', '.', '.', '#', '#'],
    ',': ['..', '..', '..', '..', '##', '.#', '#.'],
    "'": ['#', '#', '.', '.', '.', '.', '.'],
    '#': ['.#.#.', '#####', '.#.#.', '.#.#.', '#####', '.#.#.', '.....'],
    ' ': ['...', '...', '...', '...', '...', '...', '...'],
  };
  const INK = '#1A1428', GAP = 1, H = 7;
  const glyph = (ch) => G[ch] || G[ch.toUpperCase()] || G['?'];

  /** Width in glyph pixels (no outline). */
  function cols(text) {
    let w = 0; for (const ch of String(text)) w += glyph(ch)[0].length + GAP; return Math.max(0, w - GAP);
  }

  const cache = new Map();
  /** Cached canvas of `text` at `px` screen pixels per glyph pixel, with a dark outline (1 px unit). */
  function canvas(text, px, color, outline) {
    text = String(text); px = Math.max(1, Math.round(px));
    const key = text + '|' + px + '|' + color + '|' + (outline !== false);
    let c = cache.get(key); if (c) return c;
    const o = outline === false ? 0 : 1, w = cols(text) + o * 2, h = H + o * 2;
    const grid = new Uint8Array(w * h);
    let x0 = o;
    for (const ch of text) {
      const g = glyph(ch);
      for (let y = 0; y < H; y++) for (let x = 0; x < g[y].length; x++) if (g[y][x] === '#') grid[(y + o) * w + x0 + x] = 2;
      x0 += g[0].length + GAP;
    }
    if (o) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { // 8-neighbour outline: chunky sticker look
      if (grid[y * w + x]) continue;
      for (let dy = -1; dy <= 1 && !grid[y * w + x]; dy++) for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx >= 0 && yy >= 0 && xx < w && yy < h && grid[yy * w + xx] === 2) { grid[y * w + x] = 1; break; }
      }
    }
    c = document.createElement('canvas'); c.width = w * px; c.height = h * px;
    const x = c.getContext('2d');
    for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) {
      const v = grid[y * w + xx]; if (!v) continue;
      x.fillStyle = v === 2 ? color : INK; x.fillRect(xx * px, y * px, px, px);
    }
    if (cache.size > 300) cache.clear();
    cache.set(key, c);
    return c;
  }

  /** px so that `text` fits in maxW at most maxPx (integer, >= 1). */
  function fit(text, maxW, maxPx) { return Math.max(1, Math.min(maxPx, Math.floor(maxW / (cols(text) + 2)))); }

  /** Draw centered at (x, y) (vertical middle), current transform/alpha apply. */
  function draw(ctx, text, x, y, px, color, outline) {
    const c = canvas(text, px, color, outline);
    const prev = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false;
    ctx.drawImage(c, Math.round(x - c.width / 2), Math.round(y - c.height / 2));
    ctx.imageSmoothingEnabled = prev;
  }

  window.PixFont = { draw, canvas, fit, cols, has: (ch) => !!(G[ch] || G[ch.toUpperCase()]) };
})();
