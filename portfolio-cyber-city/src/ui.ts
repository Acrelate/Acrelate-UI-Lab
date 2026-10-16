import gsap from "gsap";
import * as THREE from "three";
import type { PoiDef } from "./data";

export function playEnterTransition(
  gate: HTMLElement,
  hud: HTMLElement,
  sidePanel: HTMLElement,
  onMid: () => void,
) {
  const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
  tl.to(gate, { opacity: 0, duration: 0.65, pointerEvents: "none" })
    .add(onMid, "-=0.35")
    .fromTo(
      hud,
      { y: -24, opacity: 0, xPercent: -50 },
      { y: 0, opacity: 1, xPercent: -50, duration: 0.55 },
      "-=0.2",
    )
    .fromTo(
      sidePanel,
      { x: 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.55 },
      "<",
    )
    .set(gate, { display: "none" });
}

export function animateSidePanel(sidePanel: HTMLElement) {
  gsap.fromTo(sidePanel, { opacity: 0.4, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
}

export function flyPlayerToPoi(
  position: THREE.Vector3,
  target: PoiDef,
  onComplete?: () => void,
): gsap.core.Tween {
  return gsap.to(position, {
    x: target.x,
    z: target.z,
    duration: 1.85,
    ease: "power2.inOut",
    onComplete,
  });
}
