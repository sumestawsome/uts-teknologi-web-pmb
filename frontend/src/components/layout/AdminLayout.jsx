import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";

export default function AdminLayout({
  brandTitle = "Panel Admin",
  sidebarLinks = [],
  adminProfile = { name: "Administrator", role: "Super Admin" },
  onLogout = () => {},
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-surface-muted text-gray-900">
      {/* Sidebar Induk */}
      <Sidebar
        brandTitle={brandTitle}
        links={sidebarLinks}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        adminProfile={adminProfile}
        onLogout={onLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Topbar Admin */}
        <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-none"
              aria-label="Buka Menu"
            >
              <Menu size={20} />
            </button>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700 hidden sm:block">
              Sistem Manajemen Terpadu
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="w-2 h-2 bg-emerald-500 rounded-none inline-block" />
            <span className="font-semibold text-gray-600">Sistem Aktif</span>
          </div>
        </header>

        {/* Dynamic Outlet */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

