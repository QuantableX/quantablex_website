# syntax=docker/dockerfile:1

# Base images are pinned by digest; Dependabot (.github/dependabot.yml) updates them.

# Build: install exactly the lockfile, then export the static site to out/.
FROM node:25-slim@sha256:81db02c4b671288a03915da9534dbd54f96d0e7c24d80ccc54f5b36b2e684370 AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Serve: Caddy delivers the exported files, as an unprivileged user.
FROM caddy:2.11-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/out /srv
USER 65534:65534
EXPOSE 8080
