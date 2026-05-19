FROM node:24

WORKDIR /usr/src/app

COPY --chown=node:node package*.json ./

RUN npm ci --omit=dev

COPY --chown=node:node . .

ENV DEBUG=todo-express-backend:*
EXPOSE 3000

USER node

CMD [ "npm", "start" ]
