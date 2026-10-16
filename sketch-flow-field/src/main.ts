/**
 * 创意 sketch：流场粒子（ykob/sketch-threejs 一类实验的 WebGL 缩小版）
 */
import * as THREE from "three";

const COUNT = 16000;

const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050508);
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 200);
camera.position.set(0, 0, 18);

const positions = new Float32Array(COUNT * 3);
const seeds = new Float32Array(COUNT);
for (let i = 0; i < COUNT; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 28;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  seeds[i] = Math.random() * 1000;
}

const geo = new THREE.BufferGeometry();
geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

const mat = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  },
  vertexShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    attribute float aSeed;
    varying float vHue;
    void main() {
      vec3 p = position;
      float t = uTime * 0.35 + aSeed;
      float angle = sin(p.x * 0.35 + t) * 2.8 + cos(p.y * 0.28 - t * 0.7) * 2.2;
      angle += uMouse.x * 0.8;
      p.x += cos(angle) * 0.08;
      p.y += sin(angle) * 0.08;
      p.z += sin(t + p.x) * 0.04;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_PointSize = 2.2 + sin(aSeed + uTime) * 1.2;
      gl_Position = projectionMatrix * mv;
      vHue = fract(aSeed * 0.01 + uTime * 0.05);
    }
  `,
  fragmentShader: `
    varying float vHue;
    vec3 hsl2rgb(float h) {
      vec3 c = vec3(h, 0.65, 0.55);
      vec3 rgb = clamp(abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
      return c.z + c.y * (rgb - 0.5) * (1.0 - abs(2.0 * c.z - 1.0));
    }
    void main() {
      vec2 c = gl_PointCoord - 0.5;
      if (dot(c, c) > 0.25) discard;
      float a = smoothstep(0.25, 0.0, dot(c, c));
      gl_FragColor = vec4(hsl2rgb(vHue), a * 0.85);
    }
  `,
});

const points = new THREE.Points(geo, mat);
scene.add(points);

const mouse = new THREE.Vector2();
addEventListener("pointermove", (e) => {
  mouse.x = (e.clientX / innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / innerHeight) * 2 + 1;
  (mat.uniforms.uMouse.value as THREE.Vector2).copy(mouse);
});

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  mat.uniforms.uTime.value = clock.getElapsedTime();
  camera.position.x = Math.sin(clock.elapsedTime * 0.12) * 2;
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}
animate();
