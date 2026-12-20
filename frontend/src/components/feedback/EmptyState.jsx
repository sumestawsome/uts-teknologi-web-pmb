import React from "react";
import { FolderOpen } from "lucide-react";
import Button from "../common/Button";

export default function EmptyState({
  title = "Data Tidak Ditemukan",
  description = "Coba periksa kembali kata kunci pencarian Anda atau tambahkan entitas baru.",
  icon: Icon = null,
  actionLabel = "",
  onAction = null,
  className = "",
}) {
  const StateIcon = Icon || FolderOpen;

  return (
    <div
      className={`border-2 border-dashed border-gray-300 rounded-none p-8 sm:p-12 text-center flex flex-col items-center justify-center bg-white my-6 ${className}`}
    >
      <div className="p-4 bg-slate-100 text-gray-400 mb-4 rounded-none border border-gray-200">
        <StateIcon size={36} strokeWidth={1.75} />
      </div>

      <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-gray-900 mb-1">
        {title}
      </h3>

      {description && (
        <p className="text-xs sm:text-sm text-gray-500 max-w-md mb-6 leading-relaxed">
          {description}
        </p>
      )}

      {actionLabel && onAction && (
        <Button variant="primary" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

