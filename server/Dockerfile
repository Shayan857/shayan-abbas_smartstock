FROM oven/bun:1.2

WORKDIR /app

COPY . .

RUN bun install

EXPOSE 4000

CMD ["bun", "run", "dev"]