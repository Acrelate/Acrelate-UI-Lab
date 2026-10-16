import * as THREE from "three";

export type Avatar = {
  root: THREE.Group;
  ring: THREE.Mesh;
};

export function createAvatar(accent: number, scale = 1): Avatar {
  const root = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.35 * scale, 0.9 * scale, 6, 12),
    new THREE.MeshStandardMaterial({
      color: 0x14141c,
      metalness: 0.65,
      roughness: 0.45,
    }),
  );
  body.position.y = 1.05 * scale;
  body.castShadow = true;
  root.add(body);

  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.55 * scale, 0.18 * scale, 0.28 * scale),
    new THREE.MeshStandardMaterial({
      color: accent,
      emissive: new THREE.Color(accent),
      emissiveIntensity: 2.5,
      toneMapped: false,
    }),
  );
  visor.position.set(0, 1.45 * scale, 0.22 * scale);
  root.add(visor);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.55 * scale, 0.03 * scale, 8, 32),
    new THREE.MeshBasicMaterial({ color: accent, toneMapped: false }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.06 * scale;
  root.add(ring);

  return { root, ring };
}

export type ThirdPersonController = {
  avatar: Avatar;
  position: THREE.Vector3;
  yaw: number;
  pitch: number;
  speed: number;
};

export function createThirdPersonController(accent = 0xff0033): ThirdPersonController {
  const avatar = createAvatar(accent, 1);
  return {
    avatar,
    position: new THREE.Vector3(0, 0, 20),
    yaw: Math.PI,
    pitch: 0.28,
    speed: 5.4,
  };
}

export function updateThirdPerson(
  ctrl: ThirdPersonController,
  dt: number,
  keys: Set<string>,
  pointerLocked: boolean,
  movementX: number,
  movementY: number,
) {
  if (pointerLocked) {
    ctrl.yaw -= movementX * 0.0022;
    ctrl.pitch = THREE.MathUtils.clamp(ctrl.pitch - movementY * 0.002, 0.12, 0.55);
  }

  const forward = new THREE.Vector3(Math.sin(ctrl.yaw), 0, Math.cos(ctrl.yaw));
  const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

  let move = new THREE.Vector3();
  if (keys.has("KeyW") || keys.has("ArrowUp")) move.add(forward);
  if (keys.has("KeyS") || keys.has("ArrowDown")) move.sub(forward);
  if (keys.has("KeyA")) move.sub(right);
  if (keys.has("KeyD")) move.add(right);

  if (move.lengthSq() > 0) {
    move.normalize().multiplyScalar(ctrl.speed * dt);
    ctrl.position.add(move);
    ctrl.avatar.root.rotation.y = Math.atan2(move.x, move.z);
  }

  ctrl.avatar.root.position.copy(ctrl.position);
  ctrl.avatar.ring.rotation.z += dt * 1.6;
}

export function placeThirdPersonCamera(
  camera: THREE.PerspectiveCamera,
  ctrl: ThirdPersonController,
  lookY = 1.45,
) {
  const dist = 6.2;
  const cp = Math.cos(ctrl.pitch);
  const offset = new THREE.Vector3(
    Math.sin(ctrl.yaw) * dist * cp,
    2.1 + Math.sin(ctrl.pitch) * dist,
    Math.cos(ctrl.yaw) * dist * cp,
  );
  camera.position.copy(ctrl.position).add(offset);
  camera.lookAt(ctrl.position.x, ctrl.position.y + lookY, ctrl.position.z);
}

export type VisitorAgent = {
  avatar: Avatar;
  angle: number;
  radius: number;
  speed: number;
  height: number;
};

const VISITOR_COLORS = [0x00e5ff, 0xff00aa, 0x44ff88, 0xffaa00, 0x6688ff, 0xff6688];

export function createVisitors(scene: THREE.Scene, count = 6): VisitorAgent[] {
  const agents: VisitorAgent[] = [];
  for (let i = 0; i < count; i++) {
    const avatar = createAvatar(VISITOR_COLORS[i % VISITOR_COLORS.length], 0.92);
    scene.add(avatar.root);
    agents.push({
      avatar,
      angle: (i / count) * Math.PI * 2,
      radius: 7.5 + (i % 3) * 1.8,
      speed: 0.12 + (i % 4) * 0.04,
      height: 0,
    });
  }
  return agents;
}

export function updateVisitors(agents: VisitorAgent[], t: number) {
  for (const a of agents) {
    const ang = a.angle + t * a.speed;
    a.avatar.root.position.set(Math.cos(ang) * a.radius, 0, Math.sin(ang) * a.radius);
    a.avatar.root.rotation.y = ang + Math.PI / 2;
    a.avatar.ring.rotation.z = t * 2;
  }
}
