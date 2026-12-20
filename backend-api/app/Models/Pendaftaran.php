<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Pendaftaran extends Model
{
    use HasFactory;

    protected $table = 'pendaftarans';
    protected $primaryKey = 'pendaftaran_id';
    protected $fillable = [
        'nomor_pendaftaran',
        'nama_lengkap',
        'nik',
        'prodi_id',
        'asal_sekolah',
        'nilai_rapor',
        'status',
        'foto',
    ];

    public function programStudi(): BelongsTo
    {
        return $this->belongsTo(ProgramStudi::class, 'prodi_id', 'prodi_id');
    }
}
