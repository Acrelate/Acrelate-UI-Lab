import * as THREE from "three";
import { createAirplane } from "./airplane";

const scoreEl = document.getElementById("score")!;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x7ec8e8);
scene.fog = new THREE.Fog(0x9fd4f0, 40, 220);

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 500);
const plane = createAirplane();
scene.add(plane);

scene.add(new THREE.HemisphereLight(0xdceeff, 0x446644, 0.9));
const sun = new THREE.DirectionalLight(0xffffff, 1.1);
sun.position.set(20, 40, 10);
sun.castShadow = true;
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(800, 800),
  new THREE.MeshStandardMaterial({ color: 0x3d7a46, roughness: 0.95 }),
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -8;
ground.receiveShadow = true;
scene.add(ground);

type Ring = { mesh: THREE.Mesh; passed: boolean };
const rings: Ring[] = [];
const ringMat = new THREE.MeshStandardMaterial({
  color: 0xffc107,
  emissive: 0xaa7700,
  emissiveIntensity: 0.35,
  metalness: 0.6,
  roughness: 0.3,
  side: THREE.DoubleSide,
});

function spawnRing(z: number) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.12, 12, 32), ringMat);
  mesh.position.set((Math.random() - 0.5) * 24, (Math.random() - 0.5) * 10 + 2, z);
  mesh.rotation.y = Math.random() * Math.PI;
  scene.add(mesh);
  rings.push({ mesh, passed: false });
}

let score = 0;
let speed = 0.55;
const state = { pitch: 0, yaw: 0, roll: 0, x: 0, y: 3, z: 0 };
const keys = new Set<string>();

function resetGame() {
  score = 0;
  speed = 0.55;
  state.pitch = state.yaw = state.roll = 0;
  state.x = 0;
  state.y = 3;
  state.z = 0;
  rings.forEach((r) => scene.remove(r.mesh));
  rings.length = 0;
  for (let i = 0; i < 12; i++) spawnRing(-30 - i * 22);
  scoreEl.textContent = `得分 ${score}`;
}

resetGame();

addEventListener("keydown", (e) => {
  keys.add(e.code);
  if (e.code === "KeyR") resetGame();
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

  const turn = 1.6 * dt;
  if (keys.has("KeyW") || keys.has("ArrowUp")) state.pitch += turn;
  if (keys.has("KeyS") || keys.has("ArrowDown")) state.pitch -= turn;
  if (keys.has("KeyA") || keys.has("ArrowLeft")) state.yaw += turn;
  if (keys.has("KeyD") || keys.has("ArrowRight")) state.yaw -= turn;
  state.pitch = THREE.MathUtils.clamp(state.pitch, -0.8, 0.8);
  state.yaw = THREE.MathUtils.clamp(state.yaw, -0.9, 0.9);
  state.roll = THREE.MathUtils.lerp(state.roll, -state.yaw * 0.6, 0.08);

  const forward = new THREE.Vector3(0, 0, -1);
  forward.applyEuler(new THREE.Euler(state.pitch * 0.35, state.yaw * 0.35, state.roll, "YXZ"));
  state.x += forward.x * speed * 60 * dt;
  state.y += forward.y * speed * 60 * dt;
  state.z += forward.z * speed * 60 * dt;
  state.y = THREE.MathUtils.clamp(state.y, -4, 28);

  plane.position.set(state.x, state.y, state.z);
  plane.rotation.set(state.pitch * 0.35, state.yaw * 0.35, state.roll);

  const prop = plane.getObjectByName("propeller");
  if (prop) prop.rotation.x += dt * 28;

  camera.position.lerp(
    new THREE.Vector3(state.x - forward.x * 8, state.y + 2.5, state.z - forward.z * 8),
    0.12,
  );
  camera.lookAt(state.x + forward.x * 6, state.y, state.z + forward.z * 6);

  const farthest = rings.reduce((m, r) => Math.min(m, r.mesh.position.z), Infinity);
  if (farthest > state.z - 200) spawnRing(farthest - 22);

  for (const r of rings) {
    if (!r.passed && r.mesh.position.z > state.z + 1) {
      const d = r.mesh.position.distanceTo(plane.position);
      if (d < 2.8) {
        r.passed = true;
        score += 100;
        speed = Math.min(speed + 0.04, 1.2);
        scoreEl.textContent = `得分 ${score}`;
        (r.mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0x44ff88);
      } else if (d < 6) {
        r.passed = true;
      }
    }
    if (r.mesh.position.z > state.z + 30) {
      scene.remove(r.mesh);
      const idx = rings.indexOf(r);
      if (idx >= 0) rings.splice(idx, 1);
    }
  }

  renderer.render(scene, camera);
}
animate();
