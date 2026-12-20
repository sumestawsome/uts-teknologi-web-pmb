import React from "react";
import { Pencil, Trash2 } from "lucide-react";

export default function DataTable({
  columns = [],
  data = [],
  keyField = "id",
  isLoading = false,
  onEdit = null,
  onDelete = null,
  emptyMessage = "Belum ada data tersedia",
  className = "",
}) {
  const hasActions = Boolean(onEdit || onDelete);

  return (
    <div className={`w-full overflow-x-auto border border-gray-200 rounded-none bg-white ${className}`}>
      <table className="w-full text-left border-collapse text-sm">
        {/* Table Header */}
        <thead>
          <tr className="bg-slate-100 border-b border-gray-300 text-gray-700">
            <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider w-12 text-center">
              No
            </th>
            {columns.map((col, idx) => (
              <th
                key={idx}
                className="py-3 px-4 text-xs font-bold uppercase tracking-wider"
              >
                {col.header}
              </th>
            ))}
            {hasActions && (
              <th className="py-3 px-4 text-xs font-bold uppercase tracking-wider text-right w-28">
                Aksi
              </th>
            )}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y divide-gray-200">
          {isLoading ? (
            // Loading Skeleton Rows
            Array.from({ length: 5 }).map((_, rIdx) => (
              <tr key={rIdx} className="animate-pulse bg-white">
                <td className="py-3.5 px-4 text-center">
                  <div className="h-4 w-4 bg-slate-200 mx-auto rounded-none" />
                </td>
                {columns.map((_, cIdx) => (
                  <td key={cIdx} className="py-3.5 px-4">
                    <div className="h-4 bg-slate-200 rounded-none w-3/4" />
                  </td>
                ))}
                {hasActions && (
                  <td className="py-3.5 px-4 text-right">
                    <div className="h-4 w-12 bg-slate-200 ml-auto rounded-none" />
                  </td>
                )}
              </tr>
            ))
          ) : data.length === 0 ? (
            // Empty State Row
            <tr>
              <td
                colSpan={columns.length + (hasActions ? 2 : 1)}
                className="py-8 px-4 text-center text-sm font-semibold text-gray-400"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            // Data Rows
            data.map((row, index) => (
              <tr
                key={row[keyField] ?? index}
                className="bg-white hover:bg-slate-50 transition-colors"
              >
                <td className="py-3 px-4 text-xs font-bold text-gray-500 text-center">
                  {index + 1}
                </td>
                {columns.map((col, cIdx) => (
                  <td key={cIdx} className="py-3 px-4 text-gray-900 font-medium">
                    {col.render ? col.render(row) : row[col.accessor] ?? "-"}
                  </td>
                ))}
                {hasActions && (
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {onEdit && (
                        <button
                          type="button"
                          onClick={() => onEdit(row)}
                          className="p-1.5 text-primary hover:text-primary-dark hover:bg-primary/10 rounded-none transition-colors"
                          title="Ubah Data"
                          aria-label="Ubah Data"
                        >
                          <Pencil size={15} />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          type="button"
                          onClick={() => onDelete(row)}
                          className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-none transition-colors"
                          title="Hapus Data"
                          aria-label="Hapus Data"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

