import { Prisma } from "@prisma/client";
import { prisma } from "./prisma";

export async function getBalance(userId: string) {
  let balance = await prisma.creditBalance.findUnique({
    where: { userId },
  });

  if (!balance) {
    const resetAt = new Date();
    resetAt.setMonth(resetAt.getMonth() + 1);
    balance = await prisma.creditBalance.create({
      data: { userId, credits: 5, tier: "free", resetAt },
    });
  }

  return balance;
}

export async function hasCredits(userId: string): Promise<boolean> {
  const balance = await getBalance(userId);
  if (balance.tier === "business") return true;
  return balance.credits > 0;
}

export async function deductCredit(
  userId: string,
  action: string,
  metadata?: Record<string, unknown> | null
): Promise<{ success: boolean; remainingCredits: number }> {
  const balance = await getBalance(userId);
  const jsonMeta = metadata ? (metadata as Prisma.InputJsonValue) : Prisma.JsonNull;

  if (balance.tier === "business") {
    await prisma.usageLog.create({
      data: { userId, action, creditsUsed: 0, metadata: jsonMeta },
    });
    return { success: true, remainingCredits: Infinity };
  }

  if (balance.credits <= 0) {
    return { success: false, remainingCredits: 0 };
  }

  const [updated] = await prisma.$transaction([
    prisma.creditBalance.update({
      where: { userId, credits: { gte: 1 } },
      data: { credits: { decrement: 1 } },
    }),
    prisma.usageLog.create({
      data: { userId, action, creditsUsed: 1, metadata: jsonMeta },
    }),
  ]);

  return { success: true, remainingCredits: updated.credits };
}

export async function resetCredits(userId: string, tier: string, credits: number) {
  const resetAt = new Date();
  resetAt.setMonth(resetAt.getMonth() + 1);

  await prisma.creditBalance.upsert({
    where: { userId },
    update: { credits, tier, resetAt },
    create: { userId, credits, tier, resetAt },
  });
}
