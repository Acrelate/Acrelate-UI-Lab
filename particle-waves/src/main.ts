import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const SEPARATION = 0.22;
const AMOUNTX = 80;
const AMOUNTY = 60;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x05070d, 0.035);

const camera = new THREE.PerspectiveCamera(
  55,
  window.innerWidth / window.innerHeight,
  1,
  1000,
);
camera.position.set(0, 18, 32);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.48;

const count = AMOUNTX * AMOUNTY;
const positions = new Float32Array(count * 3);
const scales = new Float32Array(count);

let i = 0;
for (let ix = 0; ix < AMOUNTX; ix++) {
  for (let iy = 0; iy < AMOUNTY; iy++) {
    positions[i] = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2;
    positions[i + 1] = 0;
    positions[i + 2] = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2;
    scales[i / 3] = 1;
    i += 3;
  }
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
geometry.setAttribute("scale", new THREE.BufferAttribute(scales, 1));

const material = new THREE.ShaderMaterial({
  uniforms: {
    color: { value: new THREE.Color(0x5eead4) },
  },
  vertexShader: `
    attribute float scale;
    void main() {
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = scale * (260.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform vec3 color;
    void main() {
      vec2 c = gl_PointCoord - vec2(0.5);
      float d = dot(c, c);
      if (d > 0.25) discard;
      float a = smoothstep(0.25, 0.0, d);
      gl_FragColor = vec4(color, a);
    }
  `,
  transparent: true,
});

const points = new THREE.Points(geometry, material);
scene.add(points);

const clock = new THREE.Clock();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  const pos = geometry.attributes.position.array as Float32Array;
  const scl = geometry.attributes.scale.array as Float32Array;

  let p = 0;
  for (let ix = 0; ix < AMOUNTX; ix++) {
    for (let iy = 0; iy < AMOUNTY; iy++) {
      pos[p + 1] =
        Math.sin((ix + t) * 0.35) * 1.4 + Math.sin((iy + t) * 0.55) * 1.4;
      scl[p / 3] =
        (Math.sin((ix + t) * 0.35) + 1) * 2.2 +
        (Math.sin((iy + t) * 0.55) + 1) * 2.2;
      p += 3;
    }
  }
  geometry.attributes.position.needsUpdate = true;
  geometry.attributes.scale.needsUpdate = true;

  controls.update();
  renderer.render(scene, camera);
}
animate();
