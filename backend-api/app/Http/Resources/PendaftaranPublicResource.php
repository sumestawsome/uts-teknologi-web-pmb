<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PendaftaranPublicResource extends JsonResource
{
    /**
     * Transform the resource for public announcement endpoints (excludes NIK and nilai_rapor).
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'pendaftaran_id' => $this->pendaftaran_id,
            'nomor_pendaftaran' => $this->nomor_pendaftaran,
            'nama_lengkap' => $this->nama_lengkap,
            'asal_sekolah' => $this->asal_sekolah,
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
