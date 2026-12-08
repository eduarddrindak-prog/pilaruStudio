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
    this.acceleration = options.acceleration ?? 180;
    this.maxSpeed = options.maxSpeed ?? 300;

    if (!Number.isFinite(this.acceleration) || this.acceleration <= 0) {
      throw new TypeError("Player acceleration must be a positive finite number.");
    }

    if (!Number.isFinite(this.maxSpeed) || this.maxSpeed <= 0) {
      throw new TypeError("Player maxSpeed must be a positive finite number.");
    }
  }
}
