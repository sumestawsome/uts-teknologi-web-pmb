import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LogOut, X } from "lucide-react";

export default function Sidebar({
  brandTitle = "Panel Admin",
  links = [],
  isOpen = true,
  onClose = () => {},
  adminProfile = null,
  onLogout = () => {},
}) {
  const location = useLocation();

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 flex flex-col h-full min-h-screen transform transition-transform duration-200 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Header */}
        <div className="h-16 px-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-secondary rounded-none" />
            <span className="font-extrabold text-sm uppercase tracking-wider text-gray-900">
              {brandTitle}
            </span>
          </div>
          <button
            onClick={onClose}
            className="md:hidden p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-none"
            aria-label="Tutup Menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {links.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={idx}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm font-semibold rounded-none transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary-dark border-l-4 border-primary"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 border-l-4 border-transparent"
                }`}
              >
                {Icon && <Icon size={18} className="shrink-0" />}
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer: Profile & Logout */}
        <div className="p-4 border-t border-gray-200 bg-slate-50">
          {adminProfile && (
            <div className="mb-3">
              <p className="text-xs font-bold text-gray-900 truncate">
                {adminProfile.name}
              </p>
              <p className="text-[11px] text-gray-500 truncate uppercase tracking-wider font-semibold">
                {adminProfile.role}
              </p>
            </div>
          )}

          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 border border-red-200 hover:border-red-300 rounded-none transition-colors"
          >
            <LogOut size={14} />
            <span>Keluar Sesi</span>
          </button>
        </div>
      </aside>
    </>
  );
}

