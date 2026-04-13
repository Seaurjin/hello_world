import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BillingActions } from "@/components/dashboard/billing-actions";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "billing" });
  return { title: t("title") };
}

export default async function BillingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect(`/${locale}/auth/signin`);

  const t = await getTranslations({ locale, namespace: "billing" });

  const [subscription, creditBalance] = await Promise.all([
    prisma.subscription.findUnique({ where: { userId: session.user.id } }),
    prisma.creditBalance.findUnique({ where: { userId: session.user.id } }),
  ]);

  const tier = creditBalance?.tier ?? "free";
  const tierLabel = { free: "Free", pro: "Pro", business: "Business" }[tier] ?? "Free";

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      <Card>
        <CardHeader>
          <CardTitle>{t("currentPlan")}</CardTitle>
          <CardDescription>{t("noPlan")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Plan</span>
            <Badge variant={tier === "free" ? "secondary" : "default"}>
              {tierLabel}
            </Badge>
          </div>

          {creditBalance && tier !== "business" && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Credits remaining</span>
              <span className="font-medium">{creditBalance.credits}</span>
            </div>
          )}

          {subscription?.currentPeriodEnd && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{t("nextBilling")}</span>
              <span className="font-medium">{formatDate(subscription.currentPeriodEnd)}</span>
            </div>
          )}

          {subscription?.status && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Status</span>
              <Badge variant={subscription.status === "active" ? "success" : "destructive"}>
                {subscription.status}
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>

      <BillingActions hasSubscription={!!subscription?.stripeCustomerId} tier={tier} />
    </div>
  );
}
