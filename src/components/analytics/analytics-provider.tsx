"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

interface AnalyticsContextType {
  hasConsent: boolean;
}

const AnalyticsContext = createContext<AnalyticsContextType>({ hasConsent: false });

export function useAnalyticsContext() {
  return useContext(AnalyticsContext);
}

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    const consent = document.cookie
      .split("; ")
      .find((row) => row.startsWith("cookie-consent="));
    setHasConsent(consent?.split("=")[1] === "accepted");
  }, []);

  return (
    <AnalyticsContext.Provider value={{ hasConsent }}>
      {hasConsent && gaId && <GoogleAnalytics gaId={gaId} />}
      {children}
    </AnalyticsContext.Provider>
  );
}
