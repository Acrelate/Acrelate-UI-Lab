import gsap from "gsap";

export class Intro {
  private readonly el: HTMLElement;
  private readonly bar: HTMLElement;
  private readonly btn: HTMLButtonElement;
  private ready = false;

  constructor(onEnter: () => void) {
    this.el = document.getElementById("intro")!;
    this.bar = document.getElementById("intro-progress")!;
    this.btn = document.getElementById("intro-enter") as HTMLButtonElement;

    gsap.fromTo(this.bar, { width: "0%" }, { width: "100%", duration: 2.2, ease: "power2.inOut" });
    gsap.delayedCall(2.3, () => {
      this.ready = true;
      this.btn.disabled = false;
      this.btn.textContent = "进入世界";
    });

    this.btn.addEventListener("click", () => {
      if (!this.ready) return;
      gsap.to(this.el, {
        opacity: 0,
        duration: 0.55,
        ease: "power2.inOut",
        onComplete: () => {
          this.el.classList.add("hidden");
          document.getElementById("hud")?.classList.remove("hidden");
          onEnter();
        },
      });
    });
  }
}
