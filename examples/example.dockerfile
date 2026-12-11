# syntax=docker/dockerfile:1
# Line comment: https://example.com
ARG NODE_VERSION=24

FROM node:${NODE_VERSION}-alpine AS build
WORKDIR /app
COPY . .
RUN corepack enable \
  && pnpm install --frozen-lockfile \
  && pnpm run build

FROM node:${NODE_VERSION}-alpine
LABEL org.opencontainers.image.title="Monokai Kai" \
  org.opencontainers.image.version="1.2.3"
ENV NODE_ENV=production \
  PORT=8080
WORKDIR /app
COPY --from=build --chown=node:node /app/dist ./dist
USER node
EXPOSE ${PORT}
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget -qO- "http://localhost:${PORT}/health" || exit 1
ENTRYPOINT ["node", "dist/main.js"]
CMD ["start"]
