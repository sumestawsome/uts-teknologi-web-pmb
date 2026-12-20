import React from "react";
import { Loader2 } from "lucide-react";

export default function LoadingSpinner({
  size = "md",
  label = "Memuat data...",
  fullScreen = false,
  className = "",
}) {
  const iconSize = size === "sm" ? 18 : size === "lg" ? 36 : 24;

  const content = (
    <div
      className={`flex flex-col items-center justify-center gap-2.5 text-center ${className}`}
    >
      <Loader2
        size={iconSize}
        className="animate-spin text-primary shrink-0"
        strokeWidth={2.5}
      />
      {label && (
        <p className="text-xs font-bold uppercase tracking-wider text-gray-600">
          {label}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-[360px] w-full flex items-center justify-center p-8 bg-surface-muted">
        {content}
      </div>
    );
  }

  return content;
}

