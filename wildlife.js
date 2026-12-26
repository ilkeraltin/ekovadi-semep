// Local models face +Z. One instanced mesh per species, including moving parts.
const EkoWildlife = (() => {
  'use strict';

  function swallow(face, s) {
    const back = [0,.14,.08], chest = [0,-.13,.09], neck = [s*.14,0,.15];
    const rump = [0,.01,-.34], head = [0,.055,.34];
    face(0x158bc2, back, neck, rump);
    face(0xfff2d4, chest, neck, rump);
    face(0x134068, head, neck, back);
    face(0xff9941, head, neck, chest);
    face(0xffcb44, [0,.045,.47], [s*.062,.07,.27], [0,.005,.28]);
    face(0x143456, [s*.065,.03,-.19], [0,0,-.32], [s*.19,.06,-.65]);
    const elbow = [s*.47,.095,.21], edge = [s*.48,.04,-.12];
    const tip = [s*.99,.035,-.31], root = [0,.045,.13], base = [0,.04,-.22];
    face(0x238fc5, root, elbow, base, true);
    face(0x156197, base, elbow, edge, true);
    face(0xe5fcff, elbow, [s*.66,.07,.03], edge, true);
    face(0x112e56, [s*.66,.07,.03], tip, edge, true);
    face(0x203e68, edge, [s*.77,.02,-.29], [s*.34,.035,-.11], true);
  }

  function butterfly(face, s) {
    const ink = 0x251b38, root = [0,0,.015];
    const top = [s*.22,0,.26], fore = [s*.36,0,.21], outer = [s*.36,0,.06];
    const waist = [s*.225,0,-.045], rear = [s*.25,0,-.185], scallop = [s*.12,0,-.24];
    const center = [s*.185,.012,.2], mid = [s*.294,.014,.088], low = [s*.158,.006,-.176];
    face(ink, [0,.033,.16], [s*.033,0,0], [0,.016,-.21]);
    face(ink, root, top, center, true);
    face(ink, center, top, fore, true);
    face(0xffffff, root, center, mid, true);
    face(ink, center, fore, mid, true);
    face(ink, mid, fore, outer, true);
    face(ink, mid, outer, waist, true);
    face(0xffdcc6, root, mid, waist, true);
    face(0xffb795, root, waist, low, true);
    face(ink, low, waist, rear, true);
    face(ink, low, rear, scallop, true);
    face(0xffffff, low, scallop, root, true);
  }

  function minnow(face, s) {
    // A pale band, split tail and paired fins keep fish legible from above.
    const snout = [0,0,.455], cheek = [s*.116,.004,.35], brow = [0,.082,.367];
    const gill = [s*.163,0,.165], back = [0,.128,.16];
    const belly = [0,-.095,.1], side = [s*.115,0,-.055], fin = [0,.095,-.055];
    const tail = [0,.01,-.35,.085];
    face(0xffb134, snout, brow, cheek);
    face(0xff852d, cheek, brow, back);
    face(0xff6f22, cheek, back, gill);
    face(0xffd575, snout, belly, cheek);
    face(0xffac25, cheek, belly, gill);
    face(0xfff7d1, gill, back, fin);
    face(0xffeab9, gill, fin, side);
    face(0xff8527, fin, side, tail);
    face(0xe65b29, side, gill, belly);
    face(0xd95323, side, tail, belly);
    face(0xffbb45, side, gill, [s*.255,-.006,-.115]);
    face(0xef6227, tail, [s*.165,.02,-.61,.31], [0,.005,-.535,.235]);
    const eye = [s*.095,.046,.294];
    face(0x17243d, eye, [s*.082,.056,.341], [s*.045,.087,.301]);
    face(0x17243d, eye, [s*.045,.087,.301], [s*.075,.075,.254]);
  }

  function batch(scene, model, count, palette) {
    const vertices = [], colors = [], joints = [];
    const tint = new THREE.Color();
    function face(color, a, b, c, wing = false) {
      tint.setHex(color);
      for (const [x,y,z,tail = 0] of [a,b,c]) {
        vertices.push(x,y,z);
        colors.push(tint.r,tint.g,tint.b);
        joints.push(wing ? 1 : 0, tail);
      }
    }
    model(face, -1);
    model(face, 1);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setAttribute('joint', new THREE.Float32BufferAttribute(joints, 2));
    const stroke = new THREE.InstancedBufferAttribute(new Float32Array(count * 2), 2);
    geometry.setAttribute('stroke', stroke.setUsage(THREE.DynamicDrawUsage));
    const material = new THREE.MeshBasicMaterial({
      side: THREE.DoubleSide, vertexColors: true, toneMapped: false
    });
    material.onBeforeCompile = shader => {
      shader.vertexShader = 'attribute vec2 joint, stroke;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>', `
        vec3 transformed = position;
        // Fold both wings about the spine or sweep the flexible tail sideways.
        transformed.x += position.x * (stroke.y - 1.) * joint.x + stroke.x * joint.y;
        transformed.y += abs(position.x) * stroke.x * joint.x;
      `);
    };
    const mesh = new THREE.InstancedMesh(geometry, material, count);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < count; i++) mesh.setColorAt(i, tint.setHex(palette[i % palette.length]));
    // Positions change across maps. Never cull against the first frame's bounds.
    mesh.frustumCulled = false;
    mesh.visible = false;
    scene.add(mesh);
    return mesh;
  }

  function create(scene, compact, riverCenterX, riverHalfWidth) {
    const birds = batch(scene, swallow, compact ? 8 : 12, [0xffffff, 0xc9ecff]);
    const butterflies = batch(scene, butterfly, compact ? 16 : 26, [0xffac1d, 0xff6aaf, 0x43edff, 0xffed59]);
    const fish = batch(scene, minnow, compact ? 12 : 15, [0xffffff, 0xffd8bf, 0xfff9db]);
    // The river does not write depth. Blend once after the water, retaining
    // depth testing against the banks, bridges and lilies.
    fish.material.transparent = true;
    fish.material.forceSinglePass = true;
    fish.material.opacity = .86;
    fish.renderOrder = 1;

    const pose = new THREE.Object3D();
    const patches = [];
    function setMeadow(flowers, spawn) {
      // Start with flowers near the trail, then spread out across the meadow.
      patches.length = 0;
      const remaining = flowers.map(f => f.position);
      const distance = p => (p.x - spawn[0]) ** 2 + (p.z - spawn[1] + 2) ** 2;
      remaining.sort((a,b) => distance(a) - distance(b));
      while (remaining.length && patches.length < butterflies.instanceMatrix.count) {
        const next = remaining.findIndex(p => patches.every(q => p.distanceToSquared(q) > 10));
        patches.push(remaining.splice(Math.max(0, next), 1)[0]);
      }
    }

    function place(mesh, i, x,y,z, yaw, roll, size, flap) {
      pose.position.set(x,y,z);
      pose.rotation.set(0, yaw, roll, 'YXZ');
      pose.scale.setScalar(size);
      pose.updateMatrix();
      mesh.setMatrixAt(i, pose.matrix);
      mesh.geometry.attributes.stroke.setXY(i, Math.sin(flap), Math.cos(flap));
    }

    function population(mesh, amount) {
      mesh.count = Math.ceil(amount);
      mesh.visible = mesh.count > 0;
      if (mesh.visible) {
        mesh.instanceMatrix.needsUpdate = true;
        mesh.geometry.attributes.stroke.needsUpdate = true;
      }
    }

    function update(time, birdLife, butterflyLife, clean, waterY, camera, meadowShot) {
      const flock = birdLife * birds.instanceMatrix.count;
      population(birds, flock);
      for (let i = 0; i < birds.count; i++) {
        // Bank into the turn and alternate short bursts of flight with gliding.
        const lane = i % 3;
        const a = time * (.32 + lane * .05) + i * 2.4;
        const radius = 13 + lane * 2;
        let x = Math.sin(a) * radius;
        let z = (1 - lane) * 10 + 6 * Math.cos(a);
        let y = 5.1 + .75 * lane + .65 * Math.sin(a * 2 + i);
        let yaw = Math.atan2(radius*Math.cos(a), -6*Math.sin(a));
        // One swallow crosses behind the new tree during the planting film.
        if (i === 0 && meadowShot) {
          x = meadowShot.x + (4.4 - time) * 2.65;
          y = meadowShot.y + 3.15 + .24 * Math.sin(a*4);
          z = meadowShot.z - 1.8;
          yaw = -Math.PI/2;
        }
        const range = (x-camera.x)**2 + (y-camera.y)**2 + (z-camera.z)**2;
        const size = Math.min(1, flock-i) * THREE.MathUtils.smoothstep(range, 16, 49);
        const beat = .16 + Math.sin(time*11 + i) * Math.max(0, Math.cos(a*3)) * .81;
        place(birds, i, x,y,z, yaw, .21, size, beat);
      }

      const swarm = butterflyLife * patches.length;
      population(butterflies, swarm);
      for (let i = 0; i < butterflies.count; i++) {
        const a = time * (1.15 + i % 3 * .19) + i * 2.4;
        const home = patches[i];
        let x = home.x + .94 * Math.cos(a), z = home.z + .65 * Math.sin(a);
        let y = home.y + 1.02 + .36 * Math.sin(a*1.7);
        let size = Math.min(1, swarm-i) * (.84 + .08 * (i % 3));
        if (meadowShot && i < 2) {
          x = meadowShot.x + (i ? 1 : -1) * (1 + .35 * Math.sin(a));
          y = meadowShot.y + 1.25 + .62 * Math.sin(a*1.3);
          z = meadowShot.z + .62 * Math.cos(a);
          size *= meadowShot.growth;
        }
        place(butterflies, i, x,y,z, -a, .3*Math.sin(a), size, .79 + .52*Math.sin(time*15+i));
      }

      // Three shoals circle inside the bends. Face the tangent of the actual
      // river curve, including as each fish turns around at either end.
      population(fish, clean > 0 ? fish.instanceMatrix.count : 0);
      for (let i = 0; i < fish.count; i++) {
        const group = i % 3;
        const a = time * (.39 + group*.036) + Math.floor(i/3) * Math.PI * 2 / (fish.count/3) + group * .55;
        const center = (group-1) * 13.5;
        const z = center + 4.45 * Math.sin(a);
        const width = riverHalfWidth(z) * .33;
        const x = riverCenterX(z) + width * Math.cos(a);
        const dz = 4.45 * Math.cos(a);
        const dx = (riverCenterX(z+.05) - riverCenterX(z-.05)) * 10 * dz - width * Math.sin(a);
        const beat = Math.sin(time*9 + i);
        place(fish, i, x, waterY-.14, z, Math.atan2(dx,dz) + .084*beat, 0,
          clean * (.88 + .07 * (i%4)), .65*beat);
      }
    }
    return { setMeadow, update };
  }
  return { create };
})();
