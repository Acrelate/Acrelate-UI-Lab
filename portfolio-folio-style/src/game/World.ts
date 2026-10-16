import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function heightAt(x: number, z: number) {
  return Math.sin(x * 0.08) * 0.4 + Math.cos(z * 0.07) * 0.35;
}

function createSkyDome(): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.SphereGeometry(120, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color(0x4a90d9) },
        uHorizon: { value: new THREE.Color(0xb8d4f0) },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
          gl_FragColor = vec4(mix(uHorizon, uTop, pow(h, 0.75)), 1.0);
        }
      `,
    }),
  );
}

export class World {
  readonly scene: THREE.Scene;
  readonly ground: THREE.Mesh;

  constructor(renderer: THREE.WebGLRenderer) {
    this.scene = new THREE.Scene();
    this.scene.add(createSkyDome());
    this.scene.fog = new THREE.Fog(0xb8d4f0, 48, 130);

    const pmrem = new THREE.PMREMGenerator(renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.028).texture;

    const geo = new THREE.PlaneGeometry(80, 80, 64, 64);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, heightAt(x, z));
    }
    geo.computeVertexNormals();

    this.ground = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({
        color: 0x3d8f4a,
        roughness: 0.88,
        metalness: 0.02,
        flatShading: true,
      }),
    );
    this.ground.receiveShadow = true;
    this.scene.add(this.ground);

    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(4, 50),
      new THREE.MeshStandardMaterial({ color: 0x444444, roughness: 0.88 }),
    );
    road.rotation.x = -Math.PI / 2;
    road.position.y = 0.03;
    road.receiveShadow = true;
    this.scene.add(road);

    const treeMat = new THREE.MeshStandardMaterial({ color: 0x25663f, roughness: 0.9, flatShading: true });
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3528, roughness: 0.95, flatShading: true });
    for (let i = 0; i < 40; i++) {
      const x = (Math.random() - 0.5) * 70;
      const z = (Math.random() - 0.5) * 70;
      if (Math.abs(x) < 5) continue;
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 1.2, 6), trunkMat);
      trunk.position.y = 0.6;
      trunk.castShadow = true;
      const crown = new THREE.Mesh(new THREE.ConeGeometry(0.9 + Math.random() * 0.4, 2.2, 7), treeMat);
      crown.position.y = 2;
      crown.castShadow = true;
      g.add(trunk, crown);
      g.position.set(x, heightAt(x, z), z);
      g.rotation.y = Math.random() * Math.PI;
      this.scene.add(g);
    }

    const hemi = new THREE.HemisphereLight(0xdce8ff, 0x2a4a32, 0.42);
    const sun = new THREE.DirectionalLight(0xfff4e6, 1.05);
    sun.position.set(18, 28, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0002;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 80;
    const s = 28;
    sun.shadow.camera.left = -s;
    sun.shadow.camera.right = s;
    sun.shadow.camera.top = s;
    sun.shadow.camera.bottom = -s;
    this.scene.add(hemi, sun);
  }

  sampleY(x: number, z: number) {
    return heightAt(x, z);
  }
}
