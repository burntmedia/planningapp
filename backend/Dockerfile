FROM node:20-alpine AS base
WORKDIR /app
COPY package.json package-lock.json* tsconfig.json .env.example ./
COPY prisma ./prisma
RUN npm install
COPY src ./src
RUN npx prisma generate && npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/dist ./dist
COPY --from=base /app/prisma ./prisma
EXPOSE 4000
CMD ["node", "dist/server.js"]
