import { NextRequest, NextResponse } from "next/server";
import { stripe as getStripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { resetCredits } from "@/lib/credits";
import { getTierByPriceId } from "@/config/pricing";
import { TIER_CREDITS } from "@/lib/constants";
import type Stripe from "stripe";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  const stripe = getStripe();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET ?? ""
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        if (!userId || !session.customer) break;

        const tier = session.subscription
          ? await getSubscriptionTier(session.subscription as string)
          : "free";

        await prisma.subscription.upsert({
          where: { userId },
          update: {
            stripeCustomerId: session.customer as string,
            stripeSubscriptionId: session.subscription as string | undefined,
            status: "active",
          },
          create: {
            userId,
            stripeCustomerId: session.customer as string,
            stripeSubscriptionId: session.subscription as string | undefined,
            stripePriceId: session.line_items?.data[0]?.price?.id,
            status: "active",
          },
        });

        const credits = TIER_CREDITS[tier as keyof typeof TIER_CREDITS];
        await resetCredits(userId, tier, typeof credits === "number" ? credits : 999999);
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;
        const sub = await prisma.subscription.findUnique({
          where: { stripeCustomerId: customerId },
        });
        if (!sub) break;

        const tier = await getSubscriptionTier((invoice as unknown as { subscription: string }).subscription);
        const credits = TIER_CREDITS[tier as keyof typeof TIER_CREDITS];

        await prisma.subscription.update({
          where: { stripeCustomerId: customerId },
          data: {
            status: "active",
            currentPeriodEnd: new Date((invoice.lines.data[0]?.period?.end ?? 0) * 1000),
          },
        });

        await resetCredits(sub.userId, tier, typeof credits === "number" ? credits : 999999);
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        await prisma.subscription.updateMany({
          where: { stripeCustomerId: customerId },
          data: {
            status: subscription.status,
            stripePriceId: subscription.items.data[0]?.price?.id,
            currentPeriodEnd: new Date(((subscription as unknown as { current_period_end: number }).current_period_end ?? 0) * 1000),
            cancelAtPeriodEnd: subscription.cancel_at_period_end,
          },
        });
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;
        const sub = await prisma.subscription.findUnique({
          where: { stripeCustomerId: customerId },
        });
        if (!sub) break;

        await prisma.subscription.update({
          where: { stripeCustomerId: customerId },
          data: { status: "canceled" },
        });

        await resetCredits(sub.userId, "free", TIER_CREDITS.free);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;

        await prisma.subscription.updateMany({
          where: { stripeCustomerId: customerId },
          data: { status: "past_due" },
        });
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Webhook handler error:", err);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}

async function getSubscriptionTier(subscriptionId: string): Promise<string> {
  try {
    const stripe = getStripe();
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    const priceId = subscription.items.data[0]?.price?.id;
    if (!priceId) return "free";
    const tier = getTierByPriceId(priceId);
    return tier?.id ?? "free";
  } catch {
    return "free";
  }
}
