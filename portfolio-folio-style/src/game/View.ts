import * as THREE from "three";
import CameraControls from "camera-controls";
import type { PlayerVehicle } from "./PlayerVehicle";

CameraControls.install({ THREE });

export class View {
  readonly camera: THREE.PerspectiveCamera;
  readonly controls: CameraControls;
  private readonly offset = new THREE.Vector3(0, 3.2, 7.5);
  private readonly lookAt = new THREE.Vector3();
  private readonly smoothPos = new THREE.Vector3();

  constructor(canvas: HTMLCanvasElement, player: PlayerVehicle) {
    this.camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 200);
    this.smoothPos.copy(player.position).add(this.offset);
    this.camera.position.copy(this.smoothPos);
    this.controls = new CameraControls(this.camera, canvas);
    this.controls.smoothTime = 0.25;
    this.controls.minDistance = 4;
    this.controls.maxDistance = 14;
    this.controls.maxPolarAngle = Math.PI * 0.48;
    this.controls.minPolarAngle = Math.PI * 0.15;
  }

  update(dt: number, player: PlayerVehicle) {
    this.lookAt.copy(player.position);
    this.lookAt.y += 0.6;
    const desired = player.position.clone();
    this.offset.set(0, 3.2, 7.5).applyAxisAngle(new THREE.Vector3(0, 1, 0), player.root.rotation.y);
    desired.add(this.offset);
    this.smoothPos.lerp(desired, 1 - Math.exp(-4 * dt));
    this.controls.setLookAt(
      this.smoothPos.x,
      this.smoothPos.y,
      this.smoothPos.z,
      this.lookAt.x,
      this.lookAt.y,
      this.lookAt.z,
      true,
    );
    this.controls.update(dt);
  }

  resize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }
}
