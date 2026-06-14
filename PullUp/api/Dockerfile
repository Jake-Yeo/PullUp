ARG NODE_VERSION=24.12.0-alpine

FROM node:${NODE_VERSION}

WORKDIR /api

COPY package.json package-lock.json* ./

RUN npm install

COPY . . 

CMD ["node", "server.js"]