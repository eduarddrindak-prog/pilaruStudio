const LOGICAL_WIDTH = 480;
const LOGICAL_HEIGHT = 270;

function mulberry32(seed) {
  return () => {
    let value = (seed += 0x6d2b79f5);
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d", { alpha: false });
    this.stars = this.createStarField(180, 7301);

    this.resize();
  }

  resize() {
    this.canvas.width = LOGICAL_WIDTH;
    this.canvas.height = LOGICAL_HEIGHT;
    this.context.imageSmoothingEnabled = false;
  }

  createStarField(count, seed) {
    const random = mulberry32(seed);

    return Array.from({ length: count }, () => ({
      x: Math.floor(random() * LOGICAL_WIDTH),
      y: Math.floor(random() * LOGICAL_HEIGHT),
      size: random() > 0.9 ? 2 : 1,
      intensity: 0.35 + random() * 0.65,
      phase: random() * Math.PI * 2,
      speed: 0.6 + random() * 1.4,
    }));
  }

  render(state) {
    const { context } = this;
    const time = state.elapsed;

    context.fillStyle = "#050814";
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    const nebula = context.createRadialGradient(330, 76, 8, 330, 76, 190);
    nebula.addColorStop(0, "rgba(42, 91, 178, 0.18)");
    nebula.addColorStop(0.55, "rgba(24, 55, 111, 0.07)");
    nebula.addColorStop(1, "rgba(5, 8, 20, 0)");
    context.fillStyle = nebula;
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    for (const star of this.stars) {
      const flicker = 0.78 + Math.sin(time * star.speed + star.phase) * 0.22;
      const alpha = Math.max(0, Math.min(1, star.intensity * flicker));

      context.fillStyle = `rgba(218, 234, 255, ${alpha})`;
      context.fillRect(star.x, star.y, star.size, star.size);
    }

    context.fillStyle = "rgba(103, 158, 255, 0.13)";
    context.fillRect(0, LOGICAL_HEIGHT - 1, LOGICAL_WIDTH, 1);
  }
}
