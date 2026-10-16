import * as THREE from "three";
import type { BurstPool } from "./effects";

export type RingGate = {
  group: THREE.Group;
  passed: boolean;
  hue: number;
  spin: number;
};

const RING_RADIUS = 2.4;
const PASS_RADIUS = 2.65;
const NEAR_RADIUS = 5.5;

function makeGateMaterial(hue: number): THREE.MeshStandardMaterial {
  const c = new THREE.Color().setHSL(hue, 0.85, 0.55);
  return new THREE.MeshStandardMaterial({
    color: c,
    emissive: c,
    emissiveIntensity: 2.2,
    metalness: 0.75,
    roughness: 0.2,
    toneMapped: false,
  });
}

function createGate(hue: number): RingGate {
  const group = new THREE.Group();
  const mat = makeGateMaterial(hue);
  const outer = new THREE.Mesh(new THREE.TorusGeometry(RING_RADIUS, 0.14, 16, 48), mat);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(RING_RADIUS * 0.72, 0.06, 12, 36), mat.clone());
  inner.rotation.x = Math.PI / 2;
  const frame = new THREE.Mesh(
    new THREE.TorusGeometry(RING_RADIUS, 0.03, 8, 4),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, toneMapped: false }),
  );
  frame.rotation.y = Math.PI / 4;
  group.add(outer, inner, frame);
  return { group, passed: false, hue, spin: (Math.random() - 0.5) * 0.8 };
}

export type RingManager = {
  gates: RingGate[];
  spawn: (z: number) => void;
  reset: () => void;
  update: (planePos: THREE.Vector3, planeZ: number, dt: number, onPass: (gate: RingGate, perfect: boolean) => void) => void;
  farthestZ: () => number;
};

export function createRingManager(scene: THREE.Scene): RingManager {
  const gates: RingGate[] = [];

  const spawn = (z: number) => {
    const hue = 0.08 + Math.random() * 0.75;
    const gate = createGate(hue);
    gate.group.position.set((Math.random() - 0.5) * 22, (Math.random() - 0.5) * 9 + 3, z);
    gate.group.rotation.y = Math.random() * Math.PI * 2;
    gate.group.rotation.x = (Math.random() - 0.5) * 0.35;
    scene.add(gate.group);
    gates.push(gate);
  };

  const reset = () => {
    for (const g of gates) scene.remove(g.group);
    gates.length = 0;
    for (let i = 0; i < 14; i++) spawn(-35 - i * 24);
  };

  const farthestZ = () => gates.reduce((m, g) => Math.min(m, g.group.position.z), Infinity);

  const update = (
    planePos: THREE.Vector3,
    planeZ: number,
    dt: number,
    onPass: (gate: RingGate, perfect: boolean) => void,
  ) => {
    if (farthestZ() > planeZ - 220) spawn(farthestZ() - 24);

    for (let i = gates.length - 1; i >= 0; i--) {
      const g = gates[i];
      g.group.rotation.z += g.spin * dt;
      g.group.children[0].rotation.x += dt * 0.6;

      if (!g.passed && g.group.position.z > planeZ + 1.5) {
        const d = g.group.position.distanceTo(planePos);
        if (d < PASS_RADIUS) {
          g.passed = true;
          onPass(g, true);
        } else if (d < NEAR_RADIUS) {
          g.passed = true;
          onPass(g, false);
        }
      }

      if (g.group.position.z > planeZ + 35) {
        scene.remove(g.group);
        gates.splice(i, 1);
      }
    }
  };

  return { gates, spawn, reset, update, farthestZ };
}

export function flashGateSuccess(gate: RingGate) {
  for (const child of gate.group.children) {
    const m = (child as THREE.Mesh).material as THREE.MeshStandardMaterial | THREE.MeshBasicMaterial;
    if ("emissiveIntensity" in m) m.emissiveIntensity = 4;
  }
}

export function attachBurstOnPass(bursts: BurstPool, gate: RingGate) {
  const c = new THREE.Color().setHSL(gate.hue, 0.9, 0.6);
  bursts.spawn(gate.group.position.clone(), c);
}
