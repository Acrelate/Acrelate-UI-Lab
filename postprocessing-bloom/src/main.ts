/**
 * 对齐 three.js 官方 webgl_postprocessing_unreal_bloom
 * https://threejs.org/examples/#webgl_postprocessing_unreal_bloom
 */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const MODEL_URL = "https://threejs.org/examples/models/gltf/PrimaryIonDrive.glb";

const params = { threshold: 0, strength: 1, radius: 0.5, exposure: 1 };

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 1, 100);
camera.position.set(-5, 2.5, -3.5);
scene.add(camera);

scene.add(new THREE.AmbientLight(0xcccccc));
const pointLight = new THREE.PointLight(0xffffff, 100);
camera.add(pointLight);

const controls = new OrbitControls(camera, renderer.domElement);
controls.maxPolarAngle = Math.PI * 0.5;
controls.minDistance = 3;
controls.maxDistance = 8;

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.5,
  0.4,
  0.85,
);
bloomPass.threshold = params.threshold;
bloomPass.strength = params.strength;
bloomPass.radius = params.radius;
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

let mixer: THREE.AnimationMixer | null = null;
const clock = new THREE.Clock();

const loader = new GLTFLoader();
loader.load(MODEL_URL, (gltf) => {
  scene.add(gltf.scene);
  if (gltf.animations[0]) {
    mixer = new THREE.AnimationMixer(gltf.scene);
    const clip = gltf.animations[0];
    mixer.clipAction(typeof clip.optimize === "function" ? clip.optimize() : clip).play();
  }
});

function bindRange(id: keyof typeof params, onChange: (v: number) => void) {
  const el = document.getElementById(id) as HTMLInputElement;
  el.addEventListener("input", () => onChange(Number(el.value)));
}

bindRange("threshold", (v) => {
  bloomPass.threshold = v;
});
bindRange("strength", (v) => {
  bloomPass.strength = v;
});
bindRange("radius", (v) => {
  bloomPass.radius = v;
});
bindRange("exposure", (v) => {
  renderer.toneMappingExposure = Math.pow(v, 4);
});

window.addEventListener("resize", () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
});

function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();
  mixer?.update(dt);
  composer.render();
}
animate();
