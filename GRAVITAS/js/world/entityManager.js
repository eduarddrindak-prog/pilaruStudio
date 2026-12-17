import { CelestialBody } from "../entities/celestialBody.js";

export class EntityManager {
  constructor() {
    this.entities = new Map();
  }

  addEntity(entity) {
    if (!(entity instanceof CelestialBody)) {
      throw new TypeError("EntityManager only accepts CelestialBody instances.");
    }

    if (this.entities.has(entity.id)) {
      throw new Error(`Entity with id ${entity.id} already exists.`);
    }

    this.entities.set(entity.id, entity);
    return entity;
  }

  removeEntity(id) {
    const entity = this.entities.get(id) ?? null;

    if (entity) {
      this.entities.delete(id);
    }

    return entity;
  }

  getEntityById(id) {
    return this.entities.get(id) ?? null;
  }

  getEntities() {
    return Array.from(this.entities.values());
  }

  getEntitiesByType(type) {
    return this.getEntities().filter((entity) => entity.type === type);
  }

  update(_deltaTime) {
    // Phase 3 intentionally stores entity state without simulating it.
  }

  clear() {
    this.entities.clear();
  }
}
