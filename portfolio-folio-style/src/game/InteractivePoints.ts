import * as THREE from "three";
import { portfolioPoints, type PortfolioPoint } from "../data/points";
import type { PlayerVehicle } from "./PlayerVehicle";

export class InteractivePoints {
  readonly group = new THREE.Group();
  private readonly items: Array<{ data: PortfolioPoint; mesh: THREE.Mesh; pulse: number }> = [];

  constructor(private onOpen: (p: PortfolioPoint) => void) {
    for (const p of portfolioPoints) {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(1.1, 0.12, 12, 32),
        new THREE.MeshStandardMaterial({
          color: p.color,
          emissive: new THREE.Color(p.color),
          emissiveIntensity: 0.45,
          roughness: 0.35,
          metalness: 0.4,
        }),
      );
      mesh.position.set(p.position[0], p.position[1] + 1.4, p.position[2]);
      mesh.castShadow = true;
      this.group.add(mesh);
      this.items.push({ data: p, mesh, pulse: Math.random() * Math.PI * 2 });
    }
  }

  update(dt: number, player: PlayerVehicle, interact: boolean) {
    for (const item of this.items) {
      item.pulse += dt * 2.2;
      item.mesh.rotation.x += dt * 0.6;
      item.mesh.rotation.y += dt * 0.9;
      const s = 1 + Math.sin(item.pulse) * 0.06;
      item.mesh.scale.setScalar(s);
      const em = item.mesh.material as THREE.MeshStandardMaterial;
      em.emissiveIntensity = 0.35 + Math.sin(item.pulse) * 0.2;

      const dx = player.position.x - item.mesh.position.x;
      const dz = player.position.z - item.mesh.position.z;
      const near = dx * dx + dz * dz < 7 * 7;
      if (near && interact) this.onOpen(item.data);
    }
  }
}
