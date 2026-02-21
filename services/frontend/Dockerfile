FROM node:25-alpine AS base
WORKDIR /app
EXPOSE 3000

FROM base AS development
ENV NODE_ENV=development

COPY package.json package-lock.json ./
RUN npm ci
ENV PATH=/app/node_modules/.bin:$PATH
COPY . .

CMD ["npx", "vite", "dev", "--host", "0.0.0.0", "--port", "3000"]

FROM base AS build
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM base AS lint
ENV NODE_ENV=development
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run lint && npm run format:check

FROM base AS test
ENV NODE_ENV=test
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run test

FROM base AS production
ENV NODE_ENV=production
COPY --from=build /app/build /app/build
COPY --from=build /app/node_modules /app/node_modules
COPY --from=build /app/package.json /app/package.json
COPY --from=build /app/package-lock.json /app/package-lock.json
CMD ["npm", "start"]
