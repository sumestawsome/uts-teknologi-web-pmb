import React from "react";
import { Loader2 } from "lucide-react";

// LOOKUP DICTIONARY ANTI-JIT PURGE (WAJIB EKSPLISIT)
const BUTTON_VARIANTS = {
  primary: "bg-primary text-white border-primary hover:bg-primary-dark active:bg-primary-dark",
  secondary: "bg-secondary text-white border-secondary hover:bg-secondary-dark active:bg-secondary-dark",
  danger: "bg-red-600 text-white border-red-600 hover:bg-red-700 active:bg-red-800",
  outline: "bg-transparent text-primary border-primary hover:bg-primary/10 active:bg-primary/20",
  ghost: "bg-transparent text-gray-700 border-transparent hover:bg-gray-100 hover:border-gray-200",
};

const BUTTON_SIZES = {
  sm: "px-3 py-1.5 text-xs font-semibold gap-1.5",
  md: "px-4 py-2 text-sm font-semibold gap-2",
  lg: "px-6 py-3 text-base font-bold gap-2.5",
};

export default function Button({
  variant = "primary",
  size = "md",
  type = "button",
  isLoading = false,
  disabled = false,
  icon: Icon = null,
  iconPosition = "left",
  onClick = () => {},
  children,
  className = "",
  ...props
}) {
  const isButtonDisabled = disabled || isLoading;
  const iconSize = size === "sm" ? 14 : size === "lg" ? 20 : 16;

  return (
    <button
      type={type}
      disabled={isButtonDisabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center border rounded-none transition-colors duration-150 select-none focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed ${
        BUTTON_VARIANTS[variant] || BUTTON_VARIANTS.primary
      } ${BUTTON_SIZES[size] || BUTTON_SIZES.md} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 size={iconSize} className="animate-spin shrink-0" />
          <span>{children}</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === "left" && (
            <Icon size={iconSize} className="shrink-0" />
          )}
          <span>{children}</span>
          {Icon && iconPosition === "right" && (
            <Icon size={iconSize} className="shrink-0" />
          )}
        </>
      )}
    </button>
  );
}

