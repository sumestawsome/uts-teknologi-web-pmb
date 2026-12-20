import React, { useRef } from "react";
import { Upload, Trash2, Image as ImageIcon } from "lucide-react";

export default function ImageUploadInput({
  name,
  label = "Unggah Berkas Gambar",
  value = null,
  onChange = () => {},
  onRemove = () => {},
  error = "",
  accept = "image/jpeg,image/png,image/webp",
  disabled = false,
  className = "",
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange(file);
    }
  };

  const previewUrl =
    typeof value === "string"
      ? value
      : value instanceof File
      ? URL.createObjectURL(value)
      : null;

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-xs font-bold uppercase tracking-wider text-gray-700">
          {label}
        </label>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        id={name}
        name={name}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        disabled={disabled}
        className="hidden"
      />

      {/* Preview or Drop Area */}
      {previewUrl ? (
        <div className="relative inline-block border border-gray-300 rounded-none bg-slate-50 p-2 max-w-xs">
          <img
            src={previewUrl}
            alt="Pratinjau Berkas"
            className="w-full aspect-video object-cover rounded-none border border-gray-200"
          />
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="text-xs text-gray-500 truncate">
              {value instanceof File ? value.name : "Gambar Terunggah"}
            </span>
            <button
              type="button"
              onClick={() => {
                if (fileInputRef.current) fileInputRef.current.value = "";
                onRemove();
              }}
              disabled={disabled}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-none transition-colors"
            >
              <Trash2 size={13} />
              <span>Hapus</span>
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={() => !disabled && fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-none p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-white ${
            disabled ? "opacity-50 cursor-not-allowed bg-gray-50 border-gray-200" : ""
          } ${
            error
              ? "border-red-600 bg-red-50/40 hover:bg-red-50/70"
              : "border-gray-300 hover:border-primary hover:bg-slate-50"
          }`}
        >
          <div className="p-3 bg-slate-100 text-gray-400 mb-2 rounded-none">
            <Upload size={22} />
          </div>
          <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">
            Klik untuk memilih berkas gambar
          </p>
          <p className="text-[11px] text-gray-500 mt-1">
            Mendukung format JPG, JPEG, atau PNG (Maks. 2 MB)
          </p>
        </div>
      )}

      {error && (
        <span className="text-xs font-semibold text-red-600 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
}

