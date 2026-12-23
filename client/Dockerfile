FROM oven/bun:1.2

WORKDIR /app

COPY . .

RUN bun install

EXPOSE 5173

CMD ["bun", "run", "dev", "--", "--host", "0.0.0.0"]