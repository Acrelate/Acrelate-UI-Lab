import * as THREE from "three";

/** 程序化运动鞋；可换 glTF */
export function createSneaker(): THREE.Group {
  const g = new THREE.Group();

  const white = new THREE.MeshStandardMaterial({
    color: 0xf2f2ef,
    roughness: 0.38,
    metalness: 0.06,
  });
  const whiteSoft = white.clone();
  whiteSoft.roughness = 0.52;
  const black = new THREE.MeshStandardMaterial({ color: 0x0c0c0c, roughness: 0.62, metalness: 0.1 });
  const accent = new THREE.MeshStandardMaterial({ color: 0x0a66ff, roughness: 0.35, metalness: 0.2 });
  const gum = new THREE.MeshStandardMaterial({ color: 0xe8e4dc, roughness: 0.75, metalness: 0 });

  const solePts = [
    new THREE.Vector2(0.06, -1.05),
    new THREE.Vector2(0.2, -0.95),
    new THREE.Vector2(0.22, 0.95),
    new THREE.Vector2(0.12, 1.12),
    new THREE.Vector2(0.06, 1.12),
  ];
  const sole = new THREE.Mesh(new THREE.LatheGeometry(solePts, 40), black);
  sole.rotation.x = Math.PI / 2;
  sole.position.y = 0.04;

  const mid = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.32, 0.88), white);
  mid.position.set(0.02, 0.32, 0);
  const toe = new THREE.Mesh(new THREE.SphereGeometry(0.48, 28, 20), whiteSoft);
  toe.scale.set(1.25, 0.58, 1.05);
  toe.position.set(0.92, 0.42, 0.04);
  const vamp = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.55, 8, 16), white);
  vamp.rotation.z = Math.PI / 2;
  vamp.position.set(0.15, 0.52, 0);
  const heel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.86), white);
  heel.position.set(-0.82, 0.48, 0);
  const heelClip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 0.88), gum);
  heelClip.position.set(-0.55, 0.35, 0);

  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.05, 0.08), accent);
    s.position.set(-0.05 + i * 0.02, 0.52 + i * 0.02, 0.44 - i * 0.01);
    s.rotation.y = -0.08;
    g.add(s);
  }

  const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.06, 0.55), gum);
  tongue.position.set(0.35, 0.58, 0.05);
  tongue.rotation.x = -0.25;

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.055, 10, 28, Math.PI * 0.95), black);
  collar.rotation.x = Math.PI / 2;
  collar.rotation.z = Math.PI;
  collar.position.set(-0.28, 0.68, -0.08);

  for (const m of [sole, mid, toe, vamp, heel, heelClip, tongue, collar]) {
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  }

  g.rotation.y = 0.35;
  g.scale.setScalar(0.92);
  return g;
}
