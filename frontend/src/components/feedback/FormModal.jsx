import React, { useEffect } from "react";
import { X } from "lucide-react";
import Button from "../common/Button";

export default function FormModal({
  isOpen = false,
  title = "Formulir Data",
  onClose = () => {},
  onSubmit = (e) => e.preventDefault(),
  children,
  isLoading = false,
  submitLabel = "Simpan Data",
  cancelLabel = "Batal",
  maxWidth = "max-w-lg",
}) {
  // Lock body scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop Hitam Redup */}
      <div
        className="fixed inset-0 bg-black/60 transition-opacity"
        onClick={!isLoading ? onClose : undefined}
      />

      {/* Modal Dialog Card Bersudut Tajam */}
      <div
        className={`relative bg-white border-2 border-gray-900 rounded-none w-full ${maxWidth} max-h-[90vh] flex flex-col shadow-2xl z-10 overflow-hidden`}
      >
        {/* Header Modal */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between shrink-0 bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-primary rounded-none" />
            <h3 className="text-base font-black uppercase tracking-tight text-gray-900">
              {title}
            </h3>
          </div>
          <button
            type="button"
            disabled={isLoading}
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-none transition-colors disabled:opacity-50"
            aria-label="Tutup Formulir"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Container with Scrollable Body */}
        <form onSubmit={onSubmit} className="flex-1 flex flex-col min-h-0">
          <div className="p-6 space-y-4 overflow-y-auto flex-1">
            {children}
          </div>

          {/* Action Buttons Footer */}
          <div className="px-6 py-4 border-t border-gray-200 bg-slate-50 flex items-center justify-end gap-3 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="md"
              disabled={isLoading}
              onClick={onClose}
            >
              {cancelLabel}
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isLoading}
            >
              {submitLabel}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

