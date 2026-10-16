import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/** 与云栖小筑同类的 PBR 基线：ACES + sRGB + RoomEnvironment */
export function createQualityRenderer(parent: HTMLElement = document.body) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  parent.appendChild(renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  let envTexture: THREE.Texture | null = null;

  function applyRoomEnvironment(scene: THREE.Scene, intensity = 0.04) {
    if (envTexture) envTexture.dispose();
    envTexture = pmrem.fromScene(new RoomEnvironment(), intensity).texture;
    scene.environment = envTexture;
  }

  function dispose() {
    envTexture?.dispose();
    pmrem.dispose();
    renderer.dispose();
  }

  return { renderer, pmrem, applyRoomEnvironment, dispose };
}

export function resizeRenderer(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  width = window.innerWidth,
  height = window.innerHeight,
) {
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}
