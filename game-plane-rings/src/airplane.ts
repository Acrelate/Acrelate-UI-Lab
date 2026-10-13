import * as THREE from "three";

/** 程序化简易客机 / 教练机造型，可复用于展示或游戏 */
export function createAirplane(): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, metalness: 0.35, roughness: 0.45 });
  const accent = new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.2, roughness: 0.5 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.4 });

  const fuselage = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 2.4, 6, 12), bodyMat);
  fuselage.rotation.z = Math.PI / 2;
  g.add(fuselage);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 16), accent);
  nose.rotation.z = -Math.PI / 2;
  nose.position.x = 1.45;
  g.add(nose);

  const wing = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 0.55), accent);
  wing.position.set(-0.15, 0, 0);
  g.add(wing);

  const tailWing = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.28), accent);
  tailWing.position.set(-1.05, 0, 0);
  g.add(tailWing);

  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.45, 0.35), accent);
  fin.position.set(-1.15, 0.35, 0);
  g.add(fin);

  const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), dark);
  cockpit.position.set(0.55, 0.12, 0);
  cockpit.rotation.z = -Math.PI / 2;
  g.add(cockpit);

  const prop = new THREE.Group();
  prop.position.x = 1.65;
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.85, 0.06), dark);
  prop.add(blade);
  const blade2 = blade.clone();
  blade2.rotation.x = Math.PI / 2;
  prop.add(blade2);
  prop.name = "propeller";
  g.add(prop);

  g.scale.setScalar(0.85);
  return g;
}
