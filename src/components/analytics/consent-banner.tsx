"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const CONSENT_COOKIE = "cookie-consent";

export function ConsentBanner() {
  const t = useTranslations("consent");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${CONSENT_COOKIE}=`));
    if (!consent) setVisible(true);
  }, []);

  const setConsent = (accepted: boolean) => {
    const value = accepted ? "accepted" : "rejected";
    const maxAge = 365 * 24 * 60 * 60;
    document.cookie = `${CONSENT_COOKIE}=${value}; max-age=${maxAge}; path=/; SameSite=Lax`;
    setVisible(false);

    if (accepted && typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
      });
    }
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4">
      <div className="max-w-2xl mx-auto bg-card border rounded-xl shadow-lg p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <p className="flex-1 text-sm text-muted-foreground">{t("message")}</p>
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={() => setConsent(false)}>
            {t("reject")}
          </Button>
          <Button size="sm" onClick={() => setConsent(true)}>
            {t("accept")}
          </Button>
        </div>
      </div>
    </div>
  );
}
