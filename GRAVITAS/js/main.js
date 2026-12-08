import { Game } from "./game.js";
import { Renderer } from "./renderer.js";
import { KeyboardInput } from "./input/keyboard.js";

const canvas = document.querySelector("#game-canvas");
const debugPanel = document.querySelector("#debug-panel");

if (!(canvas instanceof HTMLCanvasElement)) {
  throw new Error("GRAVITAS could not find the game canvas.");
}

const renderer = new Renderer(canvas);
const input = new KeyboardInput();
const game = new Game(renderer, input);

window.addEventListener("resize", () => renderer.resize());
window.addEventListener("beforeunload", () => {
  game.stop();
  input.detach();
});

game.attachTestingControls(canvas);
input.attach();
game.setDebugElement(debugPanel);
game.start();
