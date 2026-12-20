import React from "react";

export default function SkeletonCard({
  count = 4,
  type = "card",
  className = "",
}) {
  const items = Array.from({ length: count });

  if (type === "stat") {
    return (
      <>
        {items.map((_, idx) => (
          <div
            key={idx}
            className={`bg-white border border-gray-200 rounded-none p-5 flex items-center justify-between animate-pulse ${className}`}
          >
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-slate-200 rounded-none w-24" />
              <div className="h-8 bg-slate-200 rounded-none w-16" />
              <div className="h-2.5 bg-slate-200 rounded-none w-32" />
            </div>
            <div className="w-12 h-12 bg-slate-200 rounded-none shrink-0" />
          </div>
        ))}
      </>
    );
  }

  if (type === "table-row") {
    return (
      <>
        {items.map((_, idx) => (
          <tr key={idx} className="animate-pulse border-b border-gray-200">
            <td className="py-3 px-4">
              <div className="h-4 bg-slate-200 rounded-none w-4" />
            </td>
            <td className="py-3 px-4">
              <div className="h-4 bg-slate-200 rounded-none w-3/4" />
            </td>
            <td className="py-3 px-4">
              <div className="h-4 bg-slate-200 rounded-none w-1/2" />
            </td>
            <td className="py-3 px-4">
              <div className="h-4 bg-slate-200 rounded-none w-16" />
            </td>
          </tr>
        ))}
      </>
    );
  }

  // Default: 'card'
  return (
    <>
      {items.map((_, idx) => (
        <div
          key={idx}
          className={`bg-white border border-gray-200 rounded-none flex flex-col justify-between overflow-hidden animate-pulse ${className}`}
        >
          <div>
            {/* Top image placeholder */}
            <div className="aspect-video w-full bg-slate-200 border-b border-gray-200" />
            {/* Body */}
            <div className="p-4 space-y-2.5">
              <div className="h-4 bg-slate-200 rounded-none w-3/4" />
              <div className="h-3 bg-slate-200 rounded-none w-full" />
              <div className="h-3 bg-slate-200 rounded-none w-2/3" />
            </div>
          </div>
          {/* Footer */}
          <div className="p-4 pt-0 mt-auto flex items-center justify-between border-t border-gray-100 pt-3">
            <div className="h-5 bg-slate-200 rounded-none w-20" />
            <div className="h-8 bg-slate-200 rounded-none w-20" />
          </div>
        </div>
      ))}
    </>
  );
}

