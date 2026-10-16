import * as THREE from "three";

const NEON = [0xff0033, 0x00e5ff, 0xff00aa, 0x44ff88, 0xffaa00];

function pickNeon(i: number) {
  return NEON[i % NEON.length];
}

export type CityBuildResult = {
  group: THREE.Group;
  ground: THREE.Mesh;
  billboardAnchor: THREE.Object3D;
};

export function buildCyberCity(): CityBuildResult {
  const group = new THREE.Group();

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400),
    new THREE.MeshStandardMaterial({
      color: 0x0a0a0c,
      metalness: 0.85,
      roughness: 0.35,
    }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);

  const wet = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400),
    new THREE.MeshStandardMaterial({
      color: 0x111118,
      metalness: 1,
      roughness: 0.08,
      transparent: true,
      opacity: 0.35,
    }),
  );
  wet.rotation.x = -Math.PI / 2;
  wet.position.y = 0.02;
  group.add(wet);

  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const count = 420;
  const mesh = new THREE.InstancedMesh(
    boxGeo,
    new THREE.MeshStandardMaterial({
      color: 0x1a1a22,
      metalness: 0.7,
      roughness: 0.55,
    }),
    count,
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const rng = (seed: number) => {
    const x = Math.sin(seed * 127.1) * 43758.5453;
    return x - Math.floor(x);
  };

  for (let i = 0; i < count; i++) {
    const angle = rng(i * 3.17) * Math.PI * 2;
    const radius = 18 + rng(i * 9.11) * 95;
    const w = 2 + rng(i * 2.7) * 5;
    const d = 2 + rng(i * 4.3) * 5;
    const h = 6 + rng(i * 5.9) * 38;
    dummy.position.set(Math.cos(angle) * radius, h / 2, Math.sin(angle) * radius);
    dummy.scale.set(w, h, d);
    dummy.rotation.y = rng(i * 1.3) * 0.4;
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  group.add(mesh);

  for (let i = 0; i < 48; i++) {
    const sh = 8 + rng(i) * 20;
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, sh, 0.4),
      new THREE.MeshStandardMaterial({
        color: pickNeon(i),
        emissive: new THREE.Color(pickNeon(i)),
        emissiveIntensity: 2.2,
        toneMapped: false,
      }),
    );
    const angle = (i / 48) * Math.PI * 2;
    const r = 12 + rng(i * 7) * 70;
    strip.position.set(Math.cos(angle) * r, sh / 2, Math.sin(angle) * r);
    strip.rotation.y = angle;
    group.add(strip);
  }

  const plaza = new THREE.Mesh(
    new THREE.CircleGeometry(14, 64),
    new THREE.MeshStandardMaterial({
      color: 0x15151c,
      metalness: 0.9,
      roughness: 0.25,
    }),
  );
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.y = 0.03;
  group.add(plaza);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(13.5, 0.08, 8, 128),
    new THREE.MeshBasicMaterial({ color: 0xff0033, toneMapped: false }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.12;
  group.add(ring);

  const pillarGeo = new THREE.CylinderGeometry(0.35, 0.45, 16, 8);
  const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x22222a,
    metalness: 0.8,
    roughness: 0.4,
  });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const p = new THREE.Mesh(pillarGeo, pillarMat);
    p.position.set(Math.cos(a) * 11, 8, Math.sin(a) * 11);
    group.add(p);
    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.5, 0.5),
      new THREE.MeshStandardMaterial({
        color: 0xff0033,
        emissive: 0xff0033,
        emissiveIntensity: 3,
        toneMapped: false,
      }),
    );
    cap.position.set(Math.cos(a) * 11, 16.2, Math.sin(a) * 11);
    group.add(cap);
  }

  const billboardAnchor = new THREE.Object3D();
  billboardAnchor.position.set(0, 10, -6);
  group.add(billboardAnchor);

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(14.2, 7.2, 0.4),
    new THREE.MeshStandardMaterial({
      color: 0x0d0d10,
      metalness: 0.95,
      roughness: 0.2,
      emissive: 0x220011,
      emissiveIntensity: 0.4,
    }),
  );
  frame.position.copy(billboardAnchor.position);
  frame.position.z -= 0.3;
  group.add(frame);

  addDistrictStructures(group);

  return { group, ground, billboardAnchor };
}

/** Works / About 街区地标，便于与原站一样「走过去」到达分区 */
function addDistrictStructures(group: THREE.Group) {
  const alley = new THREE.Group();
  alley.position.set(26, 0, 14);
  group.add(alley);

  for (let i = 0; i < 5; i++) {
    const h = 10 + i * 3;
    const block = new THREE.Mesh(
      new THREE.BoxGeometry(4, h, 4),
      new THREE.MeshStandardMaterial({ color: 0x16161e, metalness: 0.75, roughness: 0.5 }),
    );
    block.position.set(i * 5 - 10, h / 2, (i % 2) * 3 - 1.5);
    alley.add(block);
    const neon = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.12, 0.12),
      new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        emissive: 0x00e5ff,
        emissiveIntensity: 2.5,
        toneMapped: false,
      }),
    );
    neon.position.set(block.position.x, h * 0.65, block.position.z + 2.05);
    alley.add(neon);
  }

  const aboutNode = new THREE.Group();
  aboutNode.position.set(-26, 0, 10);
  group.add(aboutNode);

  const arch = new THREE.Mesh(
    new THREE.TorusGeometry(4.5, 0.15, 10, 48, Math.PI),
    new THREE.MeshStandardMaterial({
      color: 0xff00aa,
      emissive: 0xff00aa,
      emissiveIntensity: 2,
      toneMapped: false,
    }),
  );
  arch.rotation.z = Math.PI;
  arch.position.y = 4.5;
  aboutNode.add(arch);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.2, 1),
    new THREE.MeshStandardMaterial({
      color: 0x221122,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0xff00aa,
      emissiveIntensity: 0.8,
    }),
  );
  core.position.y = 3.2;
  aboutNode.add(core);
}

export function createRain(count = 1200): THREE.Points {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 120;
    positions[i * 3 + 1] = Math.random() * 60 + 5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 120;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0x8899aa,
    size: 0.08,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}
