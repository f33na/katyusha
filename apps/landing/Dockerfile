FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/landing/package.json ./apps/landing/
COPY packages/types/package.json ./packages/types/
RUN npm ci

COPY tsconfig.base.json ./
COPY packages/types/ ./packages/types/
COPY apps/landing/ ./apps/landing/

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build --workspace=@katyusha/landing

# ---

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/landing/public ./apps/landing/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/landing/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/landing/.next/static ./apps/landing/.next/static

USER nextjs
EXPOSE 3002
ENV PORT=3002
ENV HOSTNAME=0.0.0.0
CMD ["node", "apps/landing/server.js"]
