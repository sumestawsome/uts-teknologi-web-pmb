import React, { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";
import Button from "../common/Button";

export default function ConfirmModal({
  isOpen = false,
  title = "Konfirmasi Tindakan",
  message = "Apakah Anda yakin ingin melanjutkan tindakan ini?",
  confirmLabel = "Konfirmasi",
  cancelLabel = "Batal",
  variant = "danger",
  isLoading = false,
  onConfirm = () => {},
  onClose = () => {},
}) {
  // Lock body scroll when modal is open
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
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 transition-opacity"
        onClick={!isLoading ? onClose : undefined}
      />

      {/* Modal Dialog Card */}
      <div className="relative bg-white border-2 border-gray-900 rounded-none w-full max-w-md p-6 shadow-2xl z-10">
        {/* Close Button Top Right */}
        <button
          type="button"
          disabled={isLoading}
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-none transition-colors disabled:opacity-50"
          aria-label="Tutup Dialog"
        >
          <X size={18} />
        </button>

        {/* Content */}
        <div className="flex items-start gap-4">
          <div
            className={`p-3 shrink-0 rounded-none border ${
              variant === "danger"
                ? "bg-red-50 border-red-200 text-red-600"
                : "bg-primary/10 border-primary/20 text-primary-dark"
            }`}
          >
            <AlertTriangle size={24} />
          </div>

          <div className="flex-1 min-w-0 pr-4">
            <h3 className="text-base font-black uppercase tracking-tight text-gray-900">
              {title}
            </h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <Button
            variant="outline"
            size="md"
            disabled={isLoading}
            onClick={onClose}
          >
            {cancelLabel}
          </Button>

          <Button
            variant={variant}
            size="md"
            isLoading={isLoading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

