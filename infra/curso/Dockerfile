FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/package.json
RUN npm ci --omit=dev --workspace @iandrade/course-api
COPY apps/api apps/api
COPY src/data/curso-aulas.json src/data/
USER node
EXPOSE 4311
CMD ["node", "apps/api/src/server.js"]
