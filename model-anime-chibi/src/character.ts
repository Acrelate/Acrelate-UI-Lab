import * as THREE from "three";

export function createChibiCharacter(): THREE.Group {
  const g = new THREE.Group();
  const skin = new THREE.MeshToonMaterial({ color: 0xffe0d0 });
  const hair = new THREE.MeshToonMaterial({ color: 0x3d2b4a });
  const outfit = new THREE.MeshToonMaterial({ color: 0x5b8cff });
  const eye = new THREE.MeshToonMaterial({ color: 0x1a1a2e });
  const cheek = new THREE.MeshToonMaterial({ color: 0xffa8b8, transparent: true, opacity: 0.55 });

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.72, 32, 24), skin);
  head.position.y = 1.55;
  g.add(head);

  const hairMain = new THREE.Mesh(new THREE.SphereGeometry(0.76, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.55), hair);
  hairMain.position.y = 1.62;
  g.add(hairMain);

  const bang = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.25, 0.35), hair);
  bang.position.set(0, 1.78, 0.42);
  g.add(bang);

  const pony = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), hair);
  pony.position.set(-0.55, 1.35, -0.35);
  g.add(pony);

  for (const sx of [-0.22, 0.22]) {
    const eyeMesh = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), eye);
    eyeMesh.scale.set(1, 1.25, 0.6);
    eyeMesh.position.set(sx, 1.58, 0.62);
    g.add(eyeMesh);
    const hi = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), new THREE.MeshToonMaterial({ color: 0xffffff }));
    hi.position.set(sx + 0.03, 1.62, 0.68);
    g.add(hi);
  }

  for (const sx of [-0.38, 0.38]) {
    const c = new THREE.Mesh(new THREE.CircleGeometry(0.08, 12), cheek);
    c.position.set(sx, 1.45, 0.58);
    g.add(c);
  }

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.75, 16), outfit);
  body.position.y = 0.72;
  g.add(body);

  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.45, 4, 8), outfit);
    arm.position.set(0.52 * side, 0.85, 0);
    arm.rotation.z = side * 0.35;
    g.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), skin);
    hand.position.set(0.62 * side, 0.55, 0);
    g.add(hand);
  }

  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.4, 4, 8), new THREE.MeshToonMaterial({ color: 0x2a3144 }));
    leg.position.set(0.2 * side, 0.22, 0);
    g.add(leg);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.32), new THREE.MeshToonMaterial({ color: 0xf5f5f5 }));
    shoe.position.set(0.2 * side, 0.05, 0.04);
    g.add(shoe);
  }

  return g;
}
