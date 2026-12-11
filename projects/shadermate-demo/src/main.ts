import { createShader } from "shadermate";
import type { ShaderInstance } from "shadermate";
import { scenes } from "./shaders";
import "./styles.css";

const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(".scene-btn"));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// 每个场景一个独立画布与实例，切换时仅做可见性与播放状态变化
const instances = new Map<string, { canvas: HTMLCanvasElement; sm: ShaderInstance }>();

for (const scene of scenes) {
  const canvas = document.querySelector<HTMLCanvasElement>(`#canvas-${scene.id}`)!;
  const sm = createShader({ canvas, shader: scene.shader });
  if (reducedMotion.matches) {
    // 渲染一帧后静止，尊重系统的减少动态偏好
    sm.pause();
  }
  instances.set(scene.id, { canvas, sm });
}

function activate(sceneId: string) {
  const target = scenes.find((s) => s.id === sceneId) ?? scenes[0]!;
  for (const btn of buttons) {
    btn.classList.toggle("is-active", btn.dataset.scene === target.id);
  }
  for (const scene of scenes) {
    const item = instances.get(scene.id)!;
    const visible = scene.id === target.id;
    item.canvas.classList.toggle("is-active", visible);
    if (reducedMotion.matches) {
      if (visible) item.sm.render();
    } else if (visible) {
      item.sm.play();
    } else {
      item.sm.pause();
    }
  }
}

for (const btn of buttons) {
  btn.addEventListener("click", () => activate(btn.dataset.scene ?? scenes[0]!.id));
}

reducedMotion.addEventListener("change", (event) => {
  for (const { sm } of instances.values()) {
    if (event.matches) sm.pause();
    else sm.play();
  }
});

document.addEventListener("visibilitychange", () => {
  if (reducedMotion.matches) return;
  for (const [id, { sm }] of instances) {
    const active = id === scenes.find((s) => s.id === getActive())?.id;
    if (document.hidden) sm.pause();
    else if (active) sm.play();
  }
});

function getActive(): string {
  return buttons.find((b) => b.classList.contains("is-active"))?.dataset.scene ?? scenes[0]!.id;
}

activate(scenes[0]!.id);
