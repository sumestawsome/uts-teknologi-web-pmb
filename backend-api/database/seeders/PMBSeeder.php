<?php

namespace Database\Seeders;

use App\Models\Pendaftaran;
use App\Models\ProgramStudi;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class PMBSeeder extends Seeder
{
    /**
     * Run the database seeds secara idempoten (aman dijalankan ulang).
     */
    public function run(): void
    {
        // 1. Akun Panitia PMB (Admin) - tidak menimpa password jika akun sudah ada
        $admin = User::firstOrCreate(
            ['email' => 'admin@pmb.ac.id'],
            [
                'name' => 'Panitia PMB',
                'password' => Hash::make('admin12345'),
                'role' => 'admin',
            ]
        );

        if ($admin->role !== 'admin') {
            $admin->update(['role' => 'admin']);
        }

        // 2. Data Program Studi
        $ilkom = ProgramStudi::firstOrCreate(
            ['nama_prodi' => 'Ilmu Komputer'],
            ['fakultas' => 'Teknik dan Kejuruan', 'kuota' => 80]
        );

        $si = ProgramStudi::firstOrCreate(
            ['nama_prodi' => 'Sistem Informasi'],
            ['fakultas' => 'Teknik dan Kejuruan', 'kuota' => 60]
        );

        ProgramStudi::firstOrCreate(
            ['nama_prodi' => 'Pendidikan Teknik Informatika'],
            ['fakultas' => 'Teknik dan Kejuruan', 'kuota' => 50]
        );

        // 3. Data Pendaftar Awal (dummy)
        Pendaftaran::firstOrCreate(
            ['nomor_pendaftaran' => 'PMB-2026-001'],
            [
                'nama_lengkap' => 'Putu Agus Sumerta Yasa',
                'nik' => '5108011204040001',
                'prodi_id' => $ilkom->prodi_id,
                'asal_sekolah' => 'SMK Negeri 3 Singaraja',
                'nilai_rapor' => 92.50,
                'status' => 'Lulus',
                'foto' => null,
            ]
        );

        Pendaftaran::firstOrCreate(
            ['nomor_pendaftaran' => 'PMB-2026-002'],
            [
                'nama_lengkap' => 'Made Aryawijaya',
                'nik' => '5108011508040002',
                'prodi_id' => $si->prodi_id,
                'asal_sekolah' => 'SMA Negeri 1 Singaraja',
                'nilai_rapor' => 88.00,
                'status' => 'Menunggu',
                'foto' => null,
            ]
        );
    }
}
