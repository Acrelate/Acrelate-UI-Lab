import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const hud = document.getElementById("score")!;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050510);
scene.fog = new THREE.FogExp2(0x050510, 0.028);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.02).texture;

const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 200);
camera.position.set(0, 14, 10);
camera.lookAt(0, 0, -6);

scene.add(new THREE.AmbientLight(0x4466aa, 0.5));
const pl = new THREE.PointLight(0x88ccff, 1.2, 80);
pl.position.set(0, 12, 0);
scene.add(pl);

const stars = new THREE.Points(
  new THREE.BufferGeometry().setAttribute(
    "position",
    new THREE.Float32BufferAttribute(
      Array.from({ length: 600 * 3 }, () => (Math.random() - 0.5) * 120),
      3,
    ),
  ),
  new THREE.PointsMaterial({ color: 0xffffff, size: 0.15, transparent: true, opacity: 0.7 }),
);
scene.add(stars);

function createShip(): THREE.Group {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.ConeGeometry(0.55, 1.4, 6),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0a3d62,
      emissiveIntensity: 0.55,
      metalness: 0.65,
      roughness: 0.32,
    }),
  );
  hull.rotation.x = Math.PI / 2;
  g.add(hull);
  const wing = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.06, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.5, roughness: 0.4 }),
  );
  g.add(wing);
  return g;
}

const player = createShip();
player.position.set(0, 0, 2);
scene.add(player);

type Bullet = { mesh: THREE.Mesh; vz: number };
type Rock = { mesh: THREE.Mesh; vz: number; spin: number };

const bullets: Bullet[] = [];
const rocks: Rock[] = [];
const bulletGeo = new THREE.SphereGeometry(0.12, 8, 8);
const bulletMat = new THREE.MeshBasicMaterial({ color: 0xffee88 });

let score = 0;
let lives = 3;
let gameOver = false;
const keys = new Set<string>();

function updateHud() {
  hud.textContent = gameOver
    ? `游戏结束 · 得分 ${score} · 按 R 重开`
    : `得分 ${score} · 生命 ${lives}`;
}

function reset() {
  score = 0;
  lives = 3;
  gameOver = false;
  bullets.forEach((b) => scene.remove(b.mesh));
  rocks.forEach((r) => scene.remove(r.mesh));
  bullets.length = 0;
  rocks.length = 0;
  player.position.x = 0;
  updateHud();
}

reset();

function spawnRock() {
  const mesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.5 + Math.random() * 0.7, 0),
    new THREE.MeshStandardMaterial({ color: 0x78716c, flatShading: true, roughness: 0.85 }),
  );
  mesh.position.set((Math.random() - 0.5) * 14, 0, -38 - Math.random() * 20);
  mesh.rotation.set(Math.random(), Math.random(), Math.random());
  scene.add(mesh);
  rocks.push({ mesh, vz: 0.12 + Math.random() * 0.08, spin: (Math.random() - 0.5) * 0.06 });
}

let spawnT = 0;
let shootCd = 0;

addEventListener("keydown", (e) => {
  keys.add(e.code);
  if (e.code === "KeyR") reset();
});
addEventListener("keyup", (e) => keys.delete(e.code));
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  if (gameOver) {
    renderer.render(scene, camera);
    return;
  }

  const move = 10 * dt;
  if (keys.has("KeyA") || keys.has("ArrowLeft")) player.position.x -= move;
  if (keys.has("KeyD") || keys.has("ArrowRight")) player.position.x += move;
  player.position.x = THREE.MathUtils.clamp(player.position.x, -8, 8);

  shootCd -= dt;
  if (keys.has("Space") && shootCd <= 0) {
    shootCd = 0.18;
    const m = new THREE.Mesh(bulletGeo, bulletMat);
    m.position.copy(player.position);
    m.position.z -= 0.8;
    scene.add(m);
    bullets.push({ mesh: m, vz: -0.9 });
  }

  spawnT += dt;
  if (spawnT > 0.85) {
    spawnT = 0;
    spawnRock();
  }

  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.mesh.position.z += b.vz;
    if (b.mesh.position.z < -45) {
      scene.remove(b.mesh);
      bullets.splice(i, 1);
    }
  }

  for (let i = rocks.length - 1; i >= 0; i--) {
    const r = rocks[i];
    r.mesh.position.z += r.vz;
    r.mesh.rotation.x += r.spin;
    r.mesh.rotation.y += r.spin * 0.7;
    if (r.mesh.position.z > 6) {
      scene.remove(r.mesh);
      rocks.splice(i, 1);
      continue;
    }
    if (r.mesh.position.distanceTo(player.position) < 1.1) {
      scene.remove(r.mesh);
      rocks.splice(i, 1);
      lives -= 1;
      updateHud();
      if (lives <= 0) gameOver = true;
      continue;
    }
    for (let j = bullets.length - 1; j >= 0; j--) {
      const b = bullets[j];
      if (r.mesh.position.distanceTo(b.mesh.position) < 0.85) {
        scene.remove(r.mesh);
        scene.remove(b.mesh);
        rocks.splice(i, 1);
        bullets.splice(j, 1);
        score += 50;
        updateHud();
        break;
      }
    }
  }

  stars.rotation.y += dt * 0.02;
  renderer.render(scene, camera);
}
animate();
