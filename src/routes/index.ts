import { Elysia } from "elysia";
import { usersRoutes } from "./users";
import { transfersRoutes } from "./transfers";

export const appRoutes = new Elysia({ prefix: "/api" })
  .get("/health", () => ({ status: "ok" }))
  .use(usersRoutes)
  .use(transfersRoutes);
