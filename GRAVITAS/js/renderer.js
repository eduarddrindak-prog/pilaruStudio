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
    this.width = LOGICAL_WIDTH;
    this.height = LOGICAL_HEIGHT;
    this.stars = this.createStarField(180, 7301);
    this.nebula = null;

    this.resize();
  }

  resize() {
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.context.imageSmoothingEnabled = false;
    this.nebula = this.context.createRadialGradient(330, 76, 8, 330, 76, 190);
    this.nebula.addColorStop(0, "rgba(42, 91, 178, 0.18)");
    this.nebula.addColorStop(0.55, "rgba(24, 55, 111, 0.07)");
    this.nebula.addColorStop(1, "rgba(5, 8, 20, 0)");
  }

  createStarField(count, seed) {
    const random = mulberry32(seed);

    return Array.from({ length: count }, () => ({
      x: Math.floor(random() * LOGICAL_WIDTH),
      y: Math.floor(random() * LOGICAL_HEIGHT),
      size: random() > 0.9 ? 2 : 1,
      brightness: 0.35 + random() * 0.65,
      color: random() > 0.88 ? "#b9ccff" : "#e4efff",
    }));
  }

  getCanvasPoint(event) {
    const bounds = this.canvas.getBoundingClientRect();

    return {
      x: ((event.clientX - bounds.left) / bounds.width) * this.width,
      y: ((event.clientY - bounds.top) / bounds.height) * this.height,
    };
  }

  worldToScreen(camera, worldX, worldY) {
    return camera.worldToScreen(worldX, worldY, this.width, this.height);
  }

  screenToWorld(camera, screenX, screenY) {
    return camera.screenToWorld(screenX, screenY, this.width, this.height);
  }

  drawCircle(x, y, radius, {
    fill = "#ffffff",
    stroke = null,
    lineWidth = 1,
  } = {}) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(radius) || radius <= 0) {
      return;
    }

    const { context } = this;

    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);

    if (fill) {
      context.fillStyle = fill;
      context.fill();
    }

    if (stroke && Number.isFinite(lineWidth) && lineWidth > 0) {
      context.strokeStyle = stroke;
      context.lineWidth = lineWidth;
      context.stroke();
    }
  }

  renderBackground() {
    const { context } = this;

    context.fillStyle = "#050814";
    context.fillRect(0, 0, this.width, this.height);

    context.fillStyle = this.nebula;
    context.fillRect(0, 0, this.width, this.height);

    for (const star of this.stars) {
      context.globalAlpha = star.brightness;
      context.fillStyle = star.color;
      context.fillRect(star.x, star.y, star.size, star.size);
    }

    context.globalAlpha = 1;

    context.fillStyle = "rgba(103, 158, 255, 0.13)";
    context.fillRect(0, this.height - 1, this.width, 1);
  }

  renderWorld(camera, entities) {
    const { context } = this;

    context.save();
    camera.applyToContext(context, this.width, this.height);

    for (const entity of entities) {
      this.drawCircle(entity.x, entity.y, entity.radius, {
        fill: entity.color,
        stroke: entity.outlineColor,
        lineWidth: entity.outlineWidth,
      });
    }

    context.restore();
  }

  render(state) {
    this.renderBackground();
    this.renderWorld(state.camera, state.entities);
  }
}
