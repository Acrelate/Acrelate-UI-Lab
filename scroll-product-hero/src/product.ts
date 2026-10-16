import * as THREE from "three";

/** 程序化「运动鞋」轮廓，便于无资产预览；可换 glTF */
export function createSneaker(): THREE.Group {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f2, roughness: 0.45, metalness: 0.08 });
  const black = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.55, metalness: 0.12 });
  const accent = new THREE.MeshStandardMaterial({ color: 0x0066cc, roughness: 0.4, metalness: 0.15 });

  const sole = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 1.05), black);
  sole.position.y = 0.11;
  const mid = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.35, 0.95), white);
  mid.position.set(0, 0.38, 0.02);
  const toe = new THREE.Mesh(new THREE.SphereGeometry(0.52, 24, 16), white);
  toe.scale.set(1.15, 0.65, 0.95);
  toe.position.set(0.95, 0.48, 0.05);
  const heel = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.92), white);
  heel.position.set(-0.85, 0.52, 0);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.08, 0.12), accent);
  stripe.position.set(0.1, 0.55, 0.48);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.07, 8, 24, Math.PI), black);
  collar.rotation.x = Math.PI / 2;
  collar.rotation.z = Math.PI;
  collar.position.set(-0.35, 0.72, -0.05);

  for (const m of [sole, mid, toe, heel, stripe, collar]) {
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  }
  g.scale.setScalar(0.85);
  return g;
}
