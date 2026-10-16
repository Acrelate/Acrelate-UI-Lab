import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { createAirplane } from "./airplane";
import { createBurstPool, createContrail } from "./effects";
import { attachBurstOnPass, createRingManager, flashGateSuccess } from "./rings";
import { createSky } from "./sky";
import { createWorld } from "./world";

const scoreEl = document.getElementById("score")!;
const comboEl = document.getElementById("combo")!;
const speedEl = document.getElementById("speed")!;
const flashEl = document.getElementById("flash")!;

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.add(createSky());

const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 500);
const plane = createAirplane();
scene.add(plane);

scene.add(new THREE.HemisphereLight(0xffeedd, 0x224466, 0.55));
const sun = new THREE.DirectionalLight(0xfff0dd, 1.35);
sun.position.set(40, 60, -20);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 120;
sun.shadow.camera.left = -35;
sun.shadow.camera.right = 35;
sun.shadow.camera.top = 35;
sun.shadow.camera.bottom = -35;
scene.add(sun);

const world = createWorld(scene);
const rings = createRingManager(scene);
const contrail = createContrail(scene);
const bursts = createBurstPool(scene);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.72, 0.42, 0.18);
composer.addPass(bloom);

let score = 0;
let combo = 0;
let bestCombo = 0;
let speed = 0.62;
const state = { pitch: 0, yaw: 0, roll: 0, x: 0, y: 5, z: 0 };
const smooth = { pitch: 0, yaw: 0 };
const keys = new Set<string>();
const forward = new THREE.Vector3();
const camTarget = new THREE.Vector3();
let flashT = 0;
let missFlash = 0;

function updateHud() {
  scoreEl.textContent = String(score);
  comboEl.textContent = combo > 1 ? `×${combo}` : "—";
  comboEl.classList.toggle("hot", combo >= 5);
  speedEl.style.setProperty("--spd", `${((speed - 0.5) / 0.85) * 100}%`);
}

function resetGame() {
  score = 0;
  combo = 0;
  speed = 0.62;
  state.pitch = state.yaw = state.roll = 0;
  smooth.pitch = smooth.yaw = 0;
  state.x = 0;
  state.y = 5;
  state.z = 0;
  rings.reset();
  updateHud();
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
  composer.setSize(innerWidth, innerHeight);
  bloom.setSize(innerWidth, innerHeight);
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  const turn = 2.1 * dt;
  let targetPitch = smooth.pitch;
  let targetYaw = smooth.yaw;
  if (keys.has("KeyW") || keys.has("ArrowUp")) targetPitch += turn;
  if (keys.has("KeyS") || keys.has("ArrowDown")) targetPitch -= turn;
  if (keys.has("KeyA") || keys.has("ArrowLeft")) targetYaw += turn;
  if (keys.has("KeyD") || keys.has("ArrowRight")) targetYaw -= turn;
  smooth.pitch = THREE.MathUtils.lerp(smooth.pitch, THREE.MathUtils.clamp(targetPitch, -0.95, 0.95), 0.12);
  smooth.yaw = THREE.MathUtils.lerp(smooth.yaw, THREE.MathUtils.clamp(targetYaw, -1.05, 1.05), 0.12);
  state.pitch = smooth.pitch;
  state.yaw = smooth.yaw;
  state.roll = THREE.MathUtils.lerp(state.roll, -state.yaw * 0.75, 0.1);

  forward.set(0, 0, -1).applyEuler(new THREE.Euler(state.pitch * 0.42, state.yaw * 0.42, state.roll, "YXZ"));
  const move = speed * 58 * dt;
  state.x += forward.x * move;
  state.y += forward.y * move;
  state.z += forward.z * move;
  state.y = THREE.MathUtils.clamp(state.y, -2, 32);

  plane.position.set(state.x, state.y, state.z);
  plane.rotation.set(state.pitch * 0.42, state.yaw * 0.42, state.roll);

  const prop = plane.getObjectByName("propeller");
  if (prop) prop.rotation.x += dt * (32 + speed * 12);
  const exhaust = plane.getObjectByName("exhaust") as THREE.Mesh | undefined;
  if (exhaust) {
    const em = exhaust.material as THREE.MeshStandardMaterial;
    em.emissiveIntensity = 2 + Math.sin(clock.elapsedTime * 24) * 0.6;
  }

  const tail = new THREE.Vector3(-1.35, 0, 0).applyQuaternion(plane.quaternion).add(plane.position);
  contrail.push(tail);

  camTarget.copy(forward).multiplyScalar(10).add(plane.position);
  camera.position.lerp(
    new THREE.Vector3(
      state.x - forward.x * 9,
      state.y + 2.8 + speed * 0.5,
      state.z - forward.z * 9,
    ),
    0.1,
  );
  camera.lookAt(camTarget);
  camera.fov = THREE.MathUtils.lerp(camera.fov, 58 + speed * 8, 0.06);
  camera.updateProjectionMatrix();

  world.update(state.z, dt);
  bursts.update(dt);

  rings.update(plane.position, state.z, dt, (gate, perfect) => {
    if (perfect) {
      combo += 1;
      bestCombo = Math.max(bestCombo, combo);
      const mult = Math.min(combo, 12);
      score += Math.round(100 * mult);
      speed = Math.min(speed + 0.035, 1.35);
      flashGateSuccess(gate);
      attachBurstOnPass(bursts, gate);
      flashT = 0.35;
    } else {
      combo = 0;
      missFlash = 0.4;
    }
    updateHud();
  });

  if (flashT > 0) {
    flashT -= dt;
    flashEl.classList.add("pass");
  } else {
    flashEl.classList.remove("pass");
  }
  if (missFlash > 0) {
    missFlash -= dt;
    flashEl.classList.add("miss");
  } else {
    flashEl.classList.remove("miss");
  }

  composer.render();
}
animate();
