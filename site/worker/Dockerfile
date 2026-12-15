# Claude's questions for the Leitner box: a Rust component compiled to
# WebAssembly, served by Spin. Render builds this file (render.yaml).

# 1. Build the component (wasm32-wasip2).
FROM rust:1.97-slim-bookworm@sha256:2775a09d208ff0d7c1f50490c45b62db929e87ba1dcbc3f2132ac71a704bcdd3 AS build
RUN rustup target add wasm32-wasip2
WORKDIR /src
COPY Cargo.toml Cargo.lock ./
COPY src ./src
RUN cargo build --target wasm32-wasip2 --release --locked

# 2. Run it with Spin. The image is Debian with the spin binary on PATH.
FROM ghcr.io/spinframework/spin:v4.3.1@sha256:e2376dbca69e0ff1376abdc7bbe910b7db57aaea86e105e74e7066f90140e690
WORKDIR /app
COPY spin.toml ./
COPY --from=build /src/target/wasm32-wasip2/release/karticky_claude.wasm target/wasm32-wasip2/release/
RUN useradd --system --uid 10001 --home-dir /app spin && chown -R spin /app
USER spin
# Render sets PORT. Spin copies the component's output into the service log.
ENTRYPOINT ["/bin/sh", "-c", "exec spin up --from /app/spin.toml --listen 0.0.0.0:${PORT:-8080}"]
