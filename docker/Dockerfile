# Build:  podman build -t react-canvas-scene-graph -f docker/Dockerfile .     (or docker build …)
# Run:    podman run --rm -p 8080:80 react-canvas-scene-graph                 → http://localhost:8080

# ========================= 1. C++ → WebAssembly
FROM docker.io/emscripten/emsdk:latest AS wasm
WORKDIR /app
COPY wasm/ wasm/
COPY scripts/ scripts/
RUN bash scripts/build-wasm.sh

# ========================= 2. React app → static files
FROM docker.io/library/node:26-slim AS frontend
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY .babelrc webpack.config.js ./
COPY public/ public/
COPY src/ src/
COPY --from=wasm /app/src/wasm/generated/ src/wasm/generated/
RUN npm run build

# ========================= 3. Serve with nginx
FROM docker.io/library/nginx:stable-alpine
COPY --from=frontend /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
