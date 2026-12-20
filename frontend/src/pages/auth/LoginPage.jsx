import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn, ArrowLeft, GraduationCap } from "lucide-react";

import InputField from "../../components/form/InputField";
import Button from "../../components/common/Button";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated, isAdmin } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(isAdmin ? "/admin/manage" : "/", { replace: true });
    }
  }, [isAuthenticated, isAdmin, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Surat elektronik dan kata sandi wajib diisi.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const data = await login(form.email, form.password);
      navigate(data?.user?.role === "admin" ? "/admin/manage" : "/", {
        replace: true,
      });
    } catch (err) {
      const msg =
        err.response?.data?.errors?.email?.[0] ||
        err.response?.data?.message ||
        "Gagal masuk. Periksa kembali email dan kata sandi Anda.";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-muted flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary uppercase tracking-wider"
        >
          <ArrowLeft size={14} />
          <span>Kembali ke Portal Pengumuman PMB</span>
        </Link>
      </div>

      <div className="w-full max-w-md bg-white border-2 border-slate-900 rounded-none p-8 shadow-none space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-primary border border-slate-900 flex items-center justify-center text-white rounded-none">
              <GraduationCap size={14} />
            </div>
            <span className="text-xs font-black uppercase tracking-wider text-slate-500">
              Autentikasi PMB
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
            Masuk Akun PMB
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-1">
            Masuk menggunakan akun terdaftar. Akses panel administrasi hanya tersedia bagi panitia PMB.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-600 rounded-none text-xs font-bold text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <InputField
            name="email"
            label="Alamat Email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="nama@domain.ac.id"
            icon={Mail}
            required
          />

          <InputField
            name="password"
            label="Kata Sandi"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Masukkan kata sandi"
            icon={Lock}
            required
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isLoading}
            icon={LogIn}
            className="w-full mt-2"
          >
            Masuk
          </Button>
        </form>

        <div className="pt-4 border-t border-slate-200 text-center text-xs text-slate-600">
          <span>Belum memiliki akun pengguna? </span>
          <Link
            to="/register"
            className="font-bold text-primary-dark hover:underline uppercase"
          >
            Daftar Akun Baru
          </Link>
        </div>
      </div>
    </div>
  );
}
