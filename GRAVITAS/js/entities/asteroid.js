import { CelestialBody } from "./celestialBody.js";

export class Asteroid extends CelestialBody {
  constructor(options = {}) {
    super({
      mass: 50,
      radius: 7,
      color: "#87909a",
      outlineColor: "#ced8e5",
      outlineWidth: 1,
      ...options,
      type: "asteroid",
    });
  }
}
