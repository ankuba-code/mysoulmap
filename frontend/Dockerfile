# frontend/Dockerfile
# Prod-Image: docker buildx build --platform linux/amd64 -t ghcr.io/ankuba-code/mysoulmap-web:latest .
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY docker-entrypoint.d/40-tile-cache.sh /docker-entrypoint.d/40-tile-cache.sh
RUN chmod 755 /docker-entrypoint.d/40-tile-cache.sh
EXPOSE 80