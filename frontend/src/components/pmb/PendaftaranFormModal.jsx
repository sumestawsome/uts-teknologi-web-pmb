import React from "react";
import FormModal from "../feedback/FormModal";
import InputField from "../form/InputField";
import SelectDropdown from "../form/SelectDropdown";
import ImageUploadInput from "../form/ImageUploadInput";

const STATUS_OPTIONS = [
  { value: "Menunggu", label: "Menunggu" },
  { value: "Lulus", label: "Lulus" },
  { value: "Tidak Lulus", label: "Tidak Lulus" },
];

export default function PendaftaranFormModal({
  isOpen,
  isEditing,
  formData,
  errors,
  programStudis,
  isSubmitting,
  onChange,
  onSubmit,
  onClose,
}) {
  const prodiOptions = programStudis.map((prodi) => ({
    value: String(prodi.prodi_id),
    label: prodi.fakultas
      ? `${prodi.nama_prodi} - ${prodi.fakultas}`
      : prodi.nama_prodi,
  }));

  return (
    <FormModal
      isOpen={isOpen}
      title={isEditing ? "Edit Data Calon Mahasiswa" : "Tambah Calon Mahasiswa Baru"}
      onClose={onClose}
      onSubmit={onSubmit}
      isLoading={isSubmitting}
      submitLabel={isEditing ? "Simpan Perubahan" : "Daftarkan Mahasiswa"}
    >
      <InputField
        label="Nama Lengkap Calon Mahasiswa"
        name="nama_lengkap"
        placeholder="Masukkan nama lengkap"
        value={formData.nama_lengkap}
        onChange={(e) => onChange({ ...formData, nama_lengkap: e.target.value })}
        error={errors.nama_lengkap?.[0]}
        required
      />

      <InputField
        label="Nomor Induk Kependudukan (NIK 16 Digit)"
        name="nik"
        inputMode="numeric"
        placeholder="16 digit angka NIK"
        value={formData.nik}
        onChange={(e) => onChange({ ...formData, nik: e.target.value })}
        error={errors.nik?.[0]}
        maxLength={16}
        required
      />

      <SelectDropdown
        label="Program Studi Pilihan"
        name="prodi_id"
        value={formData.prodi_id}
        onChange={(e) => onChange({ ...formData, prodi_id: e.target.value })}
        options={prodiOptions}
        placeholder="-- Pilih Program Studi --"
        error={errors.prodi_id?.[0]}
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField
          label="Asal Sekolah"
          name="asal_sekolah"
          placeholder="Nama SMA/SMK asal"
          value={formData.asal_sekolah}
          onChange={(e) => onChange({ ...formData, asal_sekolah: e.target.value })}
          error={errors.asal_sekolah?.[0]}
          required
        />

        <InputField
          label="Nilai Rapor / UTBK (0 - 100)"
          name="nilai_rapor"
          type="number"
          step="0.01"
          min="0"
          max="100"
          placeholder="0.00 - 100.00"
          value={formData.nilai_rapor}
          onChange={(e) => onChange({ ...formData, nilai_rapor: e.target.value })}
          error={errors.nilai_rapor?.[0]}
          required
        />
      </div>

      <SelectDropdown
        label="Status Hasil Seleksi"
        name="status"
        value={formData.status}
        onChange={(e) => onChange({ ...formData, status: e.target.value })}
        options={STATUS_OPTIONS}
        placeholder="-- Pilih Status --"
        error={errors.status?.[0]}
        required
      />

      <ImageUploadInput
        name="foto"
        label="Unggah Pasfoto Resmi (Rasio 3x4, JPG/PNG Maks 2MB)"
        value={formData.foto}
        accept="image/jpeg,image/png,image/jpg"
        onChange={(file) => onChange({ ...formData, foto: file })}
        onRemove={() =>
          onChange({
            ...formData,
            foto: isEditing ? formData.existing_foto_url || null : null,
          })
        }
        error={errors.foto?.[0]}
      />
    </FormModal>
  );
}
