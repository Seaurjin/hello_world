"use client";

import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

interface ImagePreviewProps {
  originalUrl: string;
  resultUrl: string;
}

export function ImagePreview({ originalUrl, resultUrl }: ImagePreviewProps) {
  return (
    <div className="rounded-xl overflow-hidden border shadow-sm">
      <ReactCompareSlider
        itemOne={
          <ReactCompareSliderImage src={originalUrl} alt="Original" style={{ objectFit: "contain" }} />
        }
        itemTwo={
          <ReactCompareSliderImage
            src={resultUrl}
            alt="Background removed"
            style={{
              objectFit: "contain",
              backgroundImage:
                "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZTVlN2ViIi8+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNlNWU3ZWIiLz48cmVjdCB4PSIxMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZjNmNGY2Ii8+PHJlY3QgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2YzZjRmNiIvPjwvc3ZnPg==')",
            }}
          />
        }
        style={{ height: 400 }}
      />
      <div className="flex justify-between px-4 py-2 bg-muted/50 text-xs text-muted-foreground">
        <span>Original ←</span>
        <span>→ Background Removed</span>
      </div>
    </div>
  );
}
