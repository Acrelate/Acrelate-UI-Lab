import * as THREE from "three";

const TILE = 120;
const POOL = 7;

function makeTerrainTile(): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(TILE, TILE, 48, 48);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h =
      Math.sin(x * 0.07) * 1.2 +
      Math.cos(z * 0.05) * 1.4 +
      Math.sin((x + z) * 0.04) * 0.8;
    pos.setY(i, h * 0.35 - 6);
  }
  geo.computeVertexNormals();
  return new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      color: 0x1a4d3a,
      roughness: 0.92,
      metalness: 0.05,
      flatShading: true,
    }),
  );
}

function addMountainSilhouette(scene: THREE.Scene) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0x0d1f2d,
    roughness: 1,
    metalness: 0,
    flatShading: true,
  });
  for (let i = 0; i < 24; i++) {
    const h = 8 + Math.random() * 22;
    const m = new THREE.Mesh(new THREE.ConeGeometry(6 + Math.random() * 8, h, 5), mat);
    const angle = (i / 24) * Math.PI * 2;
    m.position.set(Math.cos(angle) * (140 + Math.random() * 40), h * 0.5 - 8, Math.sin(angle) * (140 + Math.random() * 40));
    scene.add(m);
  }
}

function makeCloud(): THREE.Group {
  const g = new THREE.Group();
  const puff = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 1,
    metalness: 0,
    transparent: true,
    opacity: 0.88,
    flatShading: true,
  });
  for (let i = 0; i < 5; i++) {
    const s = 1.2 + Math.random() * 2.2;
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 0), puff);
    m.position.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 6);
    g.add(m);
  }
  return g;
}

export type WorldSystem = {
  tiles: THREE.Mesh[];
  clouds: THREE.Group[];
  update: (planeZ: number, dt: number) => void;
};

export function createWorld(scene: THREE.Scene): WorldSystem {
  scene.fog = new THREE.Fog(0xc97858, 55, 260);
  addMountainSilhouette(scene);

  const tiles: THREE.Mesh[] = [];
  for (let i = 0; i < POOL; i++) {
    const t = makeTerrainTile();
    t.position.z = -i * TILE;
    t.receiveShadow = true;
    scene.add(t);
    tiles.push(t);
  }

  const clouds: THREE.Group[] = [];
  for (let i = 0; i < 14; i++) {
    const c = makeCloud();
    c.position.set((Math.random() - 0.5) * 90, 10 + Math.random() * 14, -20 - Math.random() * 180);
    scene.add(c);
    clouds.push(c);
  }

  const update = (planeZ: number, dt: number) => {
    for (const t of tiles) {
      if (t.position.z > planeZ + TILE * 1.5) {
        t.position.z -= TILE * POOL;
      }
    }
    for (const c of clouds) {
      c.position.z += dt * 4;
      if (c.position.z > planeZ + 40) {
        c.position.z = planeZ - 160 - Math.random() * 80;
        c.position.x = (Math.random() - 0.5) * 90;
      }
    }
  };

  return { tiles, clouds, update };
}
