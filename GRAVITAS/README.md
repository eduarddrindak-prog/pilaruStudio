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

## Run locally

Serve this folder with any static web server, then open the returned address in a browser. For example, from the `GRAVITAS` directory:

```powershell
python -m http.server 8080
```

Open `http://localhost:8080`.
