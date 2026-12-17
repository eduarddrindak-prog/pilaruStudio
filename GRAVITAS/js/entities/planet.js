import { CelestialBody } from "./celestialBody.js";

export class Planet extends CelestialBody {
  constructor(options = {}) {
    super({
      mass: 50000,
      radius: 40,
      color: "#4e86d9",
      outlineColor: "#b9d6ff",
      outlineWidth: 2,
      ...options,
      type: "planet",
    });
  }
}
