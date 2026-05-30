# PicPay Backend Challenge

Implementacao do desafio de backend do PicPay com foco em simplicidade, tipagem forte e organizacao por camadas.

Repositorio base do desafio: https://github.com/PicPay/picpay-desafio-backend

![Bun](https://img.shields.io/badge/Bun-1.x-black?logo=bun&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Elysia](https://img.shields.io/badge/Elysia-1.4-111111)
![Drizzle ORM](https://img.shields.io/badge/Drizzle%20ORM-0.45-C5F74F?logo=drizzle&logoColor=111111)
![Drizzle Kit](https://img.shields.io/badge/Drizzle%20Kit-0.31-C5F74F?logo=drizzle&logoColor=111111)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-4-3068B7)

## Tecnologias e bibliotecas

- Bun
- TypeScript
- Elysia
- Drizzle ORM
- Drizzle Kit
- SQLite
- Zod

## Setup

```bash
bun install
cp .env.example .env
```

## Banco de dados

Gerar migrations a partir do schema:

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

Modo desenvolvimento:

```bash
bun run dev
```

Modo normal:

```bash
bun run start
```

API disponivel em `http://localhost:3000` com os endpoints:

- `GET /api/health`
- `POST /api/users`
- `GET /api/users`
- `POST /api/transfers`
- `GET /api/transfers`

## Estrutura do projeto

- `src/main.ts`: inicializacao da API
- `src/routes/`: rotas e validacoes
- `src/services/`: regras de negocio
- `src/db/schema.ts`: definicao das tabelas
- `src/db/migrate.ts`: executor de migrations
- `drizzle.config.ts`: configuracao do Drizzle Kit
