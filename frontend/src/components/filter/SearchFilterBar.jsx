import React from "react";
import { Search, RotateCcw } from "lucide-react";

export default function SearchFilterBar({
  searchValue = "",
  onSearchChange = () => {},
  searchPlaceholder = "Cari data...",
  filterValue = "",
  onFilterChange = () => {},
  filterOptions = [],
  filterPlaceholder = "-- Semua Kategori --",
  onReset = null,
  className = "",
}) {
  return (
    <div
      className={`bg-white border border-gray-200 rounded-none p-4 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between ${className}`}
    >
      {/* Search Input Box */}
      <div className="relative flex-1 flex items-center">
        <div className="absolute left-3 pointer-events-none text-gray-400">
          <Search size={18} strokeWidth={2} />
        </div>
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full bg-white border border-gray-300 rounded-none pl-10 pr-4 py-2 text-sm text-gray-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
        />
      </div>

      {/* Filter and Action Controls */}
      <div className="flex items-center gap-3 shrink-0">
        {filterOptions.length > 0 && (
          <select
            value={filterValue}
            onChange={(e) => onFilterChange(e.target.value)}
            className="bg-white border border-gray-300 rounded-none px-3 py-2 text-sm text-gray-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary min-w-[180px] transition-colors"
          >
            <option value="">{filterPlaceholder}</option>
            {filterOptions.map((opt, idx) => (
              <option key={idx} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        )}

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 text-xs font-bold uppercase tracking-wider rounded-none transition-colors"
            title="Reset Pencarian & Penyaringan"
          >
            <RotateCcw size={14} />
            <span className="hidden sm:inline">Reset</span>
          </button>
        )}
      </div>
    </div>
  );
}

