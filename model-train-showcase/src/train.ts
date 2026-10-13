import * as THREE from "three";

function wheel(r = 0.35): THREE.Mesh {
  const m = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.7, roughness: 0.35 });
  const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.12, 20), m);
  w.rotation.z = Math.PI / 2;
  return w;
}

export function createLocomotive(): THREE.Group {
  const g = new THREE.Group();
  const green = new THREE.MeshStandardMaterial({ color: 0x1b5e3b, metalness: 0.25, roughness: 0.55 });
  const black = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.5, roughness: 0.45 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.85, roughness: 0.25 });

  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.2, 24), green);
  boiler.rotation.z = Math.PI / 2;
  boiler.position.x = 0.3;
  g.add(boiler);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 1.05), green);
  cab.position.set(-1.05, 0.35, 0);
  g.add(cab);

  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.55, 12), black);
  chimney.position.set(1.15, 0.85, 0);
  g.add(chimney);

  const stackCap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 12), brass);
  stackCap.position.set(1.15, 1.12, 0);
  g.add(stackCap);

  const cowcatcher = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.7, 3), black);
  cowcatcher.rotation.z = -Math.PI / 2;
  cowcatcher.rotation.y = Math.PI / 2;
  cowcatcher.position.set(1.85, -0.15, 0);
  g.add(cowcatcher);

  for (let i = 0; i < 3; i++) {
    const w = wheel(0.38);
    w.position.set(0.5 - i * 0.55, -0.45, 0.52);
    g.add(w);
    const w2 = w.clone();
    w2.position.z = -0.52;
    g.add(w2);
  }
  const wBig = wheel(0.48);
  wBig.position.set(-0.35, -0.5, 0.58);
  g.add(wBig);
  const wBig2 = wBig.clone();
  wBig2.position.z = -0.58;
  g.add(wBig2);

  return g;
}

export function createPassengerCar(color = 0x8b2942): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.15 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.95, 1.02), bodyMat);
  body.position.y = 0.2;
  g.add(body);

  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(1.82, 0.08, 1.04),
    new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.7 }),
  );
  roof.position.y = 0.72;
  g.add(roof);

  const winMat = new THREE.MeshStandardMaterial({ color: 0x9fd4ff, emissive: 0x224466, emissiveIntensity: 0.15 });
  for (let i = 0; i < 3; i++) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.02), winMat);
    win.position.set(0.5 - i * 0.55, 0.35, 0.52);
    g.add(win);
  }

  for (const z of [0.48, -0.48]) {
    const w = wheel(0.28);
    w.position.set(0.55, -0.25, z);
    g.add(w);
    const w2 = wheel(0.28);
    w2.position.set(-0.55, -0.25, z);
    g.add(w2);
  }
  return g;
}
