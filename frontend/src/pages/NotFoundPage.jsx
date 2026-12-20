import React from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";
import Button from "../components/common/Button";

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
      <div className="p-4 bg-red-50 border-2 border-red-600 rounded-none text-red-600 mb-4">
        <AlertCircle size={40} />
      </div>
      <h1 className="text-3xl font-black uppercase tracking-tight text-gray-900">
        404 - Halaman Tidak Ditemukan
      </h1>
      <p className="text-sm text-gray-500 max-w-md mt-2 mb-6">
        Alamat tautan yang Anda tuju tidak terdaftar atau telah dipindahkan dalam arsitektur rute sistem.
      </p>
      <Link to="/">
        <Button variant="primary" icon={ArrowLeft}>
          Kembali ke Portal PMB
        </Button>
      </Link>
    </div>
  );
}

