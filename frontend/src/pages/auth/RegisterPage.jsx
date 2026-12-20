import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, UserPlus, ArrowLeft, GraduationCap } from "lucide-react";

import InputField from "../../components/form/InputField";
import Button from "../../components/common/Button";
import { useAuth } from "../../context/AuthContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    setGeneralError("");

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setGeneralError("Seluruh kolom pendaftaran wajib diisi lengkap.");
      return;
    }

    if (form.password.length < 6) {
      setFieldErrors({ password: ["Kata sandi minimal harus terdiri dari 6 karakter."] });
      return;
    }

    if (form.password !== form.confirmPassword) {
      setFieldErrors({ confirmPassword: ["Konfirmasi kata sandi tidak cocok."] });
      return;
    }

    setIsLoading(true);

    try {
      await register(form.name, form.email, form.password);
      navigate("/", { replace: true });
    } catch (err) {
      if (err.response?.status === 422 && err.response?.data?.errors) {
        setFieldErrors(err.response.data.errors);
        setGeneralError("Periksa kembali kolom yang ditandai.");
      } else {
        setGeneralError(
          err.response?.data?.message || "Gagal mendaftar. Silakan coba lagi."
        );
      }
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
              Registrasi Akun Pengguna
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
            Daftar Akun Baru
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-1">
            Akun baru otomatis terdaftar sebagai pengguna biasa (bukan panitia/admin).
          </p>
        </div>

        {generalError && (
          <div className="p-3 bg-red-50 border border-red-600 rounded-none text-xs font-bold text-red-600">
            {generalError}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <InputField
            name="name"
            label="Nama Lengkap"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Masukkan nama lengkap"
            icon={User}
            error={fieldErrors.name?.[0]}
            required
          />

          <InputField
            name="email"
            label="Alamat Surat Elektronik (Email)"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="nama@domain.ac.id"
            icon={Mail}
            error={fieldErrors.email?.[0]}
            required
          />

          <InputField
            name="password"
            label="Kata Sandi (Minimal 6 Karakter)"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Minimal 6 karakter"
            icon={Lock}
            error={fieldErrors.password?.[0]}
            required
          />

          <InputField
            name="confirmPassword"
            label="Ulangi Kata Sandi"
            type="password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            placeholder="Ketik ulang kata sandi"
            icon={Lock}
            error={fieldErrors.confirmPassword?.[0]}
            required
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isLoading}
            icon={UserPlus}
            className="w-full mt-2"
          >
            Selesaikan Pendaftaran
          </Button>
        </form>

        <div className="pt-4 border-t border-slate-200 text-center text-xs text-slate-600">
          <span>Sudah memiliki akun? </span>
          <Link
            to="/login"
            className="font-bold text-primary-dark hover:underline uppercase"
          >
            Masuk Sekarang
          </Link>
        </div>
      </div>
    </div>
  );
}
