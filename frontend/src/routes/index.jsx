import React from "react";
import { createBrowserRouter, Navigate, Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, Database, ArrowLeft, ShieldAlert } from "lucide-react";

// Layout Shells
import MainLayout from "../components/layout/MainLayout";
import AdminLayout from "../components/layout/AdminLayout";
import LoadingSpinner from "../components/feedback/LoadingSpinner";
import Button from "../components/common/Button";

// Context Hooks
import { useAuth } from "../context/AuthContext";

// Public Pages
import PortalPMBPage from "../pages/public/PortalPMBPage";
import DetailPendaftaranPage from "../pages/public/DetailPendaftaranPage";
import NotFoundPage from "../pages/NotFoundPage";

// Auth Pages
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";

// Admin Pages
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";
import AdminManagePage from "../pages/admin/AdminManagePage";

// Komponen Proteksi Rute Admin (memeriksa sesi aktif dan role admin dari backend)
export function ProtectedRoute({ children, requireAdmin = true }) {
  const { user, isAuthenticated, isAdmin, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingSpinner fullScreen label="Memverifikasi sesi panitia..." />;
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-muted p-4">
        <div className="max-w-md w-full bg-white border-2 border-slate-900 rounded-none p-8 text-center space-y-4">
          <div className="inline-flex p-3 bg-red-50 border border-red-600 text-red-600 rounded-none">
            <ShieldAlert size={32} />
          </div>
          <h1 className="text-xl font-black uppercase tracking-tight text-slate-900">
            403 — Akses Ditolak
          </h1>
          <p className="text-sm text-slate-600 font-medium">
            Halaman administrasi hanya dapat diakses oleh akun panitia PMB (role admin).
          </p>
          <Link to="/" className="inline-block pt-2">
            <Button variant="primary" icon={ArrowLeft}>
              Kembali ke Portal PMB
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return children;
}

const PUBLIC_NAV_LINKS = [{ label: "Portal Pendaftar", path: "/" }];

const ADMIN_SIDEBAR_LINKS = [
  { label: "Kelola Pendaftar", path: "/admin/manage", icon: Database },
  { label: "Ringkasan Dasbor", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Portal Publik PMB", path: "/", icon: ArrowLeft },
];

function PublicLayoutWrapper() {
  return <MainLayout brandTitle="PORTAL PMB" navLinks={PUBLIC_NAV_LINKS} />;
}

function AdminLayoutWrapper() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (confirm("Apakah Anda yakin ingin keluar dari sesi admin?")) {
      await logout();
      navigate("/login", { replace: true });
    }
  };

  return (
    <ProtectedRoute requireAdmin>
      <AdminLayout
        brandTitle="PANEL PMB"
        sidebarLinks={ADMIN_SIDEBAR_LINKS}
        adminProfile={{
          name: user?.name || "Panitia PMB",
          role: user?.email || "Petugas Seleksi",
        }}
        onLogout={handleLogout}
      />
    </ProtectedRoute>
  );
}

export const router = createBrowserRouter([
  // 1. Jalur Publik PMB
  {
    path: "/",
    element: <PublicLayoutWrapper />,
    children: [
      { index: true, element: <PortalPMBPage /> },
      { path: "pendaftaran/:id", element: <DetailPendaftaranPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },

  // 2. Jalur Autentikasi
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },

  // 3. Jalur Terproteksi Panel Administrasi PMB
  {
    path: "/admin",
    element: <AdminLayoutWrapper />,
    children: [
      { index: true, element: <Navigate to="/admin/manage" replace /> },
      { path: "manage", element: <AdminManagePage /> },
      { path: "dashboard", element: <AdminDashboardPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
