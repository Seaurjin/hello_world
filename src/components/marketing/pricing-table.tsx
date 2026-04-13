"use client";

import { useTranslations } from "next-intl";
import { pricingTiers } from "@/config/pricing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { toast } from "sonner";
import { useState } from "react";
import { useAnalytics } from "@/hooks/use-analytics";

export function PricingTable() {
  const t = useTranslations("pricing");
  const { data: session } = useSession();
  const router = useRouter();
  const locale = useLocale();
  const { trackEvent } = useAnalytics();
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (tier: typeof pricingTiers[0]) => {
    if (!session) {
      router.push(`/${locale}/auth/signin`);
      return;
    }

    if (!tier.stripePriceId) return;

    setLoading(tier.id);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId: tier.stripePriceId }),
      });
      const data = await res.json();
      if (data.url) {
        trackEvent("subscription_started", { tier: tier.id, price: tier.price });
        window.location.href = data.url;
      } else {
        toast.error("Could not start checkout");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(null);
    }
  };

  return (
    <section className="py-24 bg-background" id="pricing">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("title")}</h2>
          <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative rounded-2xl border p-8 flex flex-col ${
                tier.highlighted ? "border-primary shadow-lg shadow-primary/20 scale-105" : "bg-card"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 inset-x-0 flex justify-center">
                  <Badge className="px-4 py-1">{t("popular")}</Badge>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-1">{t(`${tier.id}.name` as Parameters<typeof t>[0])}</h3>
                <p className="text-sm text-muted-foreground">{t(`${tier.id}.description` as Parameters<typeof t>[0])}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold">${tier.price}</span>
                  {tier.price > 0 && <span className="text-muted-foreground pb-1">{t("monthly")}</span>}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {tier.credits === null ? t("unlimited") : tier.credits} {t("credits")}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <Check className="h-4 w-4 text-green-500 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={tier.highlighted ? "default" : "outline"}
                className="w-full"
                onClick={() => tier.id === "free" ? router.push(`/${locale}/auth/signup`) : handleSubscribe(tier)}
                disabled={loading === tier.id}
              >
                {tier.id === "free" ? t("getStarted") : t("upgrade")}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
