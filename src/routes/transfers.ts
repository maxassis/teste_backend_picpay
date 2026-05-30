import { Elysia } from "elysia";
import { z } from "zod";
import { db } from "../db/client";
import { transfers } from "../db/schema";
import { createTransfer } from "../services/transfers";

const createTransferSchema = z.object({
  payerId: z.number().int().min(1),
  payeeId: z.number().int().min(1),
  value: z.number().positive(),
  userType: z.enum(["common", "merchant"]),
});

export const transfersRoutes = new Elysia({ prefix: "/transfers" })
  .post("/", async ({ body, set }) => {
    const parsedBody = createTransferSchema.safeParse(body);

    if (!parsedBody.success) {
      set.status = 400;
      return {
        message: "Invalid request body",
        errors: parsedBody.error.flatten(),
      };
    }

    const createdTransfer = await createTransfer(parsedBody.data);
    set.status = 201;
    return createdTransfer;
  })
  .get("/", () => db.select().from(transfers));
