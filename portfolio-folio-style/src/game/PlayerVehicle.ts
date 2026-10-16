import * as THREE from "three";
import type { Inputs } from "./Inputs";

export class PlayerVehicle {
  readonly root = new THREE.Group();
  readonly velocity = new THREE.Vector3();
  private readonly tmp = new THREE.Vector3();
  speed = 0;
  readonly maxSpeed = 11;
  readonly accel = 22;
  readonly friction = 10;
  readonly turnSpeed = 2.4;

  constructor() {
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.45, 2),
      new THREE.MeshStandardMaterial({ color: 0xff5533, roughness: 0.35, metalness: 0.15 }),
    );
    body.position.y = 0.35;
    body.castShadow = true;
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.35, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5 }),
    );
    cabin.position.set(0, 0.72, -0.15);
    cabin.castShadow = true;
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
    for (const [x, z] of [
      [-0.45, 0.7],
      [0.45, 0.7],
      [-0.45, -0.7],
      [0.45, -0.7],
    ] as const) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 12), wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(x, 0.22, z);
      this.root.add(w);
    }
    this.root.add(body, cabin);
    this.root.position.set(0, 0, 4);
  }

  update(dt: number, inputs: Inputs) {
    let throttle = 0;
    let steer = 0;
    if (inputs.keys.has("KeyW") || inputs.keys.has("ArrowUp")) throttle += 1;
    if (inputs.keys.has("KeyS") || inputs.keys.has("ArrowDown")) throttle -= 1;
    if (inputs.keys.has("KeyA") || inputs.keys.has("ArrowLeft")) steer += 1;
    if (inputs.keys.has("KeyD") || inputs.keys.has("ArrowRight")) steer -= 1;

    if (Math.abs(this.speed) > 0.4) {
      this.root.rotation.y += steer * this.turnSpeed * dt * Math.sign(this.speed);
    }

    this.speed += throttle * this.accel * dt;
    this.speed -= this.speed * this.friction * dt;
    this.speed = THREE.MathUtils.clamp(this.speed, -this.maxSpeed * 0.45, this.maxSpeed);

    this.tmp.set(0, 0, -1).applyQuaternion(this.root.quaternion).multiplyScalar(this.speed * dt);
    this.root.position.add(this.tmp);
    this.velocity.copy(this.tmp).divideScalar(Math.max(dt, 1e-4));
  }

  get position() {
    return this.root.position;
  }
}
