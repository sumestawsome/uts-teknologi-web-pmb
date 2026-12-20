import React from "react";

export default function InputField({
  name,
  label = "",
  type = "text",
  value = "",
  onChange = () => {},
  placeholder = "",
  error = "",
  icon: Icon = null,
  required = false,
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1"
        >
          <span>{label}</span>
          {required && <span className="text-red-600">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3 pointer-events-none text-gray-400">
            <Icon size={18} strokeWidth={2} />
          </div>
        )}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`w-full bg-white border rounded-none py-2 text-sm text-gray-900 outline-none transition-colors
            ${Icon ? "pl-10 pr-3" : "px-3"}
            ${disabled ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed" : ""}
            ${
              error
                ? "border-red-600 focus:border-red-600 focus:ring-1 focus:ring-red-600"
                : "border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary"
            }
          `}
          {...props}
        />
      </div>

      {error && (
        <span className="text-xs font-semibold text-red-600 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
}

