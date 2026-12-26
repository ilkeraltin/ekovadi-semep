/* Local, dependency-free walking routes. Points use world coordinates { x, z }. */
(function (root) {
  'use strict';

  function create(options) {
    const radius = options.radius;
    const cell = 0.6;
    const width = Math.ceil(radius * 2 / cell) + 1;
    const count = width * width;
    const colliders = options.colliders;
    const bridges = options.bridgeZs.slice();
    const point = id => ({ x: (id % width) * cell - radius, z: Math.floor(id / width) * cell - radius });
    const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

    function isWalkable(x, z) {
      if (!Number.isFinite(x) || !Number.isFinite(z) || Math.hypot(x, z) > radius - 0.08) return false;
      // Bridge rails remain solid where a curved bank recedes from the deck.
      if (bridges.some(bz => Math.abs(z - bz) >= 0.75 && Math.abs(z - bz) < 1.4 &&
          Math.abs(x - options.riverCenterX(bz)) < options.riverHalfWidth(bz) + 0.5)) return false;
      const inWater = Math.abs(x - options.riverCenterX(z)) < options.riverHalfWidth(z) + 0.48;
      if (inWater && !bridges.some(bz => Math.abs(z - bz) < 0.75 &&
          Math.abs(x - options.riverCenterX(bz)) < options.riverHalfWidth(bz) + 1.5)) return false;
      return !colliders.some(c => Math.hypot(x - c.x, z - c.z) < c.r + 0.58);
    }

    function segmentClear(a, b) {
      const steps = Math.max(1, Math.ceil(distance(a, b) / 0.12));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        if (!isWalkable(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t)) return false;
      }
      return true;
    }

    // Manual steering can stop inside our extra routing clearance. Permit a
    // short exit from that margin using the game's physical collision bounds.
    function escapeClear(a, b) {
      const steps = Math.max(1, Math.ceil(distance(a, b) / 0.06));
      let prev = a;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const p = { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t };
        if (Math.hypot(p.x, p.z) > radius + 1e-6 ||
            colliders.some(c => Math.hypot(p.x - c.x, p.z - c.z) < c.r + 0.45 - 1e-6)) return false;
        let deck = false;
        for (const bz of bridges) {
          const cx = options.riverCenterX(bz), hw = options.riverHalfWidth(bz);
          if (Math.abs(prev.z - bz) < 1.28 && Math.abs(prev.x - cx) < hw + 1.55) {
            if (Math.abs(p.x - cx) < hw + 0.36 && Math.abs(p.z - bz) > 0.88) return false;
            if (Math.abs(p.z - bz) < 1.24 && Math.abs(p.x - cx) < hw + 1.95) deck = true;
          }
          if (Math.abs(p.z - bz) < 1.24 && Math.abs(p.x - cx) < hw + 1.55) deck = true;
        }
        if (!deck && Math.abs(p.x - options.riverCenterX(p.z)) < options.riverHalfWidth(p.z) + 0.38 - 1e-6) return false;
        prev = p;
      }
      return true;
    }

    const walkable = new Uint8Array(count);
    for (let id = 0; id < count; id++) {
      const p = point(id);
      walkable[id] = isWalkable(p.x, p.z) ? 1 : 0;
    }

    function nearby(p, maxDistance) {
      const result = [];
      const gx = Math.round((p.x + radius) / cell), gz = Math.round((p.z + radius) / cell);
      const cells = Math.ceil(maxDistance / cell);
      for (let z = Math.max(0, gz - cells); z <= Math.min(width - 1, gz + cells); z++) {
        for (let x = Math.max(0, gx - cells); x <= Math.min(width - 1, gx + cells); x++) {
          const id = z * width + x;
          if (walkable[id]) {
            const d = distance(p, point(id));
            if (d <= maxDistance) result.push({ id, d });
          }
        }
      }
      return result.sort((a, b) => a.d - b.d || a.id - b.id);
    }

    // Binary heap keeps routing responsive even when opposite banks are tapped.
    function findPath(start, target) {
      if (![start.x, start.z, target.x, target.z].every(Number.isFinite)) return [];
      if (segmentClear(start, target)) return [{ x: target.x, z: target.z }];
      const safeStart = isWalkable(start.x, start.z);
      const startClear = safeStart ? segmentClear : escapeClear;
      const starts = nearby(start, 1.5).filter(n => startClear(start, point(n.id)));
      if (!starts.length) return [];
      const goals = nearby(target, 2.4);
      if (!goals.length) return [];
      const end = goals[0].id;
      const goal = point(end);
      const cost = new Float64Array(count).fill(Infinity);
      const previous = new Int32Array(count).fill(-1);
      const closed = new Uint8Array(count);
      const heap = [];
      function push(id, score) {
        const item = { id, score };
        let i = heap.length;
        heap.push(item);
        while (i > 0) {
          const parent = (i - 1) >> 1;
          if (heap[parent].score <= score) break;
          heap[i] = heap[parent]; i = parent;
        }
        heap[i] = item;
      }
      function pop() {
        const first = heap[0], last = heap.pop();
        if (heap.length) {
          let i = 0;
          while (i * 2 + 1 < heap.length) {
            let child = i * 2 + 1;
            if (child + 1 < heap.length && heap[child + 1].score < heap[child].score) child++;
            if (last.score <= heap[child].score) break;
            heap[i] = heap[child]; i = child;
          }
          heap[i] = last;
        }
        return first.id;
      }
      starts.forEach(n => { cost[n.id] = n.d; push(n.id, n.d + distance(point(n.id), goal)); });
      while (heap.length) {
        const id = pop();
        if (closed[id]) continue;
        if (id === end) {
          const raw = [];
          for (let at = id; at !== -1; at = previous[at]) raw.push(point(at));
          raw.reverse();
          if (segmentClear(raw[raw.length - 1], target)) raw.push({ x: target.x, z: target.z });
          const route = [];
          let anchor = start, next = 0;
          while (next < raw.length) {
            let furthest = raw.length - 1;
            while (furthest > next && !(route.length === 0 && !safeStart
                ? distance(anchor, raw[furthest]) <= 1.5 && escapeClear(anchor, raw[furthest])
                : segmentClear(anchor, raw[furthest]))) furthest--;
            route.push(raw[furthest]); anchor = raw[furthest]; next = furthest + 1;
          }
          return route;
        }
        closed[id] = 1;
        const x = id % width, z = Math.floor(id / width), p = point(id);
        for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
          if ((!dx && !dz) || x + dx < 0 || x + dx >= width || z + dz < 0 || z + dz >= width) continue;
          const next = id + dz * width + dx;
          if (!walkable[next] || closed[next]) continue;
          const q = point(next), value = cost[id] + distance(p, q);
          if (value >= cost[next] || !segmentClear(p, q)) continue;
          cost[next] = value; previous[next] = id;
          push(next, value + distance(q, goal));
        }
      }
      return [];
    }
    return { findPath, isWalkable, segmentClear };
  }
  root.EkoNavigation = { create };
})(globalThis);
