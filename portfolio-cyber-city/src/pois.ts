import * as THREE from "three";
import { pois, type PoiDef } from "./data";

export type PoiMarker = {
  def: PoiDef;
  beacon: THREE.Mesh;
  label: THREE.Sprite;
};

export function createPoiMarkers(scene: THREE.Scene): PoiMarker[] {
  const markers: PoiMarker[] = [];

  for (const def of pois) {
    const group = new THREE.Group();
    group.position.set(def.x, 0, def.z);
    scene.add(group);

    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.35, 5, 8),
      new THREE.MeshStandardMaterial({
        color: 0x181820,
        metalness: 0.85,
        roughness: 0.35,
        emissive: new THREE.Color(def.color),
        emissiveIntensity: 0.35,
      }),
    );
    pillar.position.y = 2.5;
    group.add(pillar);

    const beacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshStandardMaterial({
        color: def.color,
        emissive: new THREE.Color(def.color),
        emissiveIntensity: 3,
        toneMapped: false,
      }),
    );
    beacon.position.y = 5.4;
    group.add(beacon);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.2, 0.04, 8, 32),
      new THREE.MeshBasicMaterial({ color: def.color, toneMapped: false }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.05;
    group.add(ring);

    const label = makeLabelSprite(def.label);
    label.position.y = 6.4;
    group.add(label);

    markers.push({ def, beacon, label });
  }

  return markers;
}

function makeLabelSprite(text: string): THREE.Sprite {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "rgba(5,5,8,0.72)";
  ctx.fillRect(24, 28, 464, 72);
  ctx.strokeStyle = "#ff0033";
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 32, 456, 64);
  ctx.fillStyle = "#f0f0f4";
  ctx.font = "600 42px Segoe UI, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(text, 256, 82);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(4.5, 1.15, 1);
  return sprite;
}

export function nearestPoi(
  x: number,
  z: number,
  radiusSq = 36,
): PoiDef | null {
  let best: PoiDef | null = null;
  let bestD = radiusSq;
  for (const p of pois) {
    const dx = x - p.x;
    const dz = z - p.z;
    const d = dx * dx + dz * dz;
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  return best;
}

export function poiByPanel(panel: PoiDef["panel"]): PoiDef {
  return pois.find((p) => p.panel === panel) ?? pois[0];
}

export function animatePoiBeacons(markers: PoiMarker[], t: number, activeId: string | null) {
  for (const m of markers) {
    const pulse = 1 + Math.sin(t * 3 + m.def.x) * 0.12;
    m.beacon.scale.setScalar(m.def.id === activeId ? pulse * 1.25 : pulse);
    m.label.material.opacity = m.def.id === activeId ? 1 : 0.75;
  }
}
