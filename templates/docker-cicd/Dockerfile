# Build stage
FROM node:22-alpine AS build
WORKDIR /app

ARG NPM_REGISTRY=http://host.docker.internal:4873
RUN npm config set @mfe:registry ${NPM_REGISTRY}

COPY package*.json ./
RUN npm ci

COPY . .
ARG BUILD_ENV=production
RUN npm run build

# Serve stage
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
