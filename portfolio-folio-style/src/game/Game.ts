import type { PortfolioPoint } from "../data/points";
import { Inputs } from "./Inputs";
import { InteractivePoints } from "./InteractivePoints";
import { Intro } from "./Intro";
import { PlayerVehicle } from "./PlayerVehicle";
import { Rendering } from "./Rendering";
import { Ticker } from "./Ticker";
import { View } from "./View";
import { World } from "./World";

export class Game {
  private readonly ticker = new Ticker();
  private readonly inputs = new Inputs();
  private readonly rendering: Rendering;
  private readonly world: World;
  private readonly player = new PlayerVehicle();
  private readonly view: View;
  private readonly points: InteractivePoints;
  private started = false;
  private readonly modal = {
    root: document.getElementById("modal")!,
    title: document.getElementById("modal-title")!,
    body: document.getElementById("modal-body")!,
    close: document.getElementById("modal-close") as HTMLButtonElement,
  };

  constructor(canvas: HTMLCanvasElement) {
    this.rendering = new Rendering(canvas);
    this.world = new World(this.rendering.renderer);
    this.world.scene.add(this.player.root);
    this.view = new View(canvas, this.player);
    this.rendering.setupPipeline(this.view, this.world);
    this.points = new InteractivePoints((p) => this.openModal(p));
    this.world.scene.add(this.points.group);

    this.modal.close.addEventListener("click", () => this.closeModal());
    new Intro(() => {
      this.started = true;
    });

    this.bindLoop();
    addEventListener("resize", () => {
      this.view.resize();
      this.rendering.resize();
    });
  }

  private openModal(p: PortfolioPoint) {
    this.modal.title.textContent = p.title;
    this.modal.body.textContent = p.body;
    this.modal.root.classList.remove("hidden");
  }

  private closeModal() {
    this.modal.root.classList.add("hidden");
  }

  private bindLoop() {
    // folio-2025 readme 步进思想的缩小版
    this.ticker.on(0, () => {});
    this.ticker.on(1, (dt) => {
      if (!this.started) return;
      this.player.update(dt, this.inputs);
      const y = this.world.sampleY(this.player.position.x, this.player.position.z);
      this.player.root.position.y = y;
    });
    this.ticker.on(7, (dt) => {
      if (!this.started) return;
      this.view.update(dt, this.player);
    });
    this.ticker.on(9, (dt) => {
      if (!this.started) return;
      this.points.update(dt, this.player, this.inputs.consumeInteract());
    });
    this.ticker.on(998, () => this.rendering.render());

    const loop = (t: number) => {
      requestAnimationFrame(loop);
      this.ticker.update(t);
    };
    requestAnimationFrame(loop);
  }
}
