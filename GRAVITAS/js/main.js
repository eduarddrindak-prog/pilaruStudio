import { Game } from "./game.js";
import { Renderer } from "./renderer.js";

const canvas = document.querySelector("#game-canvas");
const debugPanel = document.querySelector("#debug-panel");

if (!(canvas instanceof HTMLCanvasElement)) {
  throw new Error("GRAVITAS could not find the game canvas.");
}

const renderer = new Renderer(canvas);
const game = new Game(renderer);

window.addEventListener("resize", () => renderer.resize());
window.addEventListener("beforeunload", () => game.stop());

game.attachTestingControls(canvas);
game.setDebugElement(debugPanel);
game.start();
