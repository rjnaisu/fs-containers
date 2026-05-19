FROM node:24 as build

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .

ENV VITE_BACKEND_URL=http://localhost:8080/api

RUN npm test

RUN npm run build

FROM node:24-slim

WORKDIR /usr/src/app

RUN npm install -g serve

COPY --from=build --chown=node:node /usr/src/app/dist ./dist

USER node

EXPOSE 5173

CMD [ "serve", "-s", "dist", "-l", "5173" ]
