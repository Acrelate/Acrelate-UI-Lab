/**
 * 对齐 three.js 官方示例 webgl_points_waves（参数 / 着色器 / 鼠标视差）
 * https://threejs.org/examples/#webgl_points_waves
 */
import * as THREE from "three";

const SEPARATION = 100;
const AMOUNTX = 50;
const AMOUNTY = 50;

let mouseX = 0;
let mouseY = 0;
const windowHalfX = () => window.innerWidth / 2;
const windowHalfY = () => window.innerHeight / 2;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
document.body.style.margin = "0";
document.body.style.background = "#000";
document.body.style.touchAction = "none";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  1,
  10000,
);
camera.position.z = 1000;

const numParticles = AMOUNTX * AMOUNTY;
const positions = new Float32Array(numParticles * 3);
const scales = new Float32Array(numParticles);

let i = 0;
let j = 0;
for (let ix = 0; ix < AMOUNTX; ix++) {
  for (let iy = 0; iy < AMOUNTY; iy++) {
    positions[i] = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2;
    positions[i + 1] = 0;
    positions[i + 2] = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2;
    scales[j] = 1;
    i += 3;
    j++;
  }
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
geometry.setAttribute("scale", new THREE.BufferAttribute(scales, 1));

const material = new THREE.ShaderMaterial({
  uniforms: {
    color: { value: new THREE.Color(0xffffff) },
  },
  vertexShader: `
    attribute float scale;
    void main() {
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = scale * (300.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform vec3 color;
    void main() {
      if (length(gl_PointCoord - vec2(0.5)) > 0.475) discard;
      gl_FragColor = vec4(color, 1.0);
    }
  `,
});

const particles = new THREE.Points(geometry, material);
scene.add(particles);

document.body.addEventListener("pointermove", (event) => {
  if (event.isPrimary === false) return;
  mouseX = event.clientX - windowHalfX();
  mouseY = event.clientY - windowHalfY();
});

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

let count = 0;

function animate() {
  requestAnimationFrame(animate);

  camera.position.x += (mouseX - camera.position.x) * 0.05;
  camera.position.y += (-mouseY - camera.position.y) * 0.05;
  camera.lookAt(scene.position);

  const pos = geometry.attributes.position.array as Float32Array;
  const scl = geometry.attributes.scale.array as Float32Array;

  let pi = 0;
  let pj = 0;
  for (let ix = 0; ix < AMOUNTX; ix++) {
    for (let iy = 0; iy < AMOUNTY; iy++) {
      pos[pi + 1] =
        Math.sin((ix + count) * 0.3) * 50 + Math.sin((iy + count) * 0.5) * 50;
      scl[pj] =
        (Math.sin((ix + count) * 0.3) + 1) * 20 + (Math.sin((iy + count) * 0.5) + 1) * 20;
      pi += 3;
      pj++;
    }
  }
  geometry.attributes.position.needsUpdate = true;
  geometry.attributes.scale.needsUpdate = true;

  renderer.render(scene, camera);
  count += 0.1;
}

animate();
