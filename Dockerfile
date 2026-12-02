# Build the static export (content is fetched from Crystallize at build time)
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG CRYSTALLIZE_TENANT_IDENTIFIER=gressenberger
ENV CRYSTALLIZE_TENANT_IDENTIFIER=$CRYSTALLIZE_TENANT_IDENTIFIER
RUN npm run build

# Serve with unprivileged nginx (port 8080)
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
