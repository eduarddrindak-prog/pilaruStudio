export class Camera {
  constructor({
    x = 0,
    y = 0,
    zoom = 1,
    minZoom = 0.1,
    maxZoom = 5,
  } = {}) {
    this.x = x;
    this.y = y;
    this.minZoom = minZoom;
    this.maxZoom = maxZoom;
    this.zoom = this.clampZoom(zoom);
    this.defaultX = this.x;
    this.defaultY = this.y;
    this.defaultZoom = this.zoom;
  }

  clampZoom(zoom) {
    return Math.min(this.maxZoom, Math.max(this.minZoom, zoom));
  }

  setZoom(zoom) {
    this.zoom = this.clampZoom(zoom);
  }

  reset() {
    this.x = this.defaultX;
    this.y = this.defaultY;
    this.zoom = this.defaultZoom;
  }

  follow(targetX, targetY, smoothing = 8, deltaTime = 1 / 60) {
    const followStrength = 1 - Math.exp(-smoothing * deltaTime);

    this.x += (targetX - this.x) * followStrength;
    this.y += (targetY - this.y) * followStrength;
  }

  worldToScreen(worldX, worldY, canvasWidth, canvasHeight) {
    return {
      x: (worldX - this.x) * this.zoom + canvasWidth / 2,
      y: (worldY - this.y) * this.zoom + canvasHeight / 2,
    };
  }

  screenToWorld(screenX, screenY, canvasWidth, canvasHeight) {
    return {
      x: (screenX - canvasWidth / 2) / this.zoom + this.x,
      y: (screenY - canvasHeight / 2) / this.zoom + this.y,
    };
  }

  zoomAtScreen(screenX, screenY, factor, canvasWidth, canvasHeight) {
    const worldBeforeZoom = this.screenToWorld(
      screenX,
      screenY,
      canvasWidth,
      canvasHeight,
    );

    this.setZoom(this.zoom * factor);

    const worldAfterZoom = this.screenToWorld(
      screenX,
      screenY,
      canvasWidth,
      canvasHeight,
    );

    this.x += worldBeforeZoom.x - worldAfterZoom.x;
    this.y += worldBeforeZoom.y - worldAfterZoom.y;
  }

  applyToContext(context, canvasWidth, canvasHeight) {
    context.translate(canvasWidth / 2, canvasHeight / 2);
    context.scale(this.zoom, this.zoom);
    context.translate(-this.x, -this.y);
  }
}
