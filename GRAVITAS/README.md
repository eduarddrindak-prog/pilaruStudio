# GRAVITAS

Browser-based 2D space sandbox and physics simulation prototype.

## Phase 1

This first phase provides:

- a full-window HTML5 Canvas;
- a fixed-timestep game loop running updates at 60 Hz;
- separate `update` and `render` methods;
- a deterministic pixel-art star field;
- responsive full-window presentation;
- ES module separation between bootstrap, game loop and renderer.

There is deliberately no player, physics, gravity or celestial body system yet.

## Phase 2 — Rendering Engine

Phase 2 adds the foundation for rendering a world independently from the screen:

- `js/rendering/camera.js` contains the camera and centralized world/screen coordinate conversions;
- `worldToScreen()` and `screenToWorld()` use the logical canvas centre and camera zoom;
- the renderer draws the stable, seeded star background in screen space, then temporary test bodies in world space;
- circles are drawn through `Renderer.drawCircle()` with safe radius validation plus optional fill and outline;
- the Canvas keeps its 480 × 270 logical resolution and is centred without stretching on responsive windows.

### Temporary rendering controls

- Arrow keys move the test camera.
- Mouse wheel zooms towards the cursor.
- `R` resets camera position and zoom.

These are development controls only. There is still no player, physics, gravity, collision system or gameplay.

## Phase 3 — Entity System

Phase 3 replaces the temporary render objects with managed celestial bodies:

- `CelestialBody` stores shared world position, velocity fields, mass, radius, density and appearance fields.
- `Asteroid`, `Planet` and `Player` extend the shared body structure. The player is a stationary asteroid entity with a visual marker.
- `EntityManager` owns the entity collection, validates additions, prevents duplicate IDs and supports lookup, filtering, removal and clearing.
- Density uses the 2D formula `mass / (π × radius²)` and is recalculated by `setMass()` and `setRadius()`.
- The renderer consumes only entity position, radius and appearance data; it does not change physical values.

```js
const asteroid = new Asteroid({ x: 100, y: 50, mass: 50, radius: 7 });
const planet = new Planet({ x: -210, y: 120, mass: 100000, radius: 55 });
entityManager.addEntity(asteroid);
entityManager.addEntity(planet);
```

The screen-space development panel lists scene counts plus the player entity's ID, world coordinates, velocity, speed, mass, radius and density.

## Phase 4 — Movement & Inertia

Phase 4 adds acceleration-based player movement without gravity, drag or collisions:

- `js/input/keyboard.js` tracks WASD, supports simultaneous keys, normalizes diagonal input and clears stuck keys on blur or hidden-tab changes.
- `js/physics/movement.js` applies configurable acceleration (`180`) and total speed limit (`300`) to the player's existing `vx` and `vy` fields.
- Movement uses semi-implicit Euler integration at the existing fixed `1 / 60` timestep:
  - `v += acceleration × dt`
  - `position += v × dt`
- Releasing WASD applies zero acceleration and preserves the current velocity, so the player continues moving by inertia.
- The camera follows the player smoothly while retaining the Phase 2 temporary arrow-key offset and mouse-wheel zoom controls.
- The development panel now shows position, velocity, speed, acceleration and normalized input direction alongside entity data.

## Run locally

Serve this folder with any static web server, then open the returned address in a browser. For example, from the `GRAVITAS` directory:

```powershell
python -m http.server 8080
```

Open `http://localhost:8080`.
