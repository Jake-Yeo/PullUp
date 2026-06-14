# This dockerfile is from https://docs.docker.com/guides/reactjs/containerize/

# ========================================================
#       Stage 1: Build the React.js application
# ========================================================
ARG NODE_VERSION=24.12.0-alpine
ARG NGINX_VERSION=alpine3.22

FROM node:${NODE_VERSION} AS builder

WORKDIR /app 

COPY package.json package-lock.json* ./

RUN --mount=type=cache,target=/root/.npm npm ci 

COPY public/ ./public/     
COPY src/ ./src/           

RUN npm run build

# ========================================================
#       Stage 2: Prepare Nginx to serve static files
# ========================================================

FROM nginxinc/nginx-unprivileged:${NGINX_VERSION} AS runner

COPY nginx.conf /etc/nginx/nginx.conf

COPY --chown=nginx:nginx --from=builder /app/build /usr/share/nginx/html

USER nginx
EXPOSE 8080 

ENTRYPOINT ["nginx", "-c", "/etc/nginx/nginx.conf"]
CMD ["-g", "daemon off;"]