"use client";

import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { Zap } from "lucide-react";

interface CreditDisplayProps {
  credits: number | null;
  tier: string;
}

export function CreditDisplay({ credits, tier }: CreditDisplayProps) {
  const t = useTranslations("dashboard.credits");

  if (tier === "business") {
    return (
      <Badge variant="success" className="gap-1">
        <Zap className="h-3 w-3" />
        {t("unlimited")}
      </Badge>
    );
  }

  if (credits === 0) {
    return (
      <Link href="/pricing">
        <Badge variant="destructive" className="gap-1 cursor-pointer hover:opacity-80">
          <Zap className="h-3 w-3" />
          {t("none")}
        </Badge>
      </Link>
    );
  }

  const variant = credits !== null && credits <= 2 ? "destructive" : "secondary";

  return (
    <Badge variant={variant} className="gap-1">
      <Zap className="h-3 w-3" />
      {t("remaining", { count: credits ?? "∞" })}
    </Badge>
  );
}
