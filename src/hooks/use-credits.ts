"use client";

import { useState, useEffect, useCallback } from "react";

interface CreditBalance {
  credits: number | null;
  tier: string;
  canProcess: boolean;
  resetAt: string;
}

export function useCredits() {
  const [balance, setBalance] = useState<CreditBalance | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/credits/check");
      if (res.ok) {
        const data = await res.json();
        setBalance(data);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { balance, loading, refresh };
}
