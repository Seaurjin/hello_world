"use client";

import { useTranslations } from "next-intl";
import { Loader2 } from "lucide-react";

interface ProcessingIndicatorProps {
  stage: "loading-model" | "processing" | "idle" | "done" | "error";
  progress: number;
}

export function ProcessingIndicator({ stage, progress }: ProcessingIndicatorProps) {
  const t = useTranslations("dashboard");

  if (stage !== "loading-model" && stage !== "processing") return null;

  const label = stage === "loading-model" ? t("modelLoading") : t("processing");

  return (
    <div className="flex flex-col items-center gap-4 py-8">
      <Loader2 className="h-10 w-10 text-primary animate-spin" />
      <p className="text-sm font-medium text-foreground">{label}</p>
      <div className="w-full max-w-xs bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">{progress}%</p>
    </div>
  );
}
