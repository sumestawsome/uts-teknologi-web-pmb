import React from "react";

// LOOKUP DICTIONARY ANTI-JIT PURGE (WAJIB EKSPLISIT SESUAI ATURAN SEMANTIK)
const BADGE_VARIANTS = {
  // Standar Varian Status PMB
  Lulus: "bg-emerald-100 text-emerald-800 border-emerald-500",
  Menunggu: "bg-amber-100 text-amber-800 border-amber-500",
  "Tidak Lulus": "bg-red-100 text-red-800 border-red-500",
  // Standar Kode Teknis
  success: "bg-emerald-100 text-emerald-800 border-emerald-500",
  warning: "bg-amber-100 text-amber-800 border-amber-500",
  danger: "bg-red-100 text-red-800 border-red-500",
  info: "bg-blue-100 text-blue-800 border-blue-500",
  neutral: "bg-slate-100 text-slate-800 border-slate-400",
};

export default function StatusBadge({
  variant = "neutral",
  label = "",
  status = "",
  className = "",
}) {
  const effectiveKey = status || label || variant;
  const badgeStyle = BADGE_VARIANTS[effectiveKey] || BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider border rounded-none shrink-0 ${badgeStyle} ${className}`}
    >
      {label || status || variant}
    </span>
  );
}
