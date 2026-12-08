const MOVEMENT_KEYS = new Set(["w", "a", "s", "d"]);

export class KeyboardInput {
  constructor() {
    this.keys = new Set();
    this.direction = { x: 0, y: 0 };
    this.active = true;

    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.handleVisibilityChange = this.handleVisibilityChange.bind(this);
    this.clear = this.clear.bind(this);
  }

  attach() {
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
    window.addEventListener("blur", this.clear);
    document.addEventListener("visibilitychange", this.handleVisibilityChange);
  }

  detach() {
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
    window.removeEventListener("blur", this.clear);
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    this.clear();
  }

  handleVisibilityChange() {
    if (document.hidden) {
      this.clear();
    }
  }

  handleKeyDown(event) {
    const key = event.key.toLowerCase();

    if (!MOVEMENT_KEYS.has(key)) return;

    event.preventDefault();
    this.active = true;
    this.keys.add(key);
  }

  handleKeyUp(event) {
    const key = event.key.toLowerCase();

    if (!MOVEMENT_KEYS.has(key)) return;

    event.preventDefault();
    this.keys.delete(key);
  }

  clear() {
    this.keys.clear();
    this.direction.x = 0;
    this.direction.y = 0;
  }

  getDirection() {
    let x = 0;
    let y = 0;

    if (this.active) {
      x = Number(this.keys.has("d")) - Number(this.keys.has("a"));
      y = Number(this.keys.has("s")) - Number(this.keys.has("w"));
    }

    const length = Math.hypot(x, y);

    if (length > 0) {
      x /= length;
      y /= length;
    }

    this.direction.x = x;
    this.direction.y = y;
    return this.direction;
  }

  getPressedKeys() {
    return Array.from(this.keys).sort();
  }
}
