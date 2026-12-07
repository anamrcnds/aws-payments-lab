FROM node:24-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile --prod
COPY dist ./dist
ENV PORT=3000
EXPOSE 3000
CMD ["node", "dist/adapters/http/server.js"]