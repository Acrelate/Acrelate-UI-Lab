import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createChibiCharacter } from "./character";

function createToonGradientMap(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 1;
  const ctx = c.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, 4, 0);
  g.addColorStop(0, "#333333");
  g.addColorStop(0.45, "#888888");
  g.addColorStop(1, "#ffffff");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 1);
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  return tex;
}

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffe8f0);

const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 1.4, 4.2);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1.2, 0);
controls.minDistance = 2;
controls.maxDistance = 8;

const gradientMap = createToonGradientMap();
const character = createChibiCharacter();
character.traverse((o) => {
  if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshToonMaterial) {
    o.material.gradientMap = gradientMap;
  }
});
scene.add(character);

scene.add(new THREE.AmbientLight(0xffffff, 0.85));
const key = new THREE.DirectionalLight(0xffffff, 1.1);
key.position.set(3, 6, 4);
scene.add(key);
const rim = new THREE.DirectionalLight(0xffcce8, 0.45);
rim.position.set(-4, 2, -3);
scene.add(rim);

const floor = new THREE.Mesh(
  new THREE.CircleGeometry(3, 48),
  new THREE.MeshToonMaterial({ color: 0xffd6e8, gradientMap }),
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  character.position.y = Math.sin(t * 2) * 0.04;
  character.rotation.y = Math.sin(t * 0.6) * 0.15;
  controls.update();
  renderer.render(scene, camera);
}
animate();
