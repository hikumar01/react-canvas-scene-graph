cmake_minimum_required(VERSION 3.20)
project(SceneGraphWASM LANGUAGES CXX)

# Configure with `emcmake cmake`, which sets the Emscripten toolchain file.
if(NOT EMSCRIPTEN)
  message(FATAL_ERROR "Configure with: emcmake cmake -S wasm -B wasm/build")
endif()

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_executable(scenegraph src/main.cpp src/SceneGraph.cpp)
set_target_properties(scenegraph PROPERTIES SUFFIX ".js")

target_link_options(scenegraph PRIVATE
  -lembind                                   # C++ <-> JavaScript bindings (EMSCRIPTEN_BINDINGS)
  -sMODULARIZE=1                             # wrap the module in a factory function…
  -sEXPORT_ES6=1                             # …exported as an ES module
  -sEXPORT_NAME=createSceneGraphModule
  -sENVIRONMENT=web
  -sEXPORTED_RUNTIME_METHODS=cwrap,ccall
)
