<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ProgramStudi extends Model
{
    use HasFactory;

    protected $table = 'program_studis';
    protected $primaryKey = 'prodi_id';
    protected $fillable = ['nama_prodi', 'fakultas', 'kuota'];

    public function pendaftarans(): HasMany
    {
        return $this->hasMany(Pendaftaran::class, 'prodi_id', 'prodi_id');
    }
}
