# syntax=docker/dockerfile:1

# Base images are pinned by digest; Dependabot (.github/dependabot.yml) updates them.

# Build: install exactly the lockfile, then export the static site to out/.
FROM node:24-slim@sha256:f3690d9da7fcdea20facb2f14f08cbd0f6e442164d8b4bae44f11e850597b48f AS build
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
