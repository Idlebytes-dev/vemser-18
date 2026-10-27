FROM node:22 AS base
WORKDIR /usr/local/app
COPY LICENSE .

FROM base AS client-base
COPY client/package.json client/package-lock.json ./
COPY .npmrc .
RUN npm ci
COPY client/.eslintrc.cjs client/index.html client/vite.config.js ./
COPY client/public ./public
COPY client/src ./src

FROM client-base AS client-dev
CMD ["npm", "run", "dev"]

FROM client-base AS client-build
RUN npm run build

FROM base AS sqlite3-build
COPY backend/package.json backend/package-lock.json ./
COPY .npmrc .
RUN npm ci && cd node_modules/sqlite3 && ../.bin/node-gyp rebuild

FROM base AS backend-dev
COPY backend/package.json backend/package-lock.json ./
COPY .npmrc .
RUN npm ci
COPY --from=sqlite3-build /usr/local/app/node_modules/sqlite3/build ./node_modules/sqlite3/build
COPY backend/src ./src
CMD ["npm", "run", "dev"]

FROM base AS final
ENV NODE_ENV=production
COPY backend/package.json backend/package-lock.json ./
COPY .npmrc .
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=sqlite3-build /usr/local/app/node_modules/sqlite3/build ./node_modules/sqlite3/build
COPY backend/src ./src
COPY --from=client-build /usr/local/app/dist ./src/static
EXPOSE 3000
CMD ["node", "src/index.js"]
