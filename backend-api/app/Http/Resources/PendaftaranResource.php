<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PendaftaranResource extends JsonResource
{
    /**
     * Transform the resource for authenticated PMB admin endpoints.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'pendaftaran_id' => $this->pendaftaran_id,
            'nomor_pendaftaran' => $this->nomor_pendaftaran,
            'nama_lengkap' => $this->nama_lengkap,
            'nik' => $this->nik,
            'asal_sekolah' => $this->asal_sekolah,
            'nilai_rapor' => (float) $this->nilai_rapor,
            'status' => $this->status,
            'foto_url' => $this->foto ? url('storage/' . $this->foto) : null,
            'prodi_id' => $this->prodi_id,
            'program_studi' => [
                'prodi_id' => $this->programStudi?->prodi_id,
                'nama_prodi' => $this->programStudi?->nama_prodi,
                'fakultas' => $this->programStudi?->fakultas,
            ],
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
