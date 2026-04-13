import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getBalance, deductCredit, hasCredits } from "@/lib/credits";
import { z } from "zod";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const balance = await getBalance(session.user.id);
  const canProcess = await hasCredits(session.user.id);

  return NextResponse.json({
    credits: balance.tier === "business" ? null : balance.credits,
    tier: balance.tier,
    canProcess,
    resetAt: balance.resetAt.toISOString(),
  });
}

const deductSchema = z.object({
  action: z.string().default("bg_removal"),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = deductSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const result = await deductCredit(
    session.user.id,
    parsed.data.action,
    parsed.data.metadata as Record<string, unknown> | undefined
  );

  if (!result.success) {
    return NextResponse.json(
      { error: "Insufficient credits", code: "NO_CREDITS" },
      { status: 402 }
    );
  }

  return NextResponse.json({ success: true, remainingCredits: result.remainingCredits });
}
