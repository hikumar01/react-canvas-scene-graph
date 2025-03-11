# Scene Graph

Two takes on the same idea — a **scene graph** (a tree of shapes with
relative positions) drawn on an HTML `<canvas>` by React:

| Project | Scene graph implemented in | Highlights |
| --- | --- | --- |
| [canvas-scene-graph](canvas-scene-graph) | JavaScript | node factory, nested rendering, hit-testing, property editing |
| [wasm-scene-graph](wasm-scene-graph) | C++17 compiled to WebAssembly | Emscripten + embind bindings, CMake, Docker/nginx deployment |

```bash
nvs use 26.15.0      # Node.js version pinned in .node-version
npm install          # installs both React apps (npm workspaces)
```

See each project's README for how to run it.
