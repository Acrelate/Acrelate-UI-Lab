/**
 * 滚动 scrub 3D 产品 hero — 逻辑参考 awwwards-adidas（Scroll + 产品旋转）
 * https://github.com/Ali-Sanati/awwwards-adidas
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createSneaker } from "./product";

gsap.registerPlugin(ScrollTrigger);

const host = document.getElementById("canvas-host")!;
const progressBar = document.querySelector("#progress span") as HTMLElement;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a0a);
const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0.9, 0.8, 5.5);

function layoutProduct() {
  const wide = innerWidth >= 900;
  product.position.x = wide ? 1.35 : 0.35;
  camera.position.x = wide ? 0.85 : 0.2;
}

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.045).texture;

scene.add(new THREE.AmbientLight(0xffffff, 0.35));
const key = new THREE.DirectionalLight(0xffffff, 1.4);
key.position.set(4, 8, 6);
key.castShadow = true;
scene.add(key);
const rim = new THREE.DirectionalLight(0xaaccff, 0.55);
rim.position.set(-5, 2, -4);
scene.add(rim);

const product = createSneaker();
scene.add(product);
layoutProduct();

const floor = new THREE.Mesh(
  new THREE.CircleGeometry(8, 64),
  new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.85, metalness: 0.05 }),
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.02;
floor.receiveShadow = true;
scene.add(floor);

const scroll = { t: 0, hero: 0 };
const clock = new THREE.Clock();

ScrollTrigger.create({
  trigger: "#hero-pin",
  start: "top top",
  end: "bottom bottom",
  scrub: 1.4,
  onUpdate: (self: { progress: number }) => {
    scroll.hero = self.progress;
  },
});

ScrollTrigger.create({
  trigger: "#scroll-root",
  start: "top top",
  end: "bottom bottom",
  scrub: 1.2,
  onUpdate: (self: { progress: number }) => {
    scroll.t = self.progress;
    progressBar.style.width = `${self.progress * 100}%`;
  },
});

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  layoutProduct();
});

function render() {
  const t = scroll.t;
  const hero = scroll.hero;
  const idle = hero < 0.02 && t < 0.02 ? clock.getElapsedTime() * 0.35 : 0;
  product.rotation.y = hero * Math.PI * 1.8 + t * Math.PI * 2.2 - 0.4 + idle;
  product.rotation.x = Math.sin(t * Math.PI) * 0.12;
  product.position.y = Math.sin(t * Math.PI * 2) * 0.08;
  camera.position.z = THREE.MathUtils.lerp(5.5, 3.2, t);
  camera.position.y = THREE.MathUtils.lerp(0.8, 1.1, t);
  camera.lookAt(product.position.x * 0.65, 0.45, 0);
  renderer.render(scene, camera);
}

gsap.ticker.add(render);
