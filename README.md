# React Canvas Scene Graph — JavaScript & WebAssembly

One React app with two views of the same idea — a **scene graph** (a tree of
shapes positioned relative to their parent) drawn on an HTML `<canvas>`:

| View | Scene graph implemented in | Highlights |
| --- | --- | --- |
| **JavaScript scene graph** (`#javascript`) | JavaScript classes | node factory, nested rendering, click hit-testing, property editing |
| **WebAssembly scene graph** (`#webassembly`) | C++17 compiled to WebAssembly | Emscripten + embind bindings, CMake build, loaded by React |

## Quick start

```bash
nvs use 26.15.0       # Node.js version pinned in .node-version
npm install
npm run build:wasm    # compile wasm/ to src/wasm/generated (needs Emscripten, see below)
npm run dev           # http://localhost:3000 — switch views with the tabs
```

| Script | What it does |
| --- | --- |
| `npm run build:wasm` | `emcmake cmake` + `cmake --build`, copies `scenegraph.js/.wasm` into `src/wasm/generated/` |
| `npm run dev` / `npm start` | webpack-dev-server on port 3000 (`start` also opens the browser) |
| `npm run build` | minified production build in `dist/` |
| `npm run lint` / `lint:fix` | ESLint with React rules and code style |
| `npm run clean` | remove `dist/` and all WebAssembly build output |

`package.json` overrides the transitive `css-what` (pulled in by
html-webpack-plugin) with a patched release, so `npm audit` reports no
vulnerabilities.

Install Emscripten once with your package manager (`brew install emscripten`)
or the [emsdk](https://emscripten.org/docs/getting_started/downloads.html)
(`source ~/emsdk/emsdk_env.sh` puts `emcc`/`emcmake` on the `PATH`).

## Key outcome

* Model shapes as a graph of nodes, draw them with the Canvas 2D API, map mouse
  clicks back to the node under the cursor and push property edits back into
  the drawing — the core of every diagram or design editor.
* Write performance-critical logic in C++, expose it to JavaScript with
  embind, compile it to WebAssembly with CMake + Emscripten and use it from a
  React component.

## Where to find what

```text
package.json, webpack.config.js   one toolchain for the whole app (Babel, CSS, .wasm assets)
.babelrc, eslint.config.js        Babel presets, lint rules
public/                           index.html, index.css (layout + tabs), favicon
src/index.jsx                     createRoot entry point
src/App.jsx                       tabs: #javascript | #webassembly
src/canvas/                       JavaScript scene graph
  CanvasSceneGraph.jsx            canvas size and colours
  SceneGraph.jsx                  loads the graph, renders it, hit-tests clicks
  mockData.jsx                    sample graph: root ids + nodes with children
  sceneNode/                      SceneNode base class, Rectangle, Circle, SceneNodeFactory
  Util/                           Property panel and ColorPicker
src/wasm/SceneGraphRenderer.jsx   loads the WebAssembly module and draws its nodes
src/wasm/generated/               build output of npm run build:wasm (git-ignored)
wasm/CMakeLists.txt               Emscripten/embind link options
wasm/src/                         SceneGraph.h/.cpp (C++ scene graph + bindings), main.cpp
scripts/build-wasm.sh             one-command WebAssembly build
docker/Dockerfile                 container build (WebAssembly → React → nginx)
```

## How the JavaScript scene graph works

1. `mockData.jsx` describes the graph: `root` lists top-level node ids and each
   node lists its `children` (`{ libId }` references).
2. `SceneNodeFactory` turns every node record into a `Rectangle` or `Circle`.
3. Rendering walks the tree from the roots; children are drawn relative to
   their parent's absolute position.
4. On click, every node tests whether the point lies inside it; the
   **smallest** hit wins, so a circle inside a rectangle can be selected.
5. Editing a property updates the node object and redraws the canvas.

## How the WebAssembly scene graph works

1. `wasm/src/SceneGraph.cpp` implements `SceneGraph` and `SceneNode` in C++ and
   exposes them with **embind** (`EMSCRIPTEN_BINDINGS`): constructors, methods
   and the `x`, `y`, `width`, `height`, `color` properties.
2. CMake links with `-sMODULARIZE -sEXPORT_ES6`, producing an ES module whose
   default export `createSceneGraphModule()` downloads and instantiates
   `scenegraph.wasm`.
3. `SceneGraphRenderer` awaits the module in `componentDidMount`, creates a
   `SceneGraph`, adds nodes, reads them back through the bindings and draws
   them on the canvas.
4. webpack emits `scenegraph.wasm` as an asset next to the bundle.

## Run in a container

The multi-stage [docker/Dockerfile](docker/Dockerfile) needs no local
toolchain: it compiles the C++ with the official `emscripten/emsdk` image,
builds the React app with Node.js 26 and serves `dist/` with nginx.

```bash
podman build -t react-canvas-scene-graph -f docker/Dockerfile .   # or: docker build …
podman run --rm -p 8080:80 react-canvas-scene-graph               # http://localhost:8080
```

Housekeeping:

```bash
podman ps -a                                    # list containers
podman images                                   # list images
podman rmi $(podman images -q -f dangling=true) # delete dangling images
podman image prune -a -f && podman volume prune -f
```
