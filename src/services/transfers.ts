import { eq } from "drizzle-orm";
import { db } from "../db/client";
import { transfers, users } from "../db/schema";
import { AppError } from "../errors/app-error";

type TransferInput = {
  payerId: number;
  payeeId: number;
  value: number;
  userType: "common" | "merchant";
};

export async function createTransfer(
  input: TransferInput,
): Promise<typeof transfers.$inferSelect> {

  if (input.userType === "merchant") {
    throw new AppError(400, "Merchant users cannot make transfers", "MERCHANT_USER");
  }

  if (input.payerId === input.payeeId) {
    throw new AppError(400, "Payer and payee must be different users", "SAME_USER");
  }

  const [payer] = await db
    .select({ id: users.id, balance: users.balance })
    .from(users)
    .where(eq(users.id, input.payerId))
    .limit(1);

  if (!payer) {
    throw new AppError(404, "Payer user not found", "PAYER_NOT_FOUND");
  }

  const [payee] = await db
    .select({ id: users.id, balance: users.balance })
    .from(users)
    .where(eq(users.id, input.payeeId))
    .limit(1);

  if (!payee) {
    throw new AppError(404, "Payee user not found", "PAYEE_NOT_FOUND");
  }

  if (payer.balance < input.value) {
    throw new AppError(400, "Insufficient balance", "INSUFFICIENT_BALANCE");
  }

  try {
    const createdTransfer = await db.transaction(async (tx) => {
      await tx
        .update(users)
        .set({ balance: payer.balance - input.value })
        .where(eq(users.id, input.payerId));

      await tx
        .update(users)
        .set({ balance: payee.balance + input.value })
        .where(eq(users.id, input.payeeId));

      const [transfer] = await tx
        .insert(transfers)
        .values({
          payerId: input.payerId,
          payeeId: input.payeeId,
          value: input.value,
        })
        .returning();

      if (!transfer) {
        throw new Error("Transfer insert failed");
      }

      return transfer;
    });

    return createdTransfer;
  } catch {
    throw new AppError(500, "Failed to process transfer", "TRANSFER_FAILED");
  }
}
