import * as THREE from "three";

const TRAIL_LEN = 64;

export type Contrail = {
  points: THREE.Points;
  idx: number;
  push: (p: THREE.Vector3) => void;
};

export function createContrail(scene: THREE.Scene): Contrail {
  const positions = new Float32Array(TRAIL_LEN * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: 0xaaddff,
      size: 0.35,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  scene.add(points);
  let idx = 0;
  return {
    points,
    idx,
    push(p) {
      positions[idx * 3] = p.x;
      positions[idx * 3 + 1] = p.y;
      positions[idx * 3 + 2] = p.z;
      idx = (idx + 1) % TRAIL_LEN;
      (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    },
  };
}

type Burst = { mesh: THREE.Points; life: number; vx: Float32Array; vy: Float32Array; vz: Float32Array };

export type BurstPool = {
  spawn: (pos: THREE.Vector3, color: THREE.Color) => void;
  update: (dt: number) => void;
};

export function createBurstPool(scene: THREE.Scene, max = 8): BurstPool {
  const bursts: Burst[] = [];
  for (let b = 0; b < max; b++) {
    const n = 48;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(n * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mesh = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.45,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    mesh.visible = false;
    scene.add(mesh);
    bursts.push({
      mesh,
      life: 0,
      vx: new Float32Array(n),
      vy: new Float32Array(n),
      vz: new Float32Array(n),
    });
  }

  const spawn = (at: THREE.Vector3, color: THREE.Color) => {
    const slot = bursts.find((b) => b.life <= 0);
    if (!slot) return;
    slot.life = 1;
    (slot.mesh.material as THREE.PointsMaterial).color.copy(color);
    const pos = slot.mesh.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      pos.setXYZ(i, at.x, at.y, at.z);
      const s = 6 + Math.random() * 10;
      slot.vx[i] = (Math.random() - 0.5) * s;
      slot.vy[i] = (Math.random() - 0.5) * s;
      slot.vz[i] = (Math.random() - 0.5) * s;
    }
    pos.needsUpdate = true;
    slot.mesh.visible = true;
  };

  const update = (dt: number) => {
    for (const b of bursts) {
      if (b.life <= 0) continue;
      b.life -= dt * 1.8;
      const pos = b.mesh.geometry.attributes.position as THREE.BufferAttribute;
      const fade = Math.max(b.life, 0);
      (b.mesh.material as THREE.PointsMaterial).opacity = fade * 0.95;
      for (let i = 0; i < pos.count; i++) {
        pos.setX(i, pos.getX(i) + b.vx[i] * dt);
        pos.setY(i, pos.getY(i) + b.vy[i] * dt);
        pos.setZ(i, pos.getZ(i) + b.vz[i] * dt);
        b.vx[i] *= 0.96;
        b.vy[i] *= 0.96;
        b.vz[i] *= 0.96;
      }
      pos.needsUpdate = true;
      if (b.life <= 0) b.mesh.visible = false;
    }
  };

  return { spawn, update };
}
