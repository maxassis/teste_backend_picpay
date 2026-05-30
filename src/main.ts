import { Elysia } from "elysia";
import { env } from "./env";
import { AppError } from "./errors/app-error";
import { appRoutes } from "./routes";

const app = new Elysia()
  .use(appRoutes)
  .onError(({ code, error, set }) => {
    if (code === "VALIDATION") {
      set.status = 400;
      return {
        message: "Validation error",
        details: error.message,
      };
    }

    if (error instanceof AppError) {
      set.status = error.statusCode;
      return {
        message: error.message,
        code: error.code,
      };
    }

    set.status = 500;
    return { message: "Internal server error" };
  })
  .listen(env.PORT);

console.log(`PicPay backend running at http://${app.server?.hostname}:${app.server?.port}`);
