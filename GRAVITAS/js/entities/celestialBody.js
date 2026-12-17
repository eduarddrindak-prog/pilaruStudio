export const CELESTIAL_BODY_TYPES = new Set([
  "asteroid",
  "planet",
  "player",
]);

let fallbackId = 0;

function createBodyId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  fallbackId += 1;
  return `body-${Date.now().toString(36)}-${fallbackId}`;
}

function assertFiniteNumber(value, property, { positive = false } = {}) {
  if (!Number.isFinite(value) || (positive && value <= 0)) {
    const requirement = positive ? "a positive finite number" : "a finite number";
    throw new TypeError(`${property} must be ${requirement}.`);
  }
}

function assertType(type) {
  if (!CELESTIAL_BODY_TYPES.has(type)) {
    throw new TypeError(`Unsupported celestial body type: ${type}.`);
  }
}

export class CelestialBody {
  constructor({
    id = createBodyId(),
    type = "asteroid",
    name = type,
    x = 0,
    y = 0,
    vx = 0,
    vy = 0,
    mass = 1,
    radius = 1,
    color = "#ffffff",
    outlineColor = null,
    outlineWidth = 1,
  } = {}) {
    if (typeof id !== "string" || id.trim().length === 0) {
      throw new TypeError("id must be a non-empty string.");
    }

    assertType(type);

    if (typeof name !== "string" || name.trim().length === 0) {
      throw new TypeError("name must be a non-empty string.");
    }

    assertFiniteNumber(x, "x");
    assertFiniteNumber(y, "y");
    assertFiniteNumber(vx, "vx");
    assertFiniteNumber(vy, "vy");
    assertFiniteNumber(mass, "mass", { positive: true });
    assertFiniteNumber(radius, "radius", { positive: true });

    if (typeof color !== "string" || color.trim().length === 0) {
      throw new TypeError("color must be a non-empty string.");
    }

    if (outlineColor !== null && typeof outlineColor !== "string") {
      throw new TypeError("outlineColor must be a string or null.");
    }

    assertFiniteNumber(outlineWidth, "outlineWidth", { positive: true });

    this.id = id;
    this.type = type;
    this.name = name;
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.mass = mass;
    this.radius = radius;
    this.color = color;
    this.outlineColor = outlineColor;
    this.outlineWidth = outlineWidth;
    this.density = 0;

    this.updatePhysicalProperties();
  }

  calculateDensity() {
    return this.mass / (Math.PI * this.radius * this.radius);
  }

  updatePhysicalProperties() {
    this.density = this.calculateDensity();
    return this.density;
  }

  setMass(mass) {
    assertFiniteNumber(mass, "mass", { positive: true });
    this.mass = mass;
    this.updatePhysicalProperties();
  }

  setRadius(radius) {
    assertFiniteNumber(radius, "radius", { positive: true });
    this.radius = radius;
    this.updatePhysicalProperties();
  }
}
