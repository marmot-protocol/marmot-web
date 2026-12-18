import { connectionDistances } from './catalog-map-data.mjs'

// Keep supported links in angular order so the arcs can fan out cleanly.
const slots = {
  'Apps': {
    0:'Giza', 10:'MDK CLI and TUI', 13:'Haven', 16:'peoples.chat', 19:'White Noise for Android',
    22:'White Noise for iOS', 25:'Wizard Messenger', 28:'Nostrautica', 31:'NCC Browser',
    36:'SliceWyse', 39:'marmots-web-chat', 42:'Shroud', 45:'Stufftr', 50:'Amethyst',
  },
  'SDKs and libraries': {
    2:'marmot-kmp', 7:'marmot-ts', 14:'MDK', 18:'marmot_flutter', 21:'qntx/marmot'
  },
  'Agents and automation': { 3:'Marmot Agents', 7:'Watchdog by NostrMash' },
  'Tools and services': { 11:'Marmot specification', 13:'mls-kmp' },
  'Other projects': { 4:'Bennu' },
};

export function createCatalogDrawing(canvas, mascot, { projects, edges, byId, categories }) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  const groups = Object.fromEntries(categories.map(group => [group.category, { ...group }]))
  const populatedGroups = Object.values(groups).filter(group => group.projects.length)
  const linked = new Set(edges.flatMap(edge => [edge.from, edge.to]))
  const positions = new Map()
  const routes = new Map()
  const mobile = window.matchMedia('(max-width: 599px)')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const turn = Math.PI * 2
  const paper = '#000000'
  const ink = '#f5ebdb'
  let anchors = []
  let active = ''
  let hovered = ''
  let categoryHover = ''
  let layout
  let view
  let focusView = { id: '', distances: new Map(), started: 0 }
  let animationFrame = 0

  function arrange(screen) {
    const small = screen === 'm';
    const width = small ? 400 : 980;
    const height = small ? 436 : 800;
    const root = { x: width / 2, y: height / 2, r: small ? 49 : 79 };
    const rx = small ? 184 : 310;
    const ry = small ? 193 : 292;
    const gap = .059;
    const step = (turn - gap * populatedGroups.length) / Math.max(1, projects.length);
    let angle = -Math.PI / 2 + gap * .5 + .16;
    positions.clear();
    ctx.font = '500 14px "Zilla Slab", Georgia, serif';
    for (const group of populatedGroups) {
      const category = group.category;
      const entries = group.projects;
      const assigned = new Map(Object.entries(slots[category] || {}).flatMap(([index, name]) => {
        const project = entries.find(entry => entry.name === name);
        return project ? [[Number(index), project]] : [];
      }));
      const free = [];
      group.start = angle;
      for (let index = 0; index < entries.length; index++) {
        const a = angle + (index + .5) * step;
        const c = Math.cos(a), s = Math.sin(a);
        const x = root.x + rx * c;
        const y = root.y + ry * s;
        const rotation = c < 0 ? a - Math.PI : a;
        const room = Math.max(1, Math.min((root.x - 12) / Math.abs(c) - rx, (root.y - 16) / Math.abs(s) - ry) - 12);
        const point = { x, y, angle: a, rotation, align:c < 0 ? 'right' : 'left', room };
        const project = assigned.get(index);
        if (project) {
          positions.set(project.id, point);
        } else free.push(point);
      }
      // Keep the longest titles at wider points of the perimeter.
      const pool = entries.filter(entry => !positions.has(entry.id))
        .map(entry => ({ entry, width: ctx.measureText(entry.name).width }))
        .sort((a,b) => b.width - a.width);
      free.sort((a,b) => a.room - b.room);
      for (const {entry, width} of pool) {
        const index = free.findIndex(point => point.room > width + 5);
        const point = free.splice(index < 0 ? -1 : index, 1)[0];
        positions.set(entry.id, point);
      }
      group.end = angle + entries.length * step;
      angle = group.end + gap;
    }
    layout = { screen, width, height, root, rx, ry };
    for (const edge of edges) route(edge);
  }

  function dot(x, y, radius, fill, outline = null, weight = 1) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, turn);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = weight; ctx.stroke(); }
  }

  function route(edge) {
    const { root, rx, ry } = layout;
    const from = positions.get(edge.from);
    const to = positions.get(edge.to);
    const span = Math.hypot(from.x - to.x, from.y - to.y);
    const source = byId.get(edge.from);
    const target = byId.get(edge.to);
    let first;
    let second;
    if (source.category === 'Apps' && target.name !== 'Bennu') {
      const top = target.name === 'MDK';
      const kmp = target.name === 'marmot-kmp';
      const spread = top ? (from.angle + .91) / .99 : (from.angle - .07) / .66;
      const mid = root.y + ry * (top ? -.6 - (1 - spread) * .1 : kmp ? .77 : .45 + .22 * spread);
      const outer = root.y + ry * (top ? -.39 - .64 * (1 - spread) : kmp ? .77 : .3 + .58 * spread);
      first = { x: root.x + rx * .42, y: mid };
      second = { x: root.x - rx * .40, y: outer };
    } else if (target.name === 'MDK') {
      const size = span / ry;
      first = { x: from.x + rx * .09, y: from.y + span * .22 };
      second = { x: to.x + rx * (.024 + size * .102), y: to.y - span * .5 };
    } else {
      const k = 1 - Math.min(.49, .128 + span / rx * .125);
      const pull = point => ({ x: root.x + (point.x - root.x) * k, y: root.y + (point.y - root.y) * k });
      first = pull(from);
      second = pull(to);
    }
    const path = new Path2D();
    path.moveTo(from.x, from.y);
    path.bezierCurveTo(first.x, first.y, second.x, second.y, to.x, to.y);
    const at = t => {
      const b = 1 - t;
      return {
        x: b ** 3 * from.x + 3 * b * b * t * first.x + 3 * b * t * t * second.x + t ** 3 * to.x,
        y: b ** 3 * from.y + 3 * b * b * t * first.y + 3 * b * t * t * second.y + t ** 3 * to.y,
      };
    };
    routes.set(edge, { path, at });
  }

  function pathBetween(edge, alpha, weight, emphasis, trace, focus) {
    const { path, at } = routes.get(edge);
    const from = positions.get(edge.from);
    const to = positions.get(edge.to);
    const sourceColor = groups[byId.get(edge.from).category].color;
    const targetColor = groups[byId.get(edge.to).category].color;
    const hue = ctx.createLinearGradient(from.x, from.y, to.x, to.y);
    hue.addColorStop(0, sourceColor);
    hue.addColorStop(1, targetColor);
    ctx.strokeStyle = hue;
    if (emphasis > 0) {
      ctx.globalAlpha = emphasis * .16;
      ctx.lineWidth = weight + 4;
      ctx.stroke(path);
    }
    ctx.globalAlpha = alpha;
    ctx.lineWidth = weight;
    ctx.stroke(path);
    ctx.globalAlpha = 1;
    if (emphasis > 0 && trace > 0 && trace < 1) {
      const reverse = focus === edge.to;
      const t = reverse ? 1 - trace : trace;
      const point = at(t);
      ctx.globalAlpha = Math.sin(Math.PI * trace);
      dot(point.x, point.y, 5, (reverse ? sourceColor : targetColor) + '42');
      dot(point.x, point.y, 1.8, ink);
      ctx.globalAlpha = 1;
    }
  }

  function strength(elapsed, delay, duration) {
    const progress = Math.max(0, Math.min(1, (elapsed - delay) / duration));
    return 1 - (1 - progress) ** 3;
  }

  function draw() {
    const screen = mobile.matches ? 'm' : 'd';
    if (layout?.screen !== screen) arrange(screen);
    const { width, height, root, rx, ry } = layout;
    const small = screen === 'm';
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const scale = Math.min(box.width / width, box.height / height);
    view = { left: (box.width - width * scale) / 2, top: (box.height - height * scale) / 2, scale };
    const pixelWidth = Math.round(box.width * dpr);
    const pixelHeight = Math.round(box.height * dpr);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    ctx.resetTransform();
    ctx.clearRect(0, 0, pixelWidth, pixelHeight);
    ctx.setTransform(scale * dpr, 0, 0, scale * dpr, view.left * dpr, view.top * dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const focus = hovered || active;
    const now = performance.now();
    if (focus !== focusView.id) focusView = { id: focus, distances: connectionDistances(edges, focus), started: now };
    const distances = focusView.distances;
    const elapsed = reducedMotion.matches ? Infinity : now - focusView.started;
    const expansion = [strength(elapsed, 0, 115), strength(elapsed, 20, 140), strength(elapsed, 100, 145)];
    const trace = (elapsed - 24) / 280;
    const dim = focus ? expansion[0] * .64 : 0;
    if (focus && elapsed < 304 && !animationFrame) {
      animationFrame = requestAnimationFrame(() => { animationFrame = 0; draw(); });
    }

    ctx.lineCap = 'butt';
    for (const group of populatedGroups) {
      ctx.beginPath();
      ctx.ellipse(root.x, root.y, rx - 15, ry - 15, 0, group.start, group.end);
      ctx.strokeStyle = group.color + 'a3';
      ctx.lineWidth = small ? 1.4 : 1.8;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(root.x, root.y, rx - 22, ry - 22, 0, group.start, group.end);
      ctx.strokeStyle = group.color + '44';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.lineCap = 'round';
    const connections = edges.map(edge => {
      const from = distances.get(edge.from);
      const to = distances.get(edge.to);
      const step = from !== undefined && to !== undefined && from !== to ? Math.max(from, to) : 0;
      return { edge, step };
    });
    const paintOrder = [0, 2, 1];
    for (const { edge, step } of connections.sort((a, b) => paintOrder[a.step] - paintOrder[b.step])) {
      const base = small ? 1.05 : 1.35;
      const reveal = step ? expansion[step] : 0;
      const idleAlpha = .68 * (1 - dim);
      const alpha = idleAlpha + reveal * ((step === 1 ? 1 : .72) - idleAlpha);
      pathBetween(edge, alpha, base + reveal * (step === 1 ? 1.5 : .48), step === 1 ? reveal : 0, trace, focus);
    }

    for (const project of projects) {
      const point = positions.get(project.id);
      const step = distances.get(project.id);
      const bright = step !== undefined;
      const color = groups[project.category].color;
      const hasLink = linked.has(project.id);
      const reveal = expansion[step] || 0;
      ctx.globalAlpha = focus ? 1 - dim * .72 * (1 - reveal) : categoryHover && categoryHover !== project.category ? .52 : 1;
      const radius = small ? 2.85 : 3.9;
      const growth = step === 1 ? 1.35 : .65;
      dot(point.x, point.y, radius + (hasLink ? .72 : 0) + reveal * growth, hasLink ? paper : color, hasLink ? color : null, small ? 1.35 : 1.55);
      if (hasLink) dot(point.x, point.y, small ? .9 : 1.2, color);
      if (!small) {
        ctx.save();
        ctx.translate(point.x, point.y);
        ctx.rotate(point.rotation);
        const weight = hasLink || bright ? 700 : 500;
        ctx.font = weight + ' 14px "Zilla Slab", Georgia, serif';
        ctx.textBaseline = 'middle';
        ctx.textAlign = point.align;
        ctx.fillStyle = bright || hasLink ? color : ink;
        point.labelWidth = Math.min(point.room, ctx.measureText(project.name).width);
        ctx.fillText(project.name, point.align === 'left' ? 11 : -11, 0, point.room);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;

    if (focus) {
      const point = positions.get(focus);
      const color = groups[byId.get(focus).category].color;
      const radius = (small ? 3.6 : 4.9) + expansion[0] * (small ? 2.0 : 3.25);
      dot(point.x, point.y, radius + 2.3 + expansion[0] * 2.8, null, color + '63', 1);
      dot(point.x, point.y, radius, paper, color, 2);
      dot(point.x, point.y, radius * .44, color);
    }

    dot(root.x, root.y, root.r + 12, paper, '#483a29');
    dot(root.x, root.y, root.r - 5, null, '#30271c');
    for (const group of populatedGroups) {
      ctx.beginPath();
      ctx.arc(root.x, root.y, root.r, group.start + .48, group.end + .48);
      ctx.strokeStyle = group.color;
      ctx.lineWidth = small ? 2.5 : 3;
      ctx.stroke();
    }
    const mark = small ? 35 : 60;
    if (mascot.complete && mascot.naturalWidth) ctx.drawImage(mascot, root.x - mark / 2, root.y - .82 * root.r, mark, mark);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = ink;
    ctx.font = '500 ' + (small ? 29 : 43) + 'px "JetBrains Mono", monospace';
    ctx.fillText(projects.length, root.x, root.y + root.r * .2);
    ctx.fillStyle = '#c9ac85';
    ctx.font = '500 ' + (small ? 9 : 12) + 'px "JetBrains Mono", monospace';
    ctx.letterSpacing = small ? '1.5px' : '2.5px';
    ctx.fillText('PROJECTS', root.x, root.y + root.r * .57);
    ctx.letterSpacing = '0px';
    anchors = [];
    if (small && !active) {
      const labels = {
        'MDK': [57, 256], 'marmot-ts': [92, 286],
        'Marmot Agents': [112, 111], 'NCC Browser': [318, 226],
      };
      ctx.font = '700 14px "Zilla Slab", Georgia, serif';
      ctx.lineWidth = 4;
      ctx.strokeStyle = paper;
      ctx.fillStyle = ink;
      for (const [name, [x, y]] of Object.entries(labels)) {
        const project = projects.find(project => project.name === name);
        if (!project) continue;
        anchors.push({id: project.id, x, y, w: ctx.measureText(name).width / 2 + 3});
        ctx.strokeText(name, x, y);
        ctx.fillText(name, x, y);
      }
    }
    canvas.dataset.visibleProjects = String(positions.size);
  }

  function hit(event) {
    if (!view?.scale) return '';
    const box = canvas.getBoundingClientRect();
    const x = (event.clientX - box.left - view.left) / view.scale;
    const y = (event.clientY - box.top - view.top) / view.scale;
    let nearest = '';
    let threshold = (mobile.matches ? 14 : 12) / view.scale;
    for (const [id, point] of positions) {
      const dx = x - point.x, dy = y - point.y;
      const distance = Math.hypot(dx, dy);
      if (distance < threshold) { threshold = distance; nearest = id; }
      if (point.labelWidth) {
        const along = dx * Math.cos(point.angle) + dy * Math.sin(point.angle);
        const across = dy * Math.cos(point.angle) - dx * Math.sin(point.angle);
        if (along > 6 && along <= point.labelWidth + 12 && Math.abs(across) < 7) return id;
      }
    }
    if (nearest) return nearest;
    return anchors.find(label => Math.abs(x - label.x) <= label.w && Math.abs(y - label.y) <= 12)?.id || '';
  }


  const observer = new ResizeObserver(draw)
  observer.observe(canvas)
  mascot.addEventListener('load', draw)
  reducedMotion.addEventListener('change', draw)
  document.fonts.ready.then(() => {
    if (!canvas.isConnected) return
    layout = undefined
    draw()
  })

  return {
    hit,
    update(nextActive, nextHovered, nextCategory) {
      active = nextActive
      hovered = nextHovered
      categoryHover = nextCategory
      draw()
    },
    destroy() {
      observer.disconnect()
      mascot.removeEventListener('load', draw)
      reducedMotion.removeEventListener('change', draw)
      cancelAnimationFrame(animationFrame)
    },
  }
}
