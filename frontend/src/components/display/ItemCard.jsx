import React from "react";
import StatusBadge from "./StatusBadge";
import Button from "../common/Button";
import { Image as ImageIcon } from "lucide-react";

export default function ItemCard({
  title = "",
  subtitle = "",
  badge = "",
  badgeVariant = "neutral",
  priceLabel = "",
  imageUrl = "",
  actionLabel = "Pilih",
  actionIcon: ActionIcon = null,
  onAction = () => {},
  isActionDisabled = false,
  className = "",
}) {
  return (
    <div
      className={`bg-white border border-gray-200 rounded-none flex flex-col justify-between hover:border-gray-400 transition-all shadow-none overflow-hidden ${className}`}
    >
      <div>
        {/* Thumbnail / Image Area */}
        <div className="relative aspect-video w-full bg-slate-100 border-b border-gray-200 overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
              <ImageIcon size={32} />
              <span className="text-xs uppercase tracking-wider font-semibold mt-1">
                Tanpa Gambar
              </span>
            </div>
          )}

          {badge && (
            <div className="absolute top-2 right-2">
              <StatusBadge variant={badgeVariant} label={badge} />
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="p-4">
          <h3 className="text-base font-bold text-gray-900 tracking-tight line-clamp-1 hover:text-primary transition-colors">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Footer Area: Price & Action */}
      <div className="p-4 pt-0 mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
        {priceLabel ? (
          <div>
            <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">
              Nilai / Satuan
            </span>
            <span className="text-base font-black text-primary-dark">
              {priceLabel}
            </span>
          </div>
        ) : (
          <div />
        )}

        <Button
          variant="primary"
          size="sm"
          icon={ActionIcon}
          iconPosition="right"
          disabled={isActionDisabled}
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      </div>
    </div>
  );
}

