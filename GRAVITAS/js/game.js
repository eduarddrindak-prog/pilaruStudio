const FIXED_TIMESTEP = 1 / 60;
const MAX_FRAME_DELTA = 0.25;

export class Game {
  constructor(renderer) {
    this.renderer = renderer;
    this.running = false;
    this.lastTimestamp = 0;
    this.accumulator = 0;
    this.state = {
      elapsed: 0,
    };

    this.loop = this.loop.bind(this);
  }

  start() {
    if (this.running) return;

    this.running = true;
    this.lastTimestamp = performance.now();
    requestAnimationFrame(this.loop);
  }

  stop() {
    this.running = false;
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
  }

  render() {
    this.renderer.render(this.state);
  }
}
