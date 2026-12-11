/**
 * 三个原创 GLSL 场景（ShaderToy 兼容的 mainImage 形式，由 ShaderMate 注入内建 uniform）。
 * 代码为本仓库原创实现，参考 ShaderMate 文档的 mainImage 约定。
 */

export interface Scene {
  id: string;
  label: string;
  shader: string;
}

export const scenes: Scene[] = [
  {
    id: "aurora",
    label: "极光织层",
    shader: `
      float ribbon(vec2 uv, float t, float y0, float amp, float freq, float speed) {
        float y = y0 + sin(uv.x * freq + t * speed) * amp
                      + sin(uv.x * freq * 2.3 - t * speed * 0.7) * amp * 0.4;
        float d = uv.y - y;
        return exp(-d * d * 220.0);
      }

      void mainImage(out vec4 fragColor, in vec2 fragCoord) {
        vec2 uv = fragCoord / iResolution.xy;
        vec3 col = vec3(0.03, 0.05, 0.09);

        float t = iTime * 0.6;
        float glow = 0.0;
        glow += ribbon(uv, t, 0.55, 0.10, 5.0, 1.0) * vec3(0.1, 0.9, 0.6).g;
        glow += ribbon(uv, t * 1.2, 0.42, 0.08, 3.5, 0.8) * 0.7;
        glow += ribbon(uv, t * 0.8, 0.30, 0.12, 6.5, 1.3) * 0.5;

        // 鼠标附近轻微提亮，模拟极光对观测位置的反应
        vec2 m = iMouse.xy / iResolution.xy;
        float md = exp(-distance(uv, m) * 6.0) * step(0.001, iMouse.z);
        col += vec3(0.05, 0.45, 0.30) * glow;
        col += vec3(0.10, 0.25, 0.35) * md * glow;

        // 底部地平线渐变
        col += vec3(0.04, 0.07, 0.05) * (1.0 - uv.y);
        fragColor = vec4(col, 1.0);
      }
    `,
  },
  {
    id: "orb",
    label: "脉动核心",
    shader: `
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
                   mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
      }

      void mainImage(out vec4 fragColor, in vec2 fragCoord) {
        vec2 uv = (fragCoord - 0.5 * iResolution.xy) / iResolution.y;
        vec2 m = (iMouse.xy - 0.5 * iResolution.xy) / iResolution.y;
        vec2 c = mix(vec2(0.0), m * 0.5, step(0.001, iMouse.z));

        float d = length(uv - c);
        float t = iTime;

        // 核心球体：噪声扰动的等值面
        float n = noise(uv * 6.0 + t * 0.8) * 0.15 + noise(uv * 12.0 - t * 0.5) * 0.08;
        float body = smoothstep(0.42 + n, 0.30 + n, d);

        // 外围脉动光环
        float ring = sin(d * 24.0 - t * 3.0) * 0.5 + 0.5;
        ring *= smoothstep(0.75, 0.35, d) * smoothstep(0.18, 0.35, d);

        vec3 col = vec3(0.04, 0.04, 0.07);
        col += mix(vec3(1.0, 0.45, 0.15), vec3(1.0, 0.85, 0.4), body) * body;
        col += vec3(0.9, 0.3, 0.5) * ring * 0.25;
        col += vec3(0.6, 0.2, 0.1) * exp(-d * 5.0) * 0.4;
        fragColor = vec4(col, 1.0);
      }
    `,
  },
  {
    id: "starfield",
    label: "星尘跃迁",
    shader: `
      float hash(vec3 p) {
        return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453);
      }

      void mainImage(out vec4 fragColor, in vec2 fragCoord) {
        vec2 uv = (fragCoord - 0.5 * iResolution.xy) / iResolution.y;
        vec2 m = iMouse.xy / iResolution.xy - 0.5;
        vec2 dir = uv - m * 0.3;

        vec3 col = vec3(0.02, 0.02, 0.045);
        float warp = 0.0;

        // 三层视差星层：每格一颗星，沿视线方向把亮点拉成跃迁条纹
        for (int layer = 0; layer < 3; layer++) {
          float depth = 0.35 + float(layer) * 0.3;
          float z = fract(iTime * 0.12 * depth + float(layer) * 0.37);
          vec2 p = dir / max(z * z * depth, 0.02) * 3.0;
          vec2 cell = floor(p);
          vec2 f = fract(p);
          // 星点固定在格内随机位置，随 z 增大向外拉伸成条纹
          vec2 starPos = vec2(hash(vec3(cell, float(layer))), hash(vec3(cell, float(layer) + 7.0)));
          float d = length((f - starPos) * vec2(1.0, 1.0 + z * 6.0));
          float star = smoothstep(0.12, 0.0, d) * step(0.8, hash(vec3(cell, float(layer) + 13.0)));
          warp += star * smoothstep(0.0, 0.25, z) / depth;
        }

        vec2 c = uv - m * 0.3;
        float vig = exp(-dot(c, c) * 2.5);
        float tint = hash(vec3(floor(dir * 24.0), 3.0));
        col += mix(vec3(0.55, 0.75, 1.0), vec3(1.0, 0.85, 0.6), tint) * warp * vig * 1.6;
        fragColor = vec4(col, 1.0);
      }
    `,
  },
];
