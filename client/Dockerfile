# Build stage
FROM node:20-alpine AS builder

WORKDIR /app
# use npm ci for reproducible installs
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production
# copy lockfile too, so npm knows exact versions
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json ./package-lock.json
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# install only prod deps
RUN npm ci --omit=dev

# non-root user
RUN addgroup -S next && adduser -S next -G next
USER next

EXPOSE 3000
HEALTHCHECK --interval=30s CMD wget --no-verbose --spider http://localhost:3000 || exit 1

CMD ["npm", "start"]
