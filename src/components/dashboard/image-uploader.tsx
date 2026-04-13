"use client";

import { useDropzone } from "react-dropzone";
import { useTranslations } from "next-intl";
import { Upload, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE } from "@/lib/constants";
import { toast } from "sonner";

interface ImageUploaderProps {
  onFileSelected: (file: File) => void;
  disabled?: boolean;
}

export function ImageUploader({ onFileSelected, disabled }: ImageUploaderProps) {
  const t = useTranslations("dashboard");

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/jpeg": [], "image/png": [], "image/webp": [] },
    maxSize: MAX_FILE_SIZE,
    maxFiles: 1,
    disabled,
    onDropAccepted: ([file]) => {
      onFileSelected(file);
    },
    onDropRejected: (rejections) => {
      const reason = rejections[0]?.errors[0]?.code;
      if (reason === "file-too-large") {
        toast.error("File is too large. Maximum 10MB.");
      } else if (reason === "file-invalid-type") {
        toast.error("Invalid file type. Use JPEG, PNG, or WebP.");
      } else {
        toast.error("Could not upload file.");
      }
    },
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-colors",
        isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
          {isDragActive ? (
            <ImageIcon className="h-8 w-8 text-primary" />
          ) : (
            <Upload className="h-8 w-8 text-primary" />
          )}
        </div>
        <div>
          <p className="text-lg font-medium text-foreground">
            {isDragActive ? "Drop your image here" : t("upload.title")}
          </p>
          <p className="text-sm text-muted-foreground mt-1">{t("upload.subtitle")}</p>
          <p className="text-xs text-muted-foreground mt-2">{t("upload.formats")}</p>
        </div>
      </div>
    </div>
  );
}
