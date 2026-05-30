import { Database } from "bun:sqlite";
import { migrate } from "drizzle-orm/bun-sqlite/migrator";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { env } from "../env";

const sqlite = new Database(env.DATABASE_URL, { create: true });
const db = drizzle(sqlite);

migrate(db, { migrationsFolder: "drizzle" });

console.log("Migrations applied successfully.");
