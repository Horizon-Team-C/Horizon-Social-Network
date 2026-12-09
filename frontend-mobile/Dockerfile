
FROM node:24-bookworm

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

EXPOSE 8081

CMD ["pnpm", "exec", "expo", "start", "--host", "lan", "--port", "8081"]
