import React from "react";
import { Edit, Trash2 } from "lucide-react";
import Button from "../common/Button";
import StatusBadge from "../display/StatusBadge";

export default function PendaftaranTable({
  items = [],
  isLoading = false,
  startIndex = 0,
  onEdit = () => {},
  onDelete = () => {},
}) {
  return (
    <div className="bg-white border-2 border-slate-900 rounded-none overflow-x-auto shadow-none">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-100 border-b-2 border-slate-900 text-xs font-black uppercase tracking-wider text-slate-700">
            <th className="p-3 text-center w-12">#</th>
            <th className="p-3 w-16">Pasfoto</th>
            <th className="p-3 w-40">Nomor Pendaftaran</th>
            <th className="p-3">Nama & NIK</th>
            <th className="p-3">Program Studi</th>
            <th className="p-3">Asal Sekolah</th>
            <th className="p-3 text-center">Nilai Rapor</th>
            <th className="p-3 text-center">Status Seleksi</th>
            <th className="p-3 text-right w-36">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {isLoading ? (
            <tr>
              <td
                colSpan={9}
                className="p-8 text-center text-sm font-bold text-slate-500"
              >
                Memuat data calon mahasiswa dari server...
              </td>
            </tr>
          ) : items.length === 0 ? (
            <tr>
              <td
                colSpan={9}
                className="p-8 text-center text-sm font-bold text-slate-500"
              >
                Belum ada data pendaftar yang sesuai.
              </td>
            </tr>
          ) : (
            items.map((row, idx) => (
              <tr
                key={row.pendaftaran_id}
                className="hover:bg-slate-50 text-sm transition-colors"
              >
                <td className="p-3 text-center text-slate-500 font-mono font-bold text-xs">
                  {startIndex + idx + 1}
                </td>
                <td className="p-3">
                  {row.foto_url ? (
                    <img
                      src={row.foto_url}
                      alt={row.nama_lengkap}
                      className="w-12 h-16 object-cover border border-slate-300 rounded-none"
                    />
                  ) : (
                    <div className="w-12 h-16 bg-slate-100 border border-slate-300 flex items-center justify-center text-[9px] text-slate-400 font-bold rounded-none text-center p-1">
                      3X4
                    </div>
                  )}
                </td>
                <td className="p-3 font-mono font-bold text-slate-800 text-xs">
                  {row.nomor_pendaftaran}
                </td>
                <td className="p-3">
                  <span className="font-black text-slate-900 block leading-tight">
                    {row.nama_lengkap}
                  </span>
                  <span className="text-xs text-slate-500 font-mono font-semibold">
                    NIK: {row.nik || "-"}
                  </span>
                </td>
                <td className="p-3 text-slate-700 font-bold text-xs uppercase tracking-wide">
                  {row.program_studi?.nama_prodi || "-"}
                </td>
                <td className="p-3 text-slate-600 text-xs font-medium">
                  {row.asal_sekolah || "-"}
                </td>
                <td className="p-3 text-center font-black text-primary-dark">
                  {Number(row.nilai_rapor ?? 0).toFixed(2)}
                </td>
                <td className="p-3 text-center">
                  <StatusBadge status={row.status} />
                </td>
                <td className="p-3 text-right space-x-2 whitespace-nowrap">
                  <Button
                    variant="outline"
                    size="sm"
                    icon={Edit}
                    onClick={() => onEdit(row)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    icon={Trash2}
                    onClick={() => onDelete(row.pendaftaran_id)}
                  >
                    Hapus
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
