# Canvas Scene Graph

A **scene graph** — a tree of shapes positioned relative to their parent —
rendered on an HTML `<canvas>` by React. Click a shape to select it and edit
its position, size, stroke width and fill colour.

```bash
npm run dev -w canvas-scene-graph     # webpack-dev-server on http://localhost:3000
npm run build -w canvas-scene-graph   # minified production build in dist/
npm run lint -w canvas-scene-graph    # ESLint (React rules + code style)
```

## Key outcome

How to model shapes as a graph of nodes, draw them with the Canvas 2D API,
map mouse clicks back to the node under the cursor and push property edits
back into the drawing — the core of every diagram or design editor.

## Where to find what

```text
react/index.jsx                   createRoot entry point
react/App.jsx                     canvas size and colours
react/SceneGraph.jsx              loads the graph, renders it, handles clicks (hit-testing)
react/mockData.jsx                sample graph: root ids + nodes with children
react/sceneNode/SceneNode.jsx     base class: position, style, children rendering
react/sceneNode/Rectangle.jsx     rectangle drawing + point-in-rectangle test
react/sceneNode/Circle.jsx        circle drawing + point-in-circle test
react/sceneNode/SceneNodeFactory.jsx  creates the right node class from data
react/Util/Property.jsx           property panel for the selected node
react/Util/ColorPicker.jsx        native colour input positioned at the cursor
webpack.config.js                 Babel, CSS, HTML, Terser; production vs development by --mode
eslint.config.js                  ESLint flat config
```

## How it works

1. `mockData.jsx` describes the graph: `root` lists top-level node ids and each
   node lists its `children` (`{ libId }` references).
2. `SceneNodeFactory` turns every node record into a `Rectangle` or `Circle`.
3. Rendering walks the tree from the roots; children are drawn relative to
   their parent's absolute position.
4. On click, every node tests whether the point lies inside it; the
   **smallest** hit wins, so a circle inside a rectangle can be selected.
5. Editing a property updates the node object and redraws the canvas.
