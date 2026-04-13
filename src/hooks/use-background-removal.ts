"use client";

import { useState, useCallback } from "react";
import { toast } from "sonner";

interface RemovalState {
  isLoading: boolean;
  progress: number;
  stage: "idle" | "loading-model" | "processing" | "done" | "error";
  resultUrl: string | null;
  error: string | null;
}

export function useBackgroundRemoval() {
  const [state, setState] = useState<RemovalState>({
    isLoading: false,
    progress: 0,
    stage: "idle",
    resultUrl: null,
    error: null,
  });

  const removeBackground = useCallback(async (file: File): Promise<string | null> => {
    setState({ isLoading: true, progress: 0, stage: "loading-model", resultUrl: null, error: null });

    try {
      // Try client-side removal first
      setState((s) => ({ ...s, stage: "loading-model", progress: 10 }));

      const { removeBackground: imglyRemoveBg } = await import("@imgly/background-removal");

      setState((s) => ({ ...s, stage: "processing", progress: 40 }));

      const resultBlob = await imglyRemoveBg(file, {
        progress: (key: string, current: number, total: number) => {
          const pct = Math.round((current / total) * 50) + 40;
          setState((s) => ({ ...s, progress: Math.min(pct, 90) }));
        },
      });

      const url = URL.createObjectURL(resultBlob);
      setState({ isLoading: false, progress: 100, stage: "done", resultUrl: url, error: null });
      return url;
    } catch (clientErr) {
      console.warn("Client-side removal failed, falling back to server:", clientErr);
      return removeBackgroundServerSide(file, setState);
    }
  }, []);

  const reset = useCallback(() => {
    setState({ isLoading: false, progress: 0, stage: "idle", resultUrl: null, error: null });
  }, []);

  return { ...state, removeBackground, reset };
}

async function removeBackgroundServerSide(
  file: File,
  setState: React.Dispatch<React.SetStateAction<RemovalState>>
): Promise<string | null> {
  setState((s) => ({ ...s, stage: "processing", progress: 30 }));

  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch("/api/remove-bg", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Processing failed" }));
    setState((s) => ({ ...s, isLoading: false, stage: "error", error: err.error }));
    toast.error(err.error);
    return null;
  }

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  setState({ isLoading: false, progress: 100, stage: "done", resultUrl: url, error: null });
  return url;
}
