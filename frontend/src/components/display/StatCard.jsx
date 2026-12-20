import React from "react";

export default function StatCard({
  title = "",
  value = 0,
  subtitle = "",
  icon: Icon = null,
  trend = null,
  className = "",
}) {
  return (
    <div
      className={`bg-white border border-gray-200 rounded-none p-5 flex items-center justify-between gap-4 transition-all hover:border-gray-300 ${className}`}
    >
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 truncate">
          {title}
        </p>
        <p className="text-3xl font-black text-gray-900 tracking-tight mt-1 truncate">
          {value}
        </p>
        {(subtitle || trend) && (
          <div className="flex items-center gap-2 mt-1 text-xs">
            {trend && (
              <span
                className={`font-bold ${
                  trend.direction === "up" ? "text-emerald-700" : "text-red-700"
                }`}
              >
                {trend.text}
              </span>
            )}
            {subtitle && (
              <span className="text-gray-500 truncate">{subtitle}</span>
            )}
          </div>
        )}
      </div>

      {Icon && (
        <div className="p-3 bg-primary/10 border border-primary/20 text-primary-dark rounded-none shrink-0">
          <Icon size={24} strokeWidth={2} />
        </div>
      )}
    </div>
  );
}

