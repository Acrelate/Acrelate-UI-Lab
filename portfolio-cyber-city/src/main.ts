import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { aboutCopy, works } from "./data";
import { ProjectBillboard } from "./billboard";
import { buildCyberCity, createRain } from "./city";
import {
  createThirdPersonController,
  createVisitors,
  placeThirdPersonCamera,
  updateThirdPerson,
  updateVisitors,
} from "./player";
import {
  animatePoiBeacons,
  createPoiMarkers,
  nearestPoi,
  poiByPanel,
  type PoiMarker,
} from "./pois";
import gsap from "gsap";
import { animateSidePanel, flyPlayerToPoi, playEnterTransition } from "./ui";

const gate = document.getElementById("gate")!;
const enterBtn = document.getElementById("enter-btn") as HTMLButtonElement;
const hud = document.getElementById("hud")!;
const sidePanel = document.getElementById("side-panel")!;
const promptEl = document.getElementById("prompt")!;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050508);
scene.fog = new THREE.FogExp2(0x050508, 0.012);

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 280);

const player = createThirdPersonController(0xff0033);
scene.add(player.avatar.root);

const visitors = createVisitors(scene, 6);

const { group: city, billboardAnchor } = buildCyberCity();
scene.add(city);

const poiMarkers: PoiMarker[] = createPoiMarkers(scene);

const billboard = new ProjectBillboard(works);
billboard.mesh.position.copy(billboardAnchor.position);
billboard.mesh.rotation.y = Math.PI;
scene.add(billboard.mesh);

const rain = createRain();
scene.add(rain);

scene.add(new THREE.AmbientLight(0x223344, 0.35));
const moon = new THREE.DirectionalLight(0xaaccff, 0.55);
moon.position.set(-30, 50, 20);
moon.castShadow = true;
moon.shadow.mapSize.set(1024, 1024);
scene.add(moon);

const plazaLight = new THREE.PointLight(0xff0033, 12, 45, 2);
plazaLight.position.set(0, 8, 0);
scene.add(plazaLight);

const fill = new THREE.PointLight(0x00e5ff, 4, 60, 2);
fill.position.set(-20, 6, 15);
scene.add(fill);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(
  new THREE.Vector2(innerWidth, innerHeight),
  0.75,
  0.45,
  0.2,
);
composer.addPass(bloom);

const keys = new Set<string>();
let activePanel: "explore" | "works" | "about" = "explore";
let entered = false;
let pointerLocked = false;
let movementX = 0;
let movementY = 0;
let flying = false;
let activePoiId: string | null = "hub";

function renderSidePanel() {
  if (activePanel === "explore") {
    sidePanel.innerHTML = `
      <h2>Explore</h2>
      <p>第三人称在广场与访客同屏走动。地标：<strong>PLAZA</strong>、<strong>WORKS ALLEY</strong>、<strong>ABOUT NODE</strong>。</p>
      <p>顶栏切换分区会飞掠到对应 POI；大屏作品：<strong>${billboard.current.title}</strong></p>
    `;
  } else if (activePanel === "works") {
    sidePanel.innerHTML = `
      <h2>Works</h2>
      <ul>${works.map((w) => `<li><strong>${w.title}</strong> — ${w.tag}</li>`).join("")}</ul>
    `;
  } else {
    sidePanel.innerHTML = `<h2>${aboutCopy.title}</h2><p>${aboutCopy.body}</p>`;
  }
  animateSidePanel(sidePanel);
}

renderSidePanel();

function nearBillboard() {
  const p = player.position;
  const b = billboard.mesh.position;
  const dx = p.x - b.x;
  const dz = p.z - b.z;
  return dx * dx + dz * dz < 64;
}

function updatePrompt() {
  if (!entered) return;
  if (nearBillboard()) {
    promptEl.textContent = "按 E 在大屏上切换作品 · ← →";
    promptEl.classList.remove("hidden");
    return;
  }
  const poi = nearestPoi(player.position.x, player.position.z, 49);
  if (poi) {
    activePoiId = poi.id;
    promptEl.textContent = poi.prompt;
    promptEl.classList.remove("hidden");
  } else {
    promptEl.classList.add("hidden");
  }
}

function goToPanel(panel: typeof activePanel) {
  activePanel = panel;
  hud.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-panel") === panel);
  });
  const target = poiByPanel(panel);
  activePoiId = target.id;
  gsap.killTweensOf(player.position);
  flying = true;
  flyPlayerToPoi(player.position, target, () => {
    flying = false;
  });
  renderSidePanel();
}

hud.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const panel = btn.getAttribute("data-panel") as typeof activePanel;
    goToPanel(panel);
  });
});

function requestLock() {
  renderer.domElement.requestPointerLock();
}

function onEnter() {
  playEnterTransition(gate, hud, sidePanel, () => {
    entered = true;
    hud.classList.remove("hidden");
    sidePanel.classList.remove("hidden");
    requestLock();
  });
}

enterBtn.addEventListener("click", onEnter);
renderer.domElement.addEventListener("click", () => {
  if (entered && !pointerLocked) requestLock();
});

document.addEventListener("pointerlockchange", () => {
  pointerLocked = document.pointerLockElement === renderer.domElement;
});

document.addEventListener("mousemove", (e) => {
  if (!pointerLocked) return;
  movementX += e.movementX;
  movementY += e.movementY;
});

addEventListener("keydown", (e) => {
  keys.add(e.code);
  if (!entered || flying) return;

  if (e.code === "KeyE" && nearBillboard()) {
    billboard.next();
    renderSidePanel();
  }
  if (nearBillboard()) {
    if (e.code === "ArrowRight") {
      billboard.next();
      renderSidePanel();
    }
    if (e.code === "ArrowLeft") {
      billboard.prev();
      renderSidePanel();
    }
  }
});
addEventListener("keyup", (e) => keys.delete(e.code));

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
});

const clock = new THREE.Clock();
const rainPos = rain.geometry.getAttribute("position") as THREE.BufferAttribute;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.getElapsedTime();

  const mx = movementX;
  const my = movementY;
  movementX = 0;
  movementY = 0;

  if (entered && !flying) {
    updateThirdPerson(player, dt, keys, pointerLocked, mx, my);
  }
  player.avatar.root.position.copy(player.position);

  placeThirdPersonCamera(camera, player);
  updateVisitors(visitors, t);
  animatePoiBeacons(poiMarkers, t, activePoiId);
  billboard.tick(dt);
  updatePrompt();

  for (let i = 0; i < rainPos.count; i++) {
    let y = rainPos.getY(i) - 28 * dt;
    if (y < 0) y = 40 + Math.random() * 20;
    rainPos.setY(i, y);
  }
  rainPos.needsUpdate = true;

  composer.render();
}

animate();
