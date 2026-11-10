# Production Dockerfile for KAVACH Backend API
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5001

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy source files
COPY src/ ./src/

EXPOSE 5001

USER node

CMD ["node", "src/server.js"]
