export class Inputs {
  readonly keys = new Set<string>();
  interact = false;

  constructor() {
    addEventListener("keydown", (e) => {
      this.keys.add(e.code);
      if (e.code === "KeyE") this.interact = true;
    });
    addEventListener("keyup", (e) => this.keys.delete(e.code));
  }

  consumeInteract() {
    const v = this.interact;
    this.interact = false;
    return v;
  }
}
