const envSchema = {
  PORT: 3000,
  DATABASE_URL: "./sqlite.db",
} as const;

export const env = {
  PORT: Number(Bun.env.PORT ?? envSchema.PORT),
  DATABASE_URL: Bun.env.DATABASE_URL ?? envSchema.DATABASE_URL,
};
