import { Game } from "./game/Game";

const canvas = document.querySelector<HTMLCanvasElement>(".js-canvas");
if (!canvas) throw new Error("Missing canvas");
new Game(canvas);
