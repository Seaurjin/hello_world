"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { ExternalLink, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface BillingActionsProps {
  hasSubscription: boolean;
  tier: string;
}

export function BillingActions({ hasSubscription, tier }: BillingActionsProps) {
  const [loading, setLoading] = useState(false);

  const openPortal = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/portal", { method: "POST" });
      const { url } = await res.json();
      if (url) window.location.href = url;
      else toast.error("Could not open billing portal");
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (!hasSubscription || tier === "free") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Upgrade your plan</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Unlock more credits and premium features with a Pro or Business plan.
          </p>
          <Button asChild>
            <Link href="/pricing">
              View Pricing Plans
              <ExternalLink className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Subscription</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Update payment method, change plan, or cancel your subscription.
        </p>
        <Button onClick={openPortal} disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ExternalLink className="h-4 w-4" />}
          Open Billing Portal
        </Button>
      </CardContent>
    </Card>
  );
}
