import * as THREE from "three";
import { CSS2DObject, CSS2DRenderer } from "three/addons/renderers/CSS2DRenderer.js";
import type { PortfolioPoint } from "../data/points";

export class Labels {
  readonly renderer: CSS2DRenderer;

  constructor(container: HTMLElement) {
    this.renderer = new CSS2DRenderer();
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.domElement.style.position = "absolute";
    this.renderer.domElement.style.inset = "0";
    this.renderer.domElement.style.pointerEvents = "none";
    container.appendChild(this.renderer.domElement);
  }

  attach(scene: THREE.Scene, point: PortfolioPoint) {
    const el = document.createElement("div");
    el.className = "poi-label";
    el.innerHTML = `<strong>${point.title}</strong><span>E</span>`;
    const obj = new CSS2DObject(el);
    obj.position.set(point.position[0], point.position[1] + 2.6, point.position[2]);
    scene.add(obj);
  }

  render(scene: THREE.Scene, camera: THREE.Camera) {
    this.renderer.render(scene, camera);
  }

  resize() {
    this.renderer.setSize(innerWidth, innerHeight);
  }
}
