import * as THREE from "three";
import gsap from "gsap";
import type { WorkItem } from "./data";

const W = 1024;
const H = 576;

export class ProjectBillboard {
  readonly mesh: THREE.Mesh;
  private texture: THREE.CanvasTexture;
  private ctx: CanvasRenderingContext2D;
  private canvas: HTMLCanvasElement;
  private index = 0;
  private scanPhase = 0;
  glitch = 0;
  private videoPhase = 0;

  constructor(private works: WorkItem[]) {
    this.canvas = document.createElement("canvas");
    this.canvas.width = W;
    this.canvas.height = H;
    const ctx = this.canvas.getContext("2d");
    if (!ctx) throw new Error("2d context unavailable");
    this.ctx = ctx;

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.minFilter = THREE.LinearFilter;

    const mat = new THREE.MeshBasicMaterial({
      map: this.texture,
      toneMapped: false,
    });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(13, 7.3125), mat);
    this.redraw();
  }

  get current(): WorkItem {
    return this.works[this.index];
  }

  next() {
    this.index = (this.index + 1) % this.works.length;
    this.transitionSlide();
  }

  prev() {
    this.index = (this.index - 1 + this.works.length) % this.works.length;
    this.transitionSlide();
  }

  private transitionSlide() {
    this.glitch = 1;
    this.redraw();
    gsap.to(this, {
      glitch: 0,
      duration: 0.5,
      ease: "power2.out",
    });
  }

  /** 每帧叠加扫描线 / 噪点，模拟原站大屏视频质感 */
  tick(dt: number) {
    this.scanPhase += dt;
    this.videoPhase += dt;
    this.redraw();
  }

  private redraw() {
    const w = this.works[this.index];
    const ctx = this.ctx;
    const g = this.glitch;

    ctx.save();
    if (g > 0.02) {
      ctx.translate((Math.random() - 0.5) * g * 28, (Math.random() - 0.5) * g * 16);
    }

    ctx.fillStyle = "#0c0c10";
    ctx.fillRect(0, 0, W, H);

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#1a1a22");
    grad.addColorStop(1, w.accent + "44");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    this.drawVideoBands(ctx, w.accent);

    ctx.strokeStyle = "#ff0033";
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    ctx.fillStyle = "#ff0033";
    ctx.font = "600 28px Segoe UI, system-ui, sans-serif";
    ctx.fillText("▶ LIVE REEL · " + w.tag, 48, 72);

    ctx.fillStyle = "#f2f2f2";
    ctx.font = "700 72px Segoe UI, system-ui, sans-serif";
    ctx.fillText(w.title, 48, 160);

    ctx.fillStyle = "#b8b8c0";
    ctx.font = "400 32px Segoe UI, system-ui, sans-serif";
    wrapText(ctx, w.summary, 48, 240, W - 96, 42);

    ctx.fillStyle = "#666";
    ctx.font = "500 24px Segoe UI, monospace";
    ctx.fillText(w.stack.join(" · "), 48, H - 80);

    ctx.fillStyle = "#ff0033";
    ctx.font = "600 22px Segoe UI, sans-serif";
    const pager = `${this.index + 1} / ${this.works.length}  ·  E / ← →`;
    ctx.fillText(pager, W - 48 - ctx.measureText(pager).width, H - 48);

    ctx.restore();

    ctx.fillStyle = "rgba(255,0,51,0.06)";
    for (let y = 0; y < H; y += 4) {
      ctx.fillRect(0, y, W, 2);
    }

    const scanY = ((this.scanPhase * 120) % (H + 80)) - 40;
    ctx.fillStyle = "rgba(0,229,255,0.12)";
    ctx.fillRect(0, scanY, W, 6);

    this.texture.needsUpdate = true;
  }

  private drawVideoBands(ctx: CanvasRenderingContext2D, accent: string) {
    const t = this.videoPhase;
    for (let i = 0; i < 6; i++) {
      const y = 180 + i * 52 + Math.sin(t * 2 + i) * 8;
      ctx.fillStyle = accent + "22";
      ctx.fillRect(48, y, W - 96, 38);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(48 + ((t * 40 + i * 70) % (W - 140)), y + 8, 90, 22);
    }
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split("");
  let line = "";
  let cy = y;
  for (let i = 0; i < words.length; i++) {
    const test = line + words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = words[i];
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, cy);
}
