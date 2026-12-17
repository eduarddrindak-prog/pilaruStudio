export const MOVEMENT_CONFIG = Object.freeze({
  acceleration: 180,
  maxSpeed: 300,
});

function assertPositiveFinite(value, property) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new TypeError(`${property} must be a positive finite number.`);
  }
}

export class MovementSystem {
  constructor({ acceleration = MOVEMENT_CONFIG.acceleration, maxSpeed = MOVEMENT_CONFIG.maxSpeed } = {}) {
    assertPositiveFinite(acceleration, "acceleration");
    assertPositiveFinite(maxSpeed, "maxSpeed");

    this.acceleration = acceleration;
    this.maxSpeed = maxSpeed;
    this.lastState = {
      inputX: 0,
      inputY: 0,
      accelerationX: 0,
      accelerationY: 0,
      speed: 0,
    };
  }

  update(player, input, deltaTime) {
    if (!player || typeof player.x !== "number" || typeof player.vx !== "number") {
      throw new TypeError("MovementSystem requires a valid player body.");
    }

    if (!Number.isFinite(deltaTime) || deltaTime <= 0) {
      throw new TypeError("deltaTime must be a positive finite number.");
    }

    const direction = input.getDirection();
    const acceleration = player.acceleration ?? this.acceleration;
    const maxSpeed = player.maxSpeed ?? this.maxSpeed;
    const accelerationX = direction.x * acceleration;
    const accelerationY = direction.y * acceleration;

    // Semi-implicit Euler: velocity first, then position.
    player.vx += accelerationX * deltaTime;
    player.vy += accelerationY * deltaTime;

    const speed = Math.hypot(player.vx, player.vy);

    if (speed > maxSpeed) {
      const speedScale = maxSpeed / speed;
      player.vx *= speedScale;
      player.vy *= speedScale;
    }

    player.x += player.vx * deltaTime;
    player.y += player.vy * deltaTime;

    this.lastState.inputX = direction.x;
    this.lastState.inputY = direction.y;
    this.lastState.accelerationX = accelerationX;
    this.lastState.accelerationY = accelerationY;
    this.lastState.speed = Math.hypot(player.vx, player.vy);

    return this.lastState;
  }
}
