import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createLocomotive, createPassengerCar } from "./train";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xc9dff0);
scene.fog = new THREE.Fog(0xc9dff0, 30, 120);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.06).texture;

const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 300);
camera.position.set(12, 8, 12);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1, 0);

scene.add(new THREE.HemisphereLight(0xffffff, 0x556644, 0.65));
const sun = new THREE.DirectionalLight(0xfff5e6, 1);
sun.position.set(15, 25, 10);
sun.castShadow = true;
scene.add(sun);

const grassTex = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d")!;
  x.fillStyle = "#4a6741";
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4000; i++) {
    x.fillStyle = i % 2 ? "#3d5636" : "#567a4c";
    x.fillRect(Math.random() * 256, Math.random() * 256, 1, 2 + Math.random() * 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(24, 24);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
})();
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.92, metalness: 0.02 }),
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const points = [
  new THREE.Vector3(-18, 0, -12),
  new THREE.Vector3(-8, 0, 6),
  new THREE.Vector3(6, 0, 14),
  new THREE.Vector3(18, 0, 2),
  new THREE.Vector3(10, 0, -14),
  new THREE.Vector3(-4, 0, -18),
  new THREE.Vector3(-18, 0, -12),
];
const curve = new THREE.CatmullRomCurve3(points, true, "catmullrom", 0.35);
const trackPts = curve.getPoints(400);
const trackGeo = new THREE.BufferGeometry().setFromPoints(trackPts);
const track = new THREE.Line(
  trackGeo,
  new THREE.LineBasicMaterial({ color: 0x444444 }),
);
track.position.y = 0.05;
scene.add(track);

const railGeo = new THREE.TubeGeometry(curve, 200, 0.04, 6, true);
const rail = new THREE.Mesh(
  railGeo,
  new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 0.8, roughness: 0.35 }),
);
rail.position.y = 0.08;
scene.add(rail);

const train = new THREE.Group();
const loco = createLocomotive();
train.add(loco);
let ox = -2.1;
for (const c of [0x8b2942, 0x2c5282, 0x6b4c2a]) {
  const car = createPassengerCar(c);
  car.position.x = ox;
  train.add(car);
  ox -= 2.05;
}
scene.add(train);

let t = 0;
let paused = false;
addEventListener("keydown", (e) => {
  if (e.code === "Space") paused = !paused;
});
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  if (!paused) t = (t + 0.00035) % 1;

  const pos = curve.getPointAt(t);
  const tan = curve.getTangentAt(t).normalize();
  train.position.copy(pos);
  train.position.y = 0.15;
  train.lookAt(pos.clone().add(tan));

  controls.update();
  renderer.render(scene, camera);
}
animate();
