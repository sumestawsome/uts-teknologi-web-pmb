import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, LogIn, LogOut, ShieldCheck, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Button from "../common/Button";

export default function Navbar({
  brandTitle = "PORTAL PMB",
  navLinks = [],
}) {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="w-full bg-white border-b-2 border-slate-900 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div className="flex items-center gap-6 min-w-0">
          <Link
            to="/"
            className="text-lg font-black tracking-tight text-slate-900 uppercase hover:text-primary transition-colors flex items-center gap-2.5 shrink-0"
          >
            <div className="w-8 h-8 bg-primary border-2 border-slate-900 flex items-center justify-center text-white rounded-none shadow-none">
              <GraduationCap size={18} />
            </div>
            <div className="flex flex-col">
              <span className="leading-none">{brandTitle}</span>
              <span className="text-[10px] font-bold text-slate-500 tracking-wider">
                Penerimaan Mahasiswa Baru
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-primary hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-300 rounded-none"
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated && isAdmin && (
              <Link
                to="/admin/manage"
                className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-dark hover:bg-primary/10 transition-colors border border-primary/30 rounded-none"
              >
                Panel Kelola PMB
              </Link>
            )}
          </nav>
        </div>

        {/* Auth Action Slot */}
        <div className="flex items-center gap-2 shrink-0">
          {isAuthenticated ? (
            <>
              <span className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 border border-slate-300 rounded-none text-xs font-bold text-slate-800">
                {isAdmin ? (
                  <ShieldCheck size={14} className="text-primary-dark" />
                ) : (
                  <User size={14} className="text-slate-600" />
                )}
                <span>{user?.name || "Pengguna"}</span>
              </span>
              {isAdmin && (
                <Link to="/admin/manage" className="hidden sm:inline-flex">
                  <Button variant="outline" size="sm">
                    Panel Admin
                  </Button>
                </Link>
              )}
              <Button
                variant="danger"
                size="sm"
                icon={LogOut}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button variant="primary" size="sm" icon={LogIn}>
                Login Panitia
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
