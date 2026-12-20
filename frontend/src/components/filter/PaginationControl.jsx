import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PaginationControl({
  currentPage = 1,
  totalPages = 1,
  onPageChange = () => {},
  disabled = false,
  className = "",
}) {
  if (totalPages <= 1) return null;

  // Generate visible page numbers
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      let start = Math.max(1, currentPage - 2);
      let end = Math.min(totalPages, start + maxVisible - 1);

      if (end - start < maxVisible - 1) {
        start = Math.max(1, end - maxVisible + 1);
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }
    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div
      className={`flex items-center justify-center gap-1 my-6 select-none ${className}`}
    >
      {/* Previous Page Button */}
      <button
        type="button"
        disabled={currentPage <= 1 || disabled}
        onClick={() => onPageChange(currentPage - 1)}
        className="h-9 px-3 border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed rounded-none text-sm font-semibold flex items-center gap-1 text-gray-700 transition-colors"
        aria-label="Halaman Sebelumnya"
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:inline">Sebelumnya</span>
      </button>

      {/* Page Numbers */}
      {pages.map((p) => {
        const isActive = p === currentPage;
        return (
          <button
            key={p}
            type="button"
            disabled={disabled}
            onClick={() => onPageChange(p)}
            className={`h-9 min-w-[36px] px-3 border rounded-none text-sm font-bold transition-colors ${
              isActive
                ? "bg-primary text-white border-primary"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
          >
            {p}
          </button>
        );
      })}

      {/* Next Page Button */}
      <button
        type="button"
        disabled={currentPage >= totalPages || disabled}
        onClick={() => onPageChange(currentPage + 1)}
        className="h-9 px-3 border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed rounded-none text-sm font-semibold flex items-center gap-1 text-gray-700 transition-colors"
        aria-label="Halaman Berikutnya"
      >
        <span className="hidden sm:inline">Berikutnya</span>
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

