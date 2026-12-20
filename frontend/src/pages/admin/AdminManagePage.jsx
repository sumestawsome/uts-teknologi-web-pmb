import { useState } from "react";
import { Plus, ArrowLeft, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  useAdminPendaftaranList,
  useProgramStudiList,
  usePendaftaran,
} from "../../context/PendaftaranContext";
import Button from "../../components/common/Button";
import ConfirmModal from "../../components/feedback/ConfirmModal";
import SearchFilterBar from "../../components/filter/SearchFilterBar";
import PaginationControl from "../../components/filter/PaginationControl";
import PendaftaranTable from "../../components/pmb/PendaftaranTable";
import PendaftaranFormModal from "../../components/pmb/PendaftaranFormModal";

const EMPTY_FORM = {
  nama_lengkap: "",
  nik: "",
  prodi_id: "",
  asal_sekolah: "",
  nilai_rapor: "",
  status: "Menunggu",
  foto: null,
  existing_foto_url: null,
};

export default function AdminManagePage() {
  const [keyword, setKeyword] = useState("");
  const [prodiId, setProdiId] = useState("");
  const [page, setPage] = useState(1);

  const {
    data: responseData,
    isLoading,
    isError,
  } = useAdminPendaftaranList({
    page,
    keyword,
    prodi_id: prodiId,
    limit: 10,
  });
  const { data: programStudis = [] } = useProgramStudiList();
  const { addPendaftaran, updatePendaftaran, deletePendaftaran } = usePendaftaran();

  const items = responseData?.data || [];
  const meta = responseData?.meta;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const filterOptions = programStudis.map((prodi) => ({
    value: String(prodi.prodi_id),
    label: prodi.nama_prodi,
  }));

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData(EMPTY_FORM);
    setErrors({});
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({
      nama_lengkap: item.nama_lengkap || "",
      nik: item.nik || "",
      prodi_id: String(item.prodi_id || ""),
      asal_sekolah: item.asal_sekolah || "",
      nilai_rapor: String(item.nilai_rapor ?? ""),
      status: item.status || "Menunggu",
      foto: item.foto_url || null,
      existing_foto_url: item.foto_url || null,
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const payload = new FormData();
    payload.append("nama_lengkap", formData.nama_lengkap);
    payload.append("nik", formData.nik);
    payload.append("prodi_id", formData.prodi_id);
    payload.append("asal_sekolah", formData.asal_sekolah);
    payload.append("nilai_rapor", formData.nilai_rapor);
    payload.append("status", formData.status);

    if (formData.foto instanceof File) {
      payload.append("foto", formData.foto);
    }

    try {
      if (editingItem) {
        await updatePendaftaran.mutateAsync({
          id: editingItem.pendaftaran_id,
          formData: payload,
        });
        toast.success("Data calon mahasiswa berhasil diperbarui!");
      } else {
        await addPendaftaran.mutateAsync(payload);
        toast.success("Pendaftaran calon mahasiswa baru berhasil ditambahkan!");
      }
      setIsModalOpen(false);
    } catch (err) {
      if (err.response && err.response.status === 422) {
        setErrors(err.response.data.errors || {});
        toast.error("Validasi gagal. Periksa kembali isian formulir yang ditandai.");
      } else {
        toast.error(
          err.response?.data?.message || "Terjadi kesalahan sistem saat menyimpan data."
        );
      }
    }
  };

  const handleDelete = async () => {
    try {
      await deletePendaftaran.mutateAsync(deletingId);
      toast.success("Data calon mahasiswa berhasil dihapus.");
      setDeletingId(null);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Gagal menghapus data calon mahasiswa."
      );
    }
  };

  const handleResetFilter = () => {
    setKeyword("");
    setProdiId("");
    setPage(1);
  };

  const startIndex = ((meta?.current_page || page) - 1) * (meta?.per_page || 10);

  return (
    <div className="max-w-7xl mx-auto p-2 sm:p-4 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-900 pb-4">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-900 mb-2 transition-colors"
          >
            <ArrowLeft size={14} /> Ke Halaman Portal Publik PMB
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-900">
            Panel Administrasi PMB
          </h1>
          <p className="text-xs font-semibold text-slate-500 mt-0.5">
            Kelola data pendaftar calon mahasiswa baru, verifikasi rapor, dan tetapkan status kelulusan.
          </p>
        </div>
        <Button variant="primary" icon={Plus} onClick={handleOpenAdd}>
          Tambah Calon Mahasiswa
        </Button>
      </div>

      <SearchFilterBar
        searchValue={keyword}
        onSearchChange={(val) => {
          setKeyword(val);
          setPage(1);
        }}
        searchPlaceholder="Cari nama, NIK, atau nomor pendaftaran..."
        filterValue={prodiId}
        onFilterChange={(val) => {
          setProdiId(val);
          setPage(1);
        }}
        filterOptions={filterOptions}
        filterPlaceholder="-- Semua Program Studi --"
        onReset={handleResetFilter}
        className="border-2 border-slate-900"
      />

      {isError && (
        <div className="p-4 bg-red-50 border-2 border-red-600 text-red-700 text-sm font-bold rounded-none flex items-center gap-3">
          <AlertCircle size={20} className="shrink-0" />
          <span>Gagal memuat data pendaftar dari server. Periksa sesi login atau koneksi API.</span>
        </div>
      )}

      <PendaftaranTable
        items={items}
        isLoading={isLoading}
        startIndex={startIndex}
        onEdit={handleOpenEdit}
        onDelete={(id) => setDeletingId(id)}
      />

      <PaginationControl
        currentPage={meta?.current_page || page}
        totalPages={meta?.last_page || 1}
        onPageChange={(nextPage) => setPage(nextPage)}
      />

      <PendaftaranFormModal
        isOpen={isModalOpen}
        isEditing={Boolean(editingItem)}
        formData={formData}
        errors={errors}
        programStudis={programStudis}
        isSubmitting={addPendaftaran.isPending || updatePendaftaran.isPending}
        onChange={setFormData}
        onSubmit={handleSubmit}
        onClose={() => setIsModalOpen(false)}
      />

      <ConfirmModal
        isOpen={Boolean(deletingId)}
        title="Konfirmasi Hapus Pendaftar"
        message="Apakah Anda yakin ingin menghapus data calon mahasiswa ini secara permanen dari server? Seluruh berkas pasfoto fisik dan data pendaftaran akan dihapus. Tindakan ini tidak dapat dibatalkan."
        onConfirm={handleDelete}
        onClose={() => setDeletingId(null)}
        isLoading={deletePendaftaran.isPending}
      />
    </div>
  );
}
