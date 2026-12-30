FROM oven/bun:1.3-slim
WORKDIR /app
RUN BUN_INSTALL_GLOBAL_DIR=/opt/opencode bun install --global --trust @opencode/cli@2.7.0 \
  && rm -rf /root/.bun && opencode --version
COPY prompt.md grade.mjs server.mjs ./
COPY --chown=bun opencode.json /home/bun/.config/opencode/
RUN chown -R bun /home/bun
USER bun
ENV HOME=/home/bun
CMD ["bun", "server.mjs"]
