# https://github.com/vercel/next.js/blob/canary/examples/with-docker/Dockerfile

# nodejs image
ARG NODE_VERSION=24.13.0
FROM node:${NODE_VERSION} AS dependencies

# vytvoří v rootu složku app
WORKDIR /app

# zkopíruje npm soubory do /app
COPY package.json package-lock.json ./

# clean install (z lock souboru) s build cache
RUN --mount=type=cache,target=/root/.npm npm ci --no-audit --no-fund

# ----------

# nový VFS
FROM node:${NODE_VERSION} AS builder
WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules

# zdroják
COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# ----------

FROM node:${NODE_VERSION} AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV NEXT_TELEMETRY_DISABLED=1

# public
COPY --from=builder --chown=node:node /app/public ./public
RUN rm -rf ./public/media ./public/wiki

# práva pro cache (.next)
RUN mkdir .next
RUN chown node:node .next

# vybuilděný části nextu
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

# root -> user
USER node

# port
EXPOSE 3000

# start
CMD ["node", "server.js"]