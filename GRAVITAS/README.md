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

## Run locally

Serve this folder with any static web server, then open the returned address in a browser. For example, from the `GRAVITAS` directory:

```powershell
python -m http.server 8080
```

Open `http://localhost:8080`.
