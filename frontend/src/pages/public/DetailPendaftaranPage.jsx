import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  UserCheck,
  GraduationCap,
  School,
  Calendar,
} from "lucide-react";

import { usePendaftaranDetail } from "../../context/PendaftaranContext";
import Button from "../../components/common/Button";
import StatusBadge from "../../components/display/StatusBadge";
import SkeletonCard from "../../components/feedback/SkeletonCard";

export default function DetailPendaftaranPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: pendaftar, isLoading, isError } = usePendaftaranDetail(id);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-8 grid grid-cols-1 gap-4">
        <SkeletonCard count={1} />
      </div>
    );
  }

  if (isError || !pendaftar) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center bg-white border-2 border-slate-900 p-8 rounded-none">
        <h2 className="text-xl font-black uppercase text-slate-900 mb-2">
          Data Pendaftar Tidak Ditemukan
        </h2>
        <p className="text-sm text-slate-600 mb-6 font-semibold">
          Data calon mahasiswa dengan ID #{id} tidak terdaftar pada basis data PMB.
        </p>
        <Button variant="primary" onClick={() => navigate("/")}>
          Kembali ke Portal PMB
        </Button>
      </div>
    );
  }

  const nama = pendaftar.nama_lengkap || "-";
  const prodi = pendaftar.program_studi?.nama_prodi || "Program Studi";
  const fakultas = pendaftar.program_studi?.fakultas || "Fakultas Terkait";
  const nomorPendaftaran = pendaftar.nomor_pendaftaran || `PMB-${id}`;
  const asalSekolah = pendaftar.asal_sekolah || "-";
  const status = pendaftar.status || "Menunggu";
  const foto = pendaftar.foto_url;

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-6 w-full">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-primary transition-colors print:hidden"
      >
        <ArrowLeft size={16} />
        <span>Kembali ke Portal Pengumuman PMB</span>
      </Link>

      <div className="bg-white border-2 border-slate-900 rounded-none p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-2 border-slate-900 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold bg-slate-100 border border-slate-300 px-2.5 py-1 text-slate-800">
                {nomorPendaftaran}
              </span>
              <StatusBadge status={status} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight mt-2">
              {nama}
            </h1>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="print:hidden"
          >
            Cetak Pengumuman
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col items-center">
            {foto ? (
              <img
                src={foto}
                alt={nama}
                className="w-full max-w-[220px] aspect-[3/4] object-cover border-2 border-slate-900 rounded-none shadow-none"
              />
            ) : (
              <div className="w-full max-w-[220px] aspect-[3/4] bg-slate-100 border-2 border-slate-900 flex flex-col items-center justify-center text-slate-400 font-bold text-xs p-4 text-center rounded-none">
                <UserCheck size={48} className="mb-2 opacity-40 text-slate-600" />
                <span>PASFOTO RESMI 3X4</span>
                <span className="text-[10px] text-slate-400 mt-1">Belum Terunggah</span>
              </div>
            )}
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-2">
              Pasfoto Resmi Calon Mahasiswa
            </span>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 border border-slate-300 rounded-none">
                <div className="flex items-center gap-2 text-primary-dark font-bold text-xs uppercase tracking-wider mb-1">
                  <GraduationCap size={16} />
                  <span>Program Studi Pilihan</span>
                </div>
                <p className="text-base font-black text-slate-900">{prodi}</p>
                <p className="text-xs text-slate-500 font-medium">{fakultas}</p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-300 rounded-none">
                <div className="flex items-center gap-2 text-slate-700 font-bold text-xs uppercase tracking-wider mb-1">
                  <School size={16} />
                  <span>Asal Sekolah</span>
                </div>
                <p className="text-sm font-bold text-slate-900">{asalSekolah}</p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-300 rounded-none sm:col-span-2">
                <div className="flex items-center gap-2 text-slate-700 font-bold text-xs uppercase tracking-wider mb-1">
                  <Calendar size={16} />
                  <span>Waktu Pencatatan Pendaftaran</span>
                </div>
                <p className="text-sm font-bold text-slate-900 font-mono">
                  {pendaftar.created_at
                    ? new Date(pendaftar.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "-"}
                </p>
              </div>
            </div>

            <div className="p-4 border-2 border-slate-900 bg-amber-50/50 rounded-none">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 mb-1">
                Catatan Panitia Seleksi:
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Halaman ini hanya menampilkan informasi pengumuman publik. Data pribadi seperti NIK dan nilai rapor hanya dapat diakses oleh panitia PMB melalui panel administrasi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
