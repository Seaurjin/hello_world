"use client";

import { useCallback } from "react";

type EventName =
  | "image_uploaded"
  | "background_removed"
  | "subscription_started"
  | "subscription_canceled"
  | "credit_limit_reached"
  | "file_downloaded";

interface EventParams {
  [key: string]: string | number | boolean | undefined;
}

export function useAnalytics() {
  const trackEvent = useCallback((name: EventName, params?: EventParams) => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", name, params);
    }
  }, []);

  return { trackEvent };
}
