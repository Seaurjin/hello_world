"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import { ImageUploader } from "@/components/dashboard/image-uploader";
import { ProcessingIndicator } from "@/components/dashboard/processing-indicator";
import { ImagePreview } from "@/components/dashboard/image-preview";
import { CreditDisplay } from "@/components/dashboard/credit-display";
import { Button } from "@/components/ui/button";
import { useBackgroundRemoval } from "@/hooks/use-background-removal";
import { useAnalytics } from "@/hooks/use-analytics";
import { Download, RotateCcw, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@/i18n/navigation";

export default function DashboardPage() {
  const t = useTranslations("dashboard");
  const { data: session } = useSession();
  const { trackEvent } = useAnalytics();
  const { isLoading, progress, stage, resultUrl, error, removeBackground, reset } =
    useBackgroundRemoval();

  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [creditDeducted, setCreditDeducted] = useState(false);

  const handleFileSelected = useCallback(
    async (file: File) => {
      const canProcess = await fetch("/api/credits/check").then((r) => r.json());

      if (!canProcess.canProcess) {
        toast.error("No credits remaining. Please upgrade your plan.");
        trackEvent("credit_limit_reached", { tier: session?.user?.tier });
        return;
      }

      const url = URL.createObjectURL(file);
      setOriginalUrl(url);
      setCreditDeducted(false);

      trackEvent("image_uploaded", {
        file_size: file.size,
        file_type: file.type,
      });

      const startTime = Date.now();
      const result = await removeBackground(file);

      if (result) {
        const processingTime = Date.now() - startTime;

        // Deduct credit after successful processing
        const deductRes = await fetch("/api/credits/check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "bg_removal",
            metadata: { fileSize: file.size, fileType: file.type, processingTimeMs: processingTime },
          }),
        });

        if (deductRes.ok) {
          setCreditDeducted(true);
          trackEvent("background_removed", {
            success: true,
            processing_time_ms: processingTime,
          });
        }
      } else {
        trackEvent("background_removed", { success: false });
      }
    },
    [removeBackground, trackEvent, session]
  );

  const handleDownload = () => {
    if (!resultUrl) return;
    const a = document.createElement("a");
    a.href = resultUrl;
    a.download = "background-removed.png";
    a.click();
    trackEvent("file_downloaded");
  };

  const handleReset = () => {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    setOriginalUrl(null);
    setCreditDeducted(false);
    reset();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">{t("title")}</h1>
        <CreditDisplay
          credits={session?.user?.credits ?? 0}
          tier={session?.user?.tier ?? "free"}
        />
      </div>

      {stage === "idle" && (
        <ImageUploader onFileSelected={handleFileSelected} disabled={isLoading} />
      )}

      {(stage === "loading-model" || stage === "processing") && (
        <div className="border rounded-2xl p-6 bg-card">
          <ProcessingIndicator stage={stage} progress={progress} />
        </div>
      )}

      {stage === "error" && (
        <div className="border border-destructive rounded-2xl p-6 bg-destructive/5 flex items-center gap-4">
          <AlertCircle className="h-6 w-6 text-destructive shrink-0" />
          <div>
            <p className="font-medium text-destructive">Processing failed</p>
            <p className="text-sm text-muted-foreground">{error}</p>
          </div>
          <Button variant="outline" size="sm" onClick={handleReset} className="ms-auto">
            Try again
          </Button>
        </div>
      )}

      {stage === "done" && originalUrl && resultUrl && (
        <div className="space-y-4">
          <ImagePreview originalUrl={originalUrl} resultUrl={resultUrl} />
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" />
              {t("tryAnother")}
            </Button>
            <Button onClick={handleDownload}>
              <Download className="h-4 w-4" />
              {t("downloadPng")}
            </Button>
          </div>
        </div>
      )}

      {session?.user?.tier === "free" && (
        <div className="rounded-xl border bg-primary/5 p-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Need more credits? Upgrade to Pro for 100 credits/month.
          </p>
          <Button size="sm" asChild>
            <Link href="/pricing">Upgrade</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
