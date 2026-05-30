# PicPay Backend Challenge (Base)

Estrutura inicial com Bun + Elysia + Drizzle + SQLite para o desafio:
https://github.com/PicPay/picpay-desafio-backend

## Setup

```bash
bun install
cp .env.example .env
```

## Banco de dados

Gerar migrations com base no schema:

```bash
bun run db:generate
```

Aplicar migrations:

```bash
bun run db:migrate
```

Abrir Drizzle Studio:

```bash
bun run db:studio
```

## Rodando a API

```bash
bun run dev
```

Server sobe em `http://localhost:3000` e expõe:

- `GET /api/health`
- `POST /api/users`
- `GET /api/users`
- `POST /api/transfers`
- `GET /api/transfers`

## Estrutura

- `src/main.ts`: bootstrap da API
- `src/routes`: rotas e validações
- `src/db/schema.ts`: tabelas Drizzle
- `src/db/migrate.ts`: executor de migrations
- `drizzle.config.ts`: configuração do Drizzle Kit
