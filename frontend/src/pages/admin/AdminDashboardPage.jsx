import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  CheckCircle2,
  Clock,
  XCircle,
  Plus,
  ArrowRight,
  Database,
  Building,
  AlertCircle,
} from "lucide-react";

import StatCard from "../../components/display/StatCard";
import StatusBadge from "../../components/display/StatusBadge";
import Button from "../../components/common/Button";
import {
  useAdminPendaftaranList,
  usePendaftaranStats,
  useProgramStudiList,
} from "../../context/PendaftaranContext";

export default function AdminDashboardPage() {
  const {
    data: stats,
    isLoading: isStatsLoading,
    isError: isStatsError,
  } = usePendaftaranStats();
  const { data: latestResponse, isLoading: isLatestLoading } =
    useAdminPendaftaranList({ limit: 5 });
  const { data: programStudis = [] } = useProgramStudiList();

  const items = latestResponse?.data || [];

  return (
    <div className="space-y-8 w-full">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-900 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 bg-primary rounded-none inline-block" />
            <span className="text-xs font-black uppercase tracking-wider text-primary-dark">
              Panel Pengendalian Eksekutif PMB
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight uppercase">
            Ringkasan Statistik Seleksi PMB
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1">
            Pantau ringkasan pendaftaran calon mahasiswa, hasil seleksi berkas, dan kuota program studi aktif.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/admin/manage">
            <Button variant="primary" icon={Plus} size="sm">
              Kelola Pendaftar
            </Button>
          </Link>
        </div>
      </div>

      {isStatsError && (
        <div className="p-4 bg-red-50 border-2 border-red-600 text-red-700 text-sm font-bold rounded-none flex items-center gap-3">
          <AlertCircle size={20} className="shrink-0" />
          <span>Gagal memuat statistik seleksi dari server backend.</span>
        </div>
      )}

      {/* Grid 4 Stat Cards (selaras dengan kontrak props StatCard: title, value, subtitle, icon) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Pendaftar"
          value={isStatsLoading ? "..." : String(stats?.total_pendaftar ?? 0)}
          subtitle="Seluruh calon mahasiswa terdaftar"
          icon={Users}
        />
        <StatCard
          title="Dinyatakan Lulus"
          value={isStatsLoading ? "..." : String(stats?.total_lulus ?? 0)}
          subtitle="Terverifikasi lulus seleksi"
          icon={CheckCircle2}
        />
        <StatCard
          title="Menunggu Verifikasi"
          value={isStatsLoading ? "..." : String(stats?.total_menunggu ?? 0)}
          subtitle="Tahap pemeriksaan berkas"
          icon={Clock}
        />
        <StatCard
          title="Tidak Lulus"
          value={isStatsLoading ? "..." : String(stats?.total_tidak_lulus ?? 0)}
          subtitle="Belum memenuhi kriteria"
          icon={XCircle}
        />
      </div>

      {/* Program Studi & Pendaftar Terkini */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white border-2 border-slate-900 rounded-none p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Building size={16} className="text-primary-dark" />
              <span>Program Studi Terbuka</span>
            </h3>
            <span className="text-xs font-mono font-bold bg-slate-100 px-2 py-0.5 border border-slate-300">
              {stats?.total_prodi ?? programStudis.length} Jurusan
            </span>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto">
            {programStudis.map((prodi) => (
              <div
                key={prodi.prodi_id}
                className="p-3 bg-slate-50 border border-slate-200 rounded-none flex items-center justify-between hover:border-slate-400 transition-colors"
              >
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase">
                    {prodi.nama_prodi}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {prodi.fakultas}
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-primary-dark bg-white border border-slate-300 px-2 py-1">
                  Kuota: {prodi.kuota}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white border-2 border-slate-900 rounded-none p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Database size={16} className="text-primary-dark" />
              <span>5 Pendaftar Terkini</span>
            </h3>
            <Link
              to="/admin/manage"
              className="text-xs font-bold text-primary-dark hover:underline flex items-center gap-1"
            >
              Lihat Seluruh Pendaftar <ArrowRight size={13} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-bold uppercase tracking-wider">
                  <th className="p-2.5">No Pendaftaran</th>
                  <th className="p-2.5">Nama Calon Mahasiswa</th>
                  <th className="p-2.5">Program Studi</th>
                  <th className="p-2.5 text-center">Nilai Rapor</th>
                  <th className="p-2.5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {isLatestLoading ? (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-slate-500 font-bold">
                      Memuat data terkini...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-slate-500 font-bold">
                      Belum ada data calon mahasiswa.
                    </td>
                  </tr>
                ) : (
                  items.map((row) => (
                    <tr key={row.pendaftaran_id} className="hover:bg-slate-50">
                      <td className="p-2.5 font-mono font-bold text-slate-800">
                        {row.nomor_pendaftaran}
                      </td>
                      <td className="p-2.5 font-bold text-slate-900">
                        {row.nama_lengkap}
                      </td>
                      <td className="p-2.5 text-slate-600 font-semibold">
                        {row.program_studi?.nama_prodi || "-"}
                      </td>
                      <td className="p-2.5 text-center font-black text-primary-dark">
                        {Number(row.nilai_rapor ?? 0).toFixed(2)}
                      </td>
                      <td className="p-2.5 text-center">
                        <StatusBadge status={row.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
