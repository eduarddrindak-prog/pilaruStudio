import { Camera } from "./rendering/camera.js";

const FIXED_TIMESTEP = 1 / 60;
const MAX_FRAME_DELTA = 0.25;
const CAMERA_SPEED = 180;

export class Game {
  constructor(renderer) {
    this.renderer = renderer;
    this.running = false;
    this.lastTimestamp = 0;
    this.accumulator = 0;
    this.state = {
      elapsed: 0,
      camera: new Camera(),
      testBodies: [
        {
          x: 0,
          y: 0,
          radius: 30,
          style: { fill: "#9ba6b7", stroke: "#e2e8f4", lineWidth: 1.5 },
        },
        {
          x: 150,
          y: 100,
          radius: 15,
          style: { fill: "#e89a45", stroke: "#ffd59b", lineWidth: 1.5 },
        },
        {
          x: -200,
          y: 50,
          radius: 50,
          style: { fill: "#4e86d9", stroke: "#b9d6ff", lineWidth: 2 },
        },
      ],
    };
    this.cameraInput = { up: false, down: false, left: false, right: false };

    this.loop = this.loop.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.handleWheel = this.handleWheel.bind(this);
  }

  attachTestingControls(canvas) {
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
    canvas.addEventListener("wheel", this.handleWheel, { passive: false });
    this.controlsCanvas = canvas;
  }

  detachTestingControls() {
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
    this.controlsCanvas?.removeEventListener("wheel", this.handleWheel);
  }

  handleKeyDown(event) {
    const keyToInput = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right",
    };

    if (event.key === "r" || event.key === "R") {
      event.preventDefault();
      this.state.camera.reset();
      return;
    }

    const input = keyToInput[event.key];

    if (input) {
      event.preventDefault();
      this.cameraInput[input] = true;
    }
  }

  handleKeyUp(event) {
    const keyToInput = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right",
    };
    const input = keyToInput[event.key];

    if (input) {
      event.preventDefault();
      this.cameraInput[input] = false;
    }
  }

  handleWheel(event) {
    event.preventDefault();

    const screenPoint = this.renderer.getCanvasPoint(event);
    const zoomFactor = event.deltaY < 0 ? 1.12 : 1 / 1.12;

    this.state.camera.zoomAtScreen(
      screenPoint.x,
      screenPoint.y,
      zoomFactor,
      this.renderer.width,
      this.renderer.height,
    );
  }

  start() {
    if (this.running) return;

    this.running = true;
    this.lastTimestamp = performance.now();
    requestAnimationFrame(this.loop);
  }

  stop() {
    this.running = false;
    this.detachTestingControls();
  }

  loop(timestamp) {
    if (!this.running) return;

    const frameDelta = Math.min(
      (timestamp - this.lastTimestamp) / 1000,
      MAX_FRAME_DELTA,
    );

    this.lastTimestamp = timestamp;
    this.accumulator += frameDelta;

    while (this.accumulator >= FIXED_TIMESTEP) {
      this.update(FIXED_TIMESTEP);
      this.accumulator -= FIXED_TIMESTEP;
    }

    this.render();
    requestAnimationFrame(this.loop);
  }

  update(deltaTime) {
    this.state.elapsed += deltaTime;

    const horizontal = Number(this.cameraInput.right) - Number(this.cameraInput.left);
    const vertical = Number(this.cameraInput.down) - Number(this.cameraInput.up);
    const cameraSpeed = (CAMERA_SPEED / this.state.camera.zoom) * deltaTime;

    this.state.camera.x += horizontal * cameraSpeed;
    this.state.camera.y += vertical * cameraSpeed;
  }

  render() {
    this.renderer.render(this.state);
  }
}
