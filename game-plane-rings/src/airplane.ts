import * as THREE from "three";

/** 特技机造型：更适合 Bloom 的高光条纹与座舱 */
export function createAirplane(): THREE.Group {
  const g = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xf0f4ff,
    metalness: 0.55,
    roughness: 0.35,
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: 0x00e5ff,
    emissive: 0x0088aa,
    emissiveIntensity: 1.4,
    metalness: 0.6,
    roughness: 0.25,
    toneMapped: false,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.35 });

  const fuselage = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 2.1, 8, 16), bodyMat);
  fuselage.rotation.z = Math.PI / 2;
  g.add(fuselage);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.65, 20), stripeMat);
  nose.rotation.z = -Math.PI / 2;
  nose.position.x = 1.35;
  g.add(nose);

  const wing = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.6, 0.42), stripeMat);
  wing.position.set(-0.05, 0, 0);
  g.add(wing);

  const wingTipL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.35, 0.35), stripeMat);
  wingTipL.position.set(-0.05, 1.35, 0);
  g.add(wingTipL);
  const wingTipR = wingTipL.clone();
  wingTipR.position.y = -1.35;
  g.add(wingTipR);

  const tailWing = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.05, 0.22), bodyMat);
  tailWing.position.set(-1.05, 0, 0);
  g.add(tailWing);

  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.32), stripeMat);
  fin.position.set(-1.1, 0.38, 0);
  g.add(fin);

  const canopy = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.08,
      transparent: true,
      opacity: 0.85,
    }),
  );
  canopy.position.set(0.45, 0.14, 0);
  canopy.rotation.z = -Math.PI / 2;
  g.add(canopy);

  const exhaust = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 12, 12),
    new THREE.MeshStandardMaterial({
      color: 0xff6600,
      emissive: 0xff4400,
      emissiveIntensity: 2.5,
      toneMapped: false,
    }),
  );
  exhaust.position.set(-1.25, 0, 0);
  exhaust.name = "exhaust";
  g.add(exhaust);

  const prop = new THREE.Group();
  prop.position.x = 1.42;
  const bladeGeo = new THREE.BoxGeometry(0.015, 0.75, 0.05);
  for (let i = 0; i < 3; i++) {
    const blade = new THREE.Mesh(bladeGeo, dark);
    blade.rotation.x = (i * Math.PI * 2) / 3;
    prop.add(blade);
  }
  prop.name = "propeller";
  g.add(prop);

  g.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });

  g.scale.setScalar(0.9);
  return g;
}
