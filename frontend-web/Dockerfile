# Node.js 24 with Debian Bookworm
FROM node:24-bookworm

# Application directory
WORKDIR /app

# Enable the pnpm version pinned in package.json
RUN corepack enable

# Copy dependency files
COPY package.json pnpm-lock.yaml ./

# Install project dependencies
RUN pnpm install --frozen-lockfile

# Copy frontend source code
COPY . .

# Vite development port
EXPOSE 5173

# Start Vite development server
CMD ["pnpm", "exec", "vite", "--host", "0.0.0.0"]
