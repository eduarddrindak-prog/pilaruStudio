import { Camera } from "./rendering/camera.js";
import { Asteroid } from "./entities/asteroid.js";
import { Planet } from "./entities/planet.js";
import { Player } from "./entities/player.js";
import { EntityManager } from "./world/entityManager.js";
import { MovementSystem } from "./physics/movement.js";

const FIXED_TIMESTEP = 1 / 60;
const MAX_FRAME_DELTA = 0.25;
const CAMERA_SPEED = 180;

export class Game {
  constructor(renderer, input) {
    this.renderer = renderer;
    this.input = input;
    this.movementSystem = new MovementSystem();
    this.running = false;
    this.lastTimestamp = 0;
    this.accumulator = 0;
    this.entityManager = new EntityManager();
    this.player = this.createTestScene();
    this.state = {
      elapsed: 0,
      camera: new Camera({ zoom: 0.7 }),
      entities: this.entityManager.getEntities(),
    };
    this.cameraInput = { up: false, down: false, left: false, right: false };
    this.cameraOffset = { x: 0, y: 0 };
    this.movementDebug = this.movementSystem.lastState;

    this.loop = this.loop.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.handleWheel = this.handleWheel.bind(this);
  }

  createTestScene() {
    const player = this.entityManager.addEntity(new Player({
      name: "Player asteroid",
      x: 0,
      y: 0,
    }));

    this.entityManager.addEntity(new Asteroid({
      name: "Asteroid A",
      x: 100,
      y: 50,
      mass: 50,
      radius: 7,
      color: "#919aa4",
    }));

    this.entityManager.addEntity(new Asteroid({
      name: "Asteroid B",
      x: -120,
      y: -70,
      mass: 150,
      radius: 12,
      color: "#9a7359",
    }));

    this.entityManager.addEntity(new Planet({
      name: "Planet A",
      x: 200,
      y: 80,
      mass: 50000,
      radius: 40,
      color: "#4e86d9",
    }));

    this.entityManager.addEntity(new Planet({
      name: "Planet B",
      x: -210,
      y: 120,
      mass: 100000,
      radius: 55,
      color: "#e8994b",
    }));

    return player;
  }

  setDebugElement(element) {
    this.debugElement = element;
    this.updateDebugDisplay();
  }

  updateDebugDisplay() {
    if (!this.debugElement || !this.player) return;

    const asteroidCount = this.entityManager.getEntitiesByType("asteroid").length;
    const planetCount = this.entityManager.getEntitiesByType("planet").length;
    const movement = this.movementDebug;
    const pressedKeys = this.input?.getPressedKeys() ?? [];
    const inputLabel = pressedKeys.length > 0 ? pressedKeys.join(" + ").toUpperCase() : "NONE";

    this.debugElement.textContent = [
      "DEV · MOVEMENT & ENTITY SYSTEM",
      `ENTITIES  ${this.state.entities.length}`,
      `ASTEROIDS ${asteroidCount}`,
      `PLANETS   ${planetCount}`,
      `PLAYER    ${this.player.id}`,
      `POS       ${this.player.x.toFixed(1)}, ${this.player.y.toFixed(1)}`,
      `VELOCITY  ${this.player.vx.toFixed(1)}, ${this.player.vy.toFixed(1)}`,
      `SPEED     ${movement.speed.toFixed(1)} / ${this.player.maxSpeed}`,
      `ACCEL     ${this.player.acceleration}`,
      `INPUT     ${inputLabel} (${movement.inputX.toFixed(2)}, ${movement.inputY.toFixed(2)})`,
      `MASS      ${this.player.mass.toFixed(2)}`,
      `RADIUS    ${this.player.radius.toFixed(2)}`,
      `DENSITY   ${this.player.density.toFixed(4)}`,
    ].join("\n");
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
      this.cameraOffset.x = 0;
      this.cameraOffset.y = 0;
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
    this.entityManager.update(deltaTime);

    this.movementDebug = this.movementSystem.update(
      this.player,
      this.input,
      deltaTime,
    );

    const horizontal = Number(this.cameraInput.right) - Number(this.cameraInput.left);
    const vertical = Number(this.cameraInput.down) - Number(this.cameraInput.up);
    const cameraSpeed = (CAMERA_SPEED / this.state.camera.zoom) * deltaTime;

    this.state.camera.x += horizontal * cameraSpeed;
    this.state.camera.y += vertical * cameraSpeed;

    this.cameraOffset.x += horizontal * cameraSpeed;
    this.cameraOffset.y += vertical * cameraSpeed;
    this.state.camera.follow(
      this.player.x + this.cameraOffset.x,
      this.player.y + this.cameraOffset.y,
      8,
      deltaTime,
    );

    this.updateDebugDisplay();
  }

  render() {
    this.renderer.render(this.state);
  }
}
