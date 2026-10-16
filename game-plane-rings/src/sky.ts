import * as THREE from "three";

/** 渐变天空 + 太阳光晕（球体内侧渲染） */
export function createSky(): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(380, 40, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uSun: { value: new THREE.Vector3(0.45, 0.22, -0.65).normalize() },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uSun;
        varying vec3 vWorld;
        void main() {
          vec3 dir = normalize(vWorld);
          float h = dir.y * 0.5 + 0.5;
          vec3 zenith = vec3(0.05, 0.12, 0.35);
          vec3 horizon = vec3(0.95, 0.55, 0.35);
          vec3 col = mix(horizon, zenith, pow(h, 0.65));
          float sun = pow(max(dot(dir, uSun), 0.0), 128.0);
          float sunDisk = pow(max(dot(dir, uSun), 0.0), 512.0);
          col += vec3(1.0, 0.85, 0.6) * (sun * 0.35 + sunDisk * 0.9);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    }),
  );
  return mesh;
}
