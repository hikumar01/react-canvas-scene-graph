#!/usr/bin/env bash
# Compiles the C++ scene graph to WebAssembly and copies the output into src/wasm/generated.
# Requires Emscripten (emcc/emcmake on PATH): https://emscripten.org/docs/getting_started/
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BUILD="$ROOT/wasm/build"

emcmake cmake -S "$ROOT/wasm" -B "$BUILD" -DCMAKE_BUILD_TYPE="${CMAKE_BUILD_TYPE:-Release}"
cmake --build "$BUILD"

mkdir -p "$ROOT/src/wasm/generated"
cp -v "$BUILD"/scenegraph.js "$BUILD"/scenegraph.wasm "$ROOT/src/wasm/generated/"
