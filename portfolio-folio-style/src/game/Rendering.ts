import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { View } from "./View";
import type { World } from "./World";

export class Rendering {
  readonly renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.92;

    this.composer = new EffectComposer(this.renderer);
  }

  setupPipeline(view: View, world: World) {
    this.composer.dispose();
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(world.scene, view.camera));
    const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.25, 0.4, 0.9);
    bloom.threshold = 0.92;
    bloom.strength = 0.18;
    this.composer.addPass(bloom);
    this.composer.addPass(new OutputPass());
  }

  render() {
    this.composer.render();
  }

  resize() {
    this.renderer.setSize(innerWidth, innerHeight);
    this.composer.setSize(innerWidth, innerHeight);
  }
}
