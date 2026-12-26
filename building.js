// The house in the build sequence. Each part: [effect, start, end, svg]; progress runs 0 to 4, one unit per step.
const Building = {
  parts() {
    const P = [], add = (fx, a, b, s) => P.push([fx, a, b, s]);
    const G = 480, F = [G, 366, 256, 158], cols = [150, 262, 392, 504];
    // ground
    add('o', -1, -.5, `<rect x="-3000" y="${G}" width="6680" height="400" fill="#c9d8f0"/><path d="M-3000 ${G}H3680" stroke="#8ea6d0" stroke-width="2"/>`);
    // drawings
    const ln = (d, a) => add('d', a, a + .5, `<path d="${d}" pathLength="1" fill="none" stroke="var(--accent)" stroke-width="2"/>`);
    ln(`M140 ${G}V158H520V${G}`, .0); ln(`M110 366H570M140 256H520M120 158H560`, .15); ln(`M262 ${G}V158M392 ${G}V158`, .25);
    ln('M160 280h84v66h-84zM282 180h92v56h-92zM412 390h84v90h-84z', .35); ln(`M140 510H520M140 502v16M520 502v16M600 158V480M592 158h16M592 480h16`, .4);
    // crane
    add('o', .85, 1.05, `<g data-out="2.7"><path d="M66 ${G}V60M86 ${G}V60M66 60h20M40 60H470M66 60L76 24L86 60M76 24L440 60M76 24L44 60" stroke="var(--accent)" stroke-width="4" fill="none"/><path d="${Array.from({ length: 14 }, (_, i) => `M66 ${G - i * 30}L86 ${G - 30 - i * 30}`).join('')}" stroke="var(--accent)" stroke-width="2"/><rect x="34" y="56" width="26" height="24" fill="var(--accent)"/><g id="hook"><path d="M0 60V108" stroke="#a9bfe4" stroke-width="2"/><rect x="-26" y="108" width="52" height="9" fill="#7f8fad"/></g></g>`);
    // structure, floor by floor
    for (let f = 0; f < 3; f++) {
      const a = 1 + f * .3, top = F[f + 1], bot = F[f];
      cols.forEach((x, i) => add('y', a + i * .03, a + .16 + i * .03, `<g style="transform-origin:0 ${bot}px"><rect x="${x - 9}" y="${top}" width="18" height="${bot - top}" fill="#aeb9cc"/><rect x="${x + 3}" y="${top}" width="6" height="${bot - top}" fill="#8694ad"/></g>`));
      const L = f == 0 ? 110 : f == 1 ? 140 : 120, R = f == 0 ? 570 : f == 1 ? 520 : 560;
      add('x', a + .16, a + .3, `<g style="transform-origin:${L}px 0"><rect x="${L}" y="${top - 6}" width="${R - L}" height="16" fill="#c3cddd"/><rect x="${L}" y="${top + 5}" width="${R - L}" height="5" fill="#8f9cb4"/></g>`);
    }
    add('o', 1.82, 1.95, `<g data-out="2.3"><path d="${cols.map(x => `M${x - 6} 152v-34M${x} 152v-42M${x + 6} 152v-34`).join('')}" stroke="#7787a3" stroke-width="2.5"/></g>`);
    // finishing: walls, glass, louvres, door
    const wall = (x, y, w, h, c, a) => add('y', a, a + .22, `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" style="transform-origin:0 ${y + h}px"/>`);
    const win = (x, y, w, h, a) => add('o', a, a + .15, `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#35508c"/><path d="M${x} ${y + h}L${x + w * .5} ${y}H${x + w * .8}L${x + w * .3} ${y + h}z" fill="#5474b8"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="var(--brand)" stroke-width="3"/>`);
    wall(141, 376, 121, 104, '#ffffff', 2); wall(262, 376, 130, 104, '#dbe6f8', 2.06); wall(392, 376, 121, 104, '#ffffff', 2.12);
    wall(141, 266, 121, 94, '#dbe6f8', 2.2); wall(262, 266, 130, 94, '#ffffff', 2.26); wall(392, 266, 121, 94, 'var(--brand)', 2.32);
    wall(141, 168, 121, 82, '#ffffff', 2.4); wall(262, 168, 130, 82, 'var(--brand)', 2.46); wall(392, 168, 121, 82, '#ffffff', 2.52);
    win(160, 396, 84, 60, 2.6); win(412, 396, 84, 60, 2.64); win(160, 282, 84, 60, 2.68); win(280, 282, 94, 60, 2.72); win(160, 184, 84, 50, 2.76); win(412, 184, 84, 50, 2.8);
    add('o', 2.7, 2.85, `<rect x="300" y="392" width="54" height="88" fill="var(--brand)"/><rect x="306" y="398" width="42" height="82" fill="var(--accent)"/><circle cx="340" cy="442" r="3" fill="#ffffff"/>`);
    for (let i = 0; i < 9; i++) add('y', 2.75 + i * .02, 2.9 + i * .02, `<rect x="${404 + i * 12}" y="266" width="5" height="94" fill="#ffffff" style="transform-origin:0 360px"/>`);
    for (let i = 0; i < 9; i++) add('y', 2.78 + i * .02, 2.92 + i * .02, `<rect x="${272 + i * 13}" y="168" width="5" height="82" fill="var(--accent)" style="transform-origin:0 250px"/>`);
    // handover: lights on, planting, keys
    const lit = (x, y, w, h, a) => add('o', a, a + .12, `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" fill="#ffdf94"/><path d="M${x + w / 2} ${y}v${h}" stroke="var(--brand)" stroke-width="3"/>`);
    lit(160, 396, 84, 60, 3.05); lit(412, 396, 84, 60, 3.12); lit(280, 282, 94, 60, 3.2); lit(160, 282, 84, 60, 3.28); lit(160, 184, 84, 50, 3.36); lit(412, 184, 84, 50, 3.44);
    const tree = (x, h, a) => add('g', a, a + .3, `<g style="transform-origin:${x}px ${G}px"><rect x="${x - 3}" y="${G - h * .45}" width="6" height="${h * .45}" fill="#5b4a3a"/><ellipse cx="${x}" cy="${G - h * .7}" rx="${h * .26}" ry="${h * .38}" fill="#6f96dc"/><path d="M${x} ${G - h * 1.08}a${h * .26} ${h * .38} 0 0 1 0 ${h * .76}z" fill="#4a73c2"/></g>`);
    tree(598, 130, 3.1); tree(640, 92, 3.2); tree(58, 116, 3.25); tree(98, 74, 3.35);
    add('x', 3.3, 3.55, `<path d="M288 480h78l44 66H244z" fill="#a9bfe4" style="transform-origin:327px 0"/>`);
    return P;
  },
  html() {
    this.p = this.parts();
    return `<svg viewBox="0 0 680 560" role="img" aria-label="Drawing of a three-storey house being built, from plan to finished building">${this.p.map(x => `<g class="bp">${x[3]}</g>`).join('')}</svg>`;
  },
  draw(svg, t) {
    const c = v => v < 0 ? 0 : v > 1 ? 1 : v;
    (svg.bp ||= [...svg.querySelectorAll('.bp')]).forEach((g, i) => {
      const [fx, a, b] = this.p[i], k = c((t - a) / (b - a)), e = 1 - (1 - k) ** 3, n = g.firstElementChild;
      if (fx == 'd') { n.style.strokeDasharray = 1; n.style.strokeDashoffset = 1 - e; n.style.opacity = k ? 1 - .85 * c((t - 1.6) / .8) : 0; }
      else if (fx == 'y') n.style.transform = `scaleY(${e})`;
      else if (fx == 'x') n.style.transform = `scaleX(${e})`;
      else if (fx == 'g') n.style.transform = `scale(${e})`;
      else g.style.opacity = e * (n.dataset.out ? 1 - c((t - n.dataset.out) / .3) : 1);
    });
    const h = svg.querySelector('#hook'); if (h) h.setAttribute('transform', `translate(${150 + 260 * Math.abs(Math.sin((t - 1) * 4.2))} ${Math.min(0, 0)})`);
  }
};
