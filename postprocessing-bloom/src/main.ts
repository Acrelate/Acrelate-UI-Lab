import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ReinhardToneMapping;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  40,
  window.innerWidth / window.innerHeight,
  1,
  100,
);
camera.position.set(0, 0, 12);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

const geo = new THREE.TorusKnotGeometry(1.2, 0.35, 128, 32);
const mat = new THREE.MeshStandardMaterial({
  color: 0x111111,
  metalness: 0.9,
  roughness: 0.15,
  emissive: new THREE.Color(0x2244ff),
  emissiveIntensity: 1.2,
});
const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

const ringGeo = new THREE.TorusGeometry(2.4, 0.04, 16, 100);
const ringMat = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  toneMapped: false,
});
const ring = new THREE.Mesh(ringGeo, ringMat);
scene.add(ring);

scene.add(new THREE.AmbientLight(0x404040, 0.4));
const key = new THREE.DirectionalLight(0xffffff, 1.2);
key.position.set(4, 6, 2);
scene.add(key);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.85,
  0.35,
  0.15,
);
composer.addPass(bloom);

const strengthEl = document.getElementById("strength") as HTMLInputElement;
strengthEl.addEventListener("input", () => {
  bloom.strength = Number(strengthEl.value);
});

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  mesh.rotation.x = t * 0.35;
  mesh.rotation.y = t * 0.55;
  ring.rotation.z = t * 0.2;
  controls.update();
  composer.render();
}
animate();
