# 1. Install dependencies only when needed
FROM node:20-alpine AS deps
RUN apk update && apk upgrade --no-cache
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# 2. Lint + Stylelint (Fails build if linting fails)
FROM deps AS lint
WORKDIR /app
COPY . .
RUN npm run lint
RUN npm run stylelint

# 3. Build the application
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Updated Syntax: ENV KEY=VALUE
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# 4. Production Runner
FROM node:20-alpine AS runner
WORKDIR /app

RUN apk update && apk upgrade --no-cache

# Updated Syntax: ENV KEY=VALUE
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy only what is necessary
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER nextjs

EXPOSE 3000

CMD ["npm", "start"]