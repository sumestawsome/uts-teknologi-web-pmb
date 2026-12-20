import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function Footer({
  brandTitle = "PORTAL PMB ONLINE",
  tagline = "Sistem Informasi Penerimaan Mahasiswa Baru Terpadu",
  copyrightText = `© ${new Date().getFullYear()} Panitia Penerimaan Mahasiswa Baru. Seluruh Hak Cipta Dilindungi.`,
  links = [],
}) {
  return (
    <footer className="w-full bg-white border-t-2 border-slate-900 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary border border-slate-900 flex items-center justify-center text-white rounded-none">
              <GraduationCap size={14} />
            </div>
            <span className="text-sm font-black uppercase tracking-wider text-slate-900">
              {brandTitle}
            </span>
          </div>
          {tagline && (
            <p className="text-xs font-semibold text-slate-500 mt-1 max-w-md">
              {tagline}
            </p>
          )}
        </div>

        {/* Secondary Links & Copyright */}
        <div className="flex flex-col md:items-end gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-4 font-bold uppercase tracking-wider text-[11px]">
            <Link to="/" className="hover:text-primary transition-colors">
              Portal Pendaftar
            </Link>
            <Link to="/admin/manage" className="hover:text-primary transition-colors">
              Panel Panitia
            </Link>
            <Link to="/login" className="hover:text-primary transition-colors">
              Login Petugas
            </Link>
          </div>
          <p className="font-medium text-slate-400">{copyrightText}</p>
        </div>
      </div>
    </footer>
  );
}
