import { Asteroid } from "./asteroid.js";

export class Player extends Asteroid {
  constructor(options = {}) {
    super({
      mass: 100,
      radius: 10,
      color: "#f4f8ff",
      outlineColor: "#72a8ff",
      outlineWidth: 1.5,
      ...options,
    });

    this.type = "player";
    this.name = options.name ?? "Player asteroid";
    this.isPlayer = true;
  }
}
