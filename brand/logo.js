/* Mochi Moon logo – original pixel art drawn in code (no image files needed to regenerate).
 * A round, soft mochi that is also the moon: sleepy face, blush, pale craters, two little stars.
 * 32x32 pixel grid with an automatic dark outline (same look as the Flick Gate animals). */
(function () {
  'use strict';
  const N = 32, INK = '#1A1428';
  const C = {
    b: '#FFF1E8', // mochi cream
    s: '#F3CFD8', // soft pink shade
    d: '#E2A9C0', // deep shade (rim)
    h: '#FFFFFF', // highlight
    c: '#EDC3CF', // crater
    k: INK,       // face
    r: '#FF8FB1', // blush
    y: '#FFD27A', // star
    w: '#FFF6D8', // star glint
  };

  function grid() {
    const g = new Array(N * N).fill(null);
    const set = (x, y, v) => { if (x >= 0 && y >= 0 && x < N && y < N) g[y * N + x] = v; };
    const get = (x, y) => (x >= 0 && y >= 0 && x < N && y < N ? g[y * N + x] : null);
    // body: a squishy round mochi (slightly wider than tall, flat-ish bottom)
    const cx = 15.5, cy = 16.8, rx = 11.6, ry = 10.6;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry;
      const sq = y + 0.5 > cy ? Math.pow(Math.abs(v), 2.6) : v * v; // flatter bottom = sits like a mochi
      if (u * u + sq > 1) continue;
      const nx = u, ny = v, light = -nx * 0.55 - ny * 0.8;
      set(x, y, light < -0.62 ? 'd' : light < -0.25 ? 's' : light > 0.72 ? 'h' : 'b');
    }
    // craters (moon), kept away from the face
    [[8, 11], [9, 11], [8, 12], [9, 12], [21, 9], [22, 9], [21, 10], [13, 8], [23, 22], [24, 22], [24, 21]].forEach(([x, y]) => { if (get(x, y) && get(x, y) !== 'h') set(x, y, 'c'); });
    // happy closed eyes (^ ^)
    [[10, 17], [11, 16], [12, 16], [13, 17], [18, 17], [19, 16], [20, 16], [21, 17]].forEach(([x, y]) => set(x, y, 'k'));
    // tiny smile
    [[15, 20], [16, 20], [14, 19], [17, 19]].forEach(([x, y]) => set(x, y, 'k'));
    // blush
    [[8, 19], [9, 19], [22, 19], [23, 19]].forEach(([x, y]) => set(x, y, 'r'));
    // stars (four-point), outside the body
    const star = (x, y, big) => {
      set(x, y, 'w'); set(x - 1, y, 'y'); set(x + 1, y, 'y'); set(x, y - 1, 'y'); set(x, y + 1, 'y');
      if (big) { set(x - 2, y, 'y'); set(x + 2, y, 'y'); set(x, y - 2, 'y'); set(x, y + 2, 'y'); }
    };
    star(26, 4, true); star(4, 26, false); star(29, 13, false);
    // outline: 4-neighbour ring around body and stars
    const out = g.slice();
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (g[y * N + x]) continue;
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const v = get(x + dx, y + dy); return v && v !== 'k'; })) out[y * N + x] = 'o';
    }
    return out;
  }

  /** Draw the 32x32 logo at (x, y) with k screen px per logo pixel. */
  function draw(ctx, x, y, k) {
    const g = grid();
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const v = g[j * N + i]; if (!v) continue;
      ctx.fillStyle = v === 'o' ? INK : C[v]; ctx.fillRect(x + i * k, y + j * k, k, k);
    }
  }

  /** Night background (rounded square for icons), plum gradient like the Flick Gate sunset sky. */
  function background(ctx, S, round) {
    const g = ctx.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, '#2B1B4F'); g.addColorStop(0.6, '#5E2560'); g.addColorStop(1, '#C2486E');
    ctx.fillStyle = g;
    if (round) { ctx.beginPath(); ctx.roundRect(0, 0, S, S, S * 0.22); ctx.fill(); } else ctx.fillRect(0, 0, S, S);
    const px = Math.max(1, Math.round(S / 64));
    ctx.fillStyle = '#FFF6D8';
    [[0.12, 0.18], [0.82, 0.1], [0.2, 0.75], [0.9, 0.62], [0.55, 0.06], [0.07, 0.48]].forEach(([a, b]) => ctx.fillRect(Math.round(a * S), Math.round(b * S), px, px));
  }

  window.MochiMoon = { draw, background, N, COLORS: C, INK };
})();
