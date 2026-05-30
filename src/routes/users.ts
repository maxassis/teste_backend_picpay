import { Elysia } from "elysia";
import { z } from "zod";
import { db } from "../db/client";
import { users } from "../db/schema";
import { AppError } from "../errors/app-error";

const createUserSchema = z.object({
  fullName: z.string().min(3),
  document: z.string().min(11),
  email: z.email(),
  password: z.string().min(6),
  userType: z.enum(["common", "merchant"]),
  balance: z.number().min(0).optional(),
});

export const usersRoutes = new Elysia({ prefix: "/users" })
  .post("/", async ({ body, set }) => {
    const parsedBody = createUserSchema.safeParse(body);

    if (!parsedBody.success) {
      set.status = 400;
      return {
        message: "Invalid request body",
        errors: parsedBody.error.flatten(),
      };
    }

    const payload = parsedBody.data;
    try {
      const [createdUser] = await db
        .insert(users)
        .values({
          fullName: payload.fullName,
          document: payload.document,
          email: payload.email,
          password: payload.password,
          userType: payload.userType,
          balance: payload.balance ?? 0,
        })
        .returning();

      if (!createdUser) {
        throw new AppError(500, "Failed to create user", "USER_CREATE_FAILED");
      }

      set.status = 201;
      return createdUser;
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      const message = error instanceof Error ? error.message : "";
      if (message.includes("users_email_unique")) {
        throw new AppError(409, "Email already in use", "EMAIL_ALREADY_EXISTS");
      }

      if (message.includes("users_document_unique")) {
        throw new AppError(409, "Document already in use", "DOCUMENT_ALREADY_EXISTS");
      }

      throw new AppError(500, "Failed to create user", "USER_CREATE_FAILED");
    }
  })
  .get("/", () => db.select().from(users));
