import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserCheck,
  AlertCircle,
  GraduationCap,
  School,
  FileCheck2,
} from "lucide-react";
import {
  usePendaftaranList,
  useProgramStudiList,
} from "../../context/PendaftaranContext";
import Button from "../../components/common/Button";
import StatusBadge from "../../components/display/StatusBadge";
import SearchFilterBar from "../../components/filter/SearchFilterBar";
import PaginationControl from "../../components/filter/PaginationControl";
import EmptyState from "../../components/feedback/EmptyState";

export default function PortalPMBPage() {
  const [keyword, setKeyword] = useState("");
  const [prodiId, setProdiId] = useState("");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const {
    data: responseData,
    isLoading,
    isError,
  } = usePendaftaranList({ page, keyword, prodi_id: prodiId, limit: 8 });
  const { data: programStudis = [] } = useProgramStudiList();

  const items = responseData?.data || [];
  const meta = responseData?.meta;

  const filterOptions = programStudis.map((prodi) => ({
    value: String(prodi.prodi_id),
    label: prodi.fakultas ? `${prodi.nama_prodi} (${prodi.fakultas})` : prodi.nama_prodi,
  }));

  const handleReset = () => {
    setKeyword("");
    setProdiId("");
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-8 w-full">
      {/* Hero / Header Pengumuman PMB */}
      <section className="bg-white border-2 border-slate-900 p-6 sm:p-8 rounded-none relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/40 text-primary-dark text-xs font-black uppercase tracking-wider rounded-none">
              <GraduationCap size={16} />
              <span>Tahun Akademik 2026 / 2027</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-slate-900 leading-none">
              PORTAL PENDAFTARAN MAHASISWA BARU
            </h1>
            <p className="text-sm font-semibold text-slate-600 leading-relaxed pt-1">
              Informasi resmi pengumuman hasil seleksi penerimaan mahasiswa baru. Periksa status kelulusan dan nomor pendaftaran berdasarkan nama atau program studi pilihan.
            </p>
          </div>

          <div className="border-2 border-slate-900 bg-slate-50 p-4 rounded-none shrink-0 md:w-72">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-1.5">
              <FileCheck2 size={16} className="text-primary-dark" />
              <span>Tahapan Seleksi PMB</span>
            </h3>
            <ul className="text-xs space-y-1.5 font-bold text-slate-700">
              <li className="flex items-center gap-2">
                <span className="w-4 h-4 bg-slate-900 text-white flex items-center justify-center text-[10px] rounded-none">1</span>
                <span>Pencatatan Data oleh Panitia</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-4 h-4 bg-slate-900 text-white flex items-center justify-center text-[10px] rounded-none">2</span>
                <span>Verifikasi Berkas & Rapor</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-4 h-4 bg-primary text-white flex items-center justify-center text-[10px] rounded-none">3</span>
                <span>Pengumuman Kelulusan</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Kontrol Pencarian & Filter Program Studi (Reused Component) */}
      <SearchFilterBar
        searchValue={keyword}
        onSearchChange={(val) => {
          setKeyword(val);
          setPage(1);
        }}
        searchPlaceholder="Cari berdasarkan nama lengkap atau nomor pendaftaran..."
        filterValue={prodiId}
        onFilterChange={(val) => {
          setProdiId(val);
          setPage(1);
        }}
        filterOptions={filterOptions}
        filterPlaceholder="-- Seluruh Program Studi --"
        onReset={handleReset}
        className="border-2 border-slate-900"
      />

      {/* State Loading */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div
              key={n}
              className="h-80 bg-slate-200 animate-pulse border-2 border-slate-300 rounded-none"
            />
          ))}
        </div>
      )}

      {/* State Error Jaringan */}
      {isError && (
        <div className="p-4 bg-red-50 border-2 border-red-600 text-red-700 text-sm font-bold rounded-none flex items-center gap-3">
          <AlertCircle size={20} className="shrink-0" />
          <span>
            Gagal memuat data pendaftar dari server backend. Pastikan layanan API aktif.
          </span>
        </div>
      )}

      {/* State Data Kosong */}
      {!isLoading && !isError && items.length === 0 && (
        <EmptyState
          title="Tidak Ada Calon Mahasiswa yang Sesuai"
          description="Gunakan kata kunci nama atau nomor pendaftaran lain, atau reset filter program studi."
          icon={GraduationCap}
          actionLabel={keyword || prodiId ? "Reset Filter" : ""}
          onAction={keyword || prodiId ? handleReset : null}
        />
      )}

      {/* Grid Kartu Pengumuman Calon Mahasiswa (Tanpa NIK & Nilai Rapor) */}
      {!isLoading && !isError && items.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {items.map((mhs) => (
              <div
                key={mhs.pendaftaran_id}
                className="bg-white border-2 border-slate-900 rounded-none flex flex-col justify-between p-4 hover:border-primary transition-colors shadow-none"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-bold bg-slate-100 border border-slate-300 px-2 py-0.5 text-slate-800">
                      {mhs.nomor_pendaftaran}
                    </span>
                    <StatusBadge status={mhs.status} />
                  </div>

                  {mhs.foto_url ? (
                    <img
                      src={mhs.foto_url}
                      alt={mhs.nama_lengkap}
                      className="aspect-[3/4] w-full object-cover mb-3 border border-slate-300 rounded-none"
                    />
                  ) : (
                    <div className="aspect-[3/4] w-full bg-slate-100 border border-slate-300 flex flex-col items-center justify-center text-slate-400 font-bold text-xs mb-3 rounded-none">
                      <UserCheck size={36} className="mb-1 opacity-40 text-slate-600" />
                      <span className="text-[10px] tracking-wider uppercase font-black">
                        PASFOTO 3X4
                      </span>
                    </div>
                  )}

                  <span className="text-[11px] font-bold text-primary-dark uppercase tracking-wider block truncate">
                    {mhs.program_studi?.nama_prodi || "Program Studi"}
                  </span>

                  <h3 className="font-black text-slate-900 text-base leading-snug mt-1 line-clamp-1">
                    {mhs.nama_lengkap}
                  </h3>

                  <p className="text-xs text-slate-600 mt-1 line-clamp-1 flex items-center gap-1 font-medium">
                    <School size={13} className="shrink-0 text-slate-400" />
                    <span>{mhs.asal_sekolah || "-"}</span>
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs"
                    onClick={() => navigate(`/pendaftaran/${mhs.pendaftaran_id}`)}
                  >
                    Lihat Rincian
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <PaginationControl
            currentPage={meta?.current_page || page}
            totalPages={meta?.last_page || 1}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </>
      )}
    </div>
  );
}
