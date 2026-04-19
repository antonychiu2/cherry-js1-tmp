FROM node:22-alpine AS build
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci --production
COPY . .

FROM node:22-alpine
WORKDIR /app
RUN addgroup -S app && adduser -S -G app app
COPY --from=build /src /app
USER app
EXPOSE 8084
HEALTHCHECK --interval=10s --timeout=3s CMD wget -q -O - http://localhost:8084/health | grep -q UP
CMD ["node", "src/server.js"]
