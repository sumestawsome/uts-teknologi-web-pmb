<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePendaftaranRequest;
use App\Http\Requests\UpdatePendaftaranRequest;
use App\Http\Resources\PendaftaranPublicResource;
use App\Http\Resources\PendaftaranResource;
use App\Models\Pendaftaran;
use App\Models\ProgramStudi;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Throwable;

class PendaftaranController extends Controller
{
    /**
     * PUBLIC READ: Daftar pengumuman pendaftar (tanpa NIK dan nilai rapor).
     * Pencarian publik hanya mencakup nama lengkap dan nomor pendaftaran.
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = Pendaftaran::with('programStudi');

        if ($request->filled('keyword')) {
            $kw = $request->keyword;
            $query->where(function ($q) use ($kw) {
                $q->where('nama_lengkap', 'like', "%{$kw}%")
                    ->orWhere('nomor_pendaftaran', 'like', "%{$kw}%");
            });
        }

        if ($request->filled('prodi_id')) {
            $query->where('prodi_id', $request->prodi_id);
        }

        $limit = $request->integer('limit', 8);

        return PendaftaranPublicResource::collection(
            $query->latest('pendaftaran_id')->paginate($limit)
        );
    }

    /**
     * PUBLIC READ DETAIL: Detail pengumuman 1 calon mahasiswa (tanpa NIK dan nilai rapor).
     */
    public function show(string $id): PendaftaranPublicResource
    {
        $pendaftaran = Pendaftaran::with('programStudi')->findOrFail($id);

        return new PendaftaranPublicResource($pendaftaran);
    }

    /**
     * ADMIN READ: Daftar lengkap pendaftar untuk panitia PMB (termasuk NIK & nilai rapor).
     */
    public function adminIndex(Request $request): AnonymousResourceCollection
    {
        $query = Pendaftaran::with('programStudi');

        if ($request->filled('keyword')) {
            $kw = $request->keyword;
            $query->where(function ($q) use ($kw) {
                $q->where('nama_lengkap', 'like', "%{$kw}%")
                    ->orWhere('nik', 'like', "%{$kw}%")
                    ->orWhere('nomor_pendaftaran', 'like', "%{$kw}%");
            });
        }

        if ($request->filled('prodi_id')) {
            $query->where('prodi_id', $request->prodi_id);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $limit = $request->integer('limit', 10);

        return PendaftaranResource::collection(
            $query->latest('pendaftaran_id')->paginate($limit)
        );
    }

    /**
     * ADMIN READ DETAIL: Detail lengkap 1 calon mahasiswa untuk panitia PMB.
     */
    public function adminShow(string $id): PendaftaranResource
    {
        $pendaftaran = Pendaftaran::with('programStudi')->findOrFail($id);

        return new PendaftaranResource($pendaftaran);
    }

    /**
     * ADMIN STATS: Agregasi statistik seluruh data pendaftar langsung di database.
     */
    public function stats(): JsonResponse
    {
        $statusCounts = Pendaftaran::selectRaw('status, COUNT(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $totalLulus = (int) ($statusCounts['Lulus'] ?? 0);
        $totalMenunggu = (int) ($statusCounts['Menunggu'] ?? 0);
        $totalTidakLulus = (int) ($statusCounts['Tidak Lulus'] ?? 0);
        $totalPendaftar = (int) Pendaftaran::count();

        return response()->json([
            'data' => [
                'total_pendaftar' => $totalPendaftar,
                'total_lulus' => $totalLulus,
                'total_menunggu' => $totalMenunggu,
                'total_tidak_lulus' => $totalTidakLulus,
                'total_prodi' => (int) ProgramStudi::count(),
            ],
        ]);
    }

    /**
     * ADMIN CREATE: Tambah data calon mahasiswa baru + pasfoto opsional.
     * Nomor pendaftaran dihasilkan berbasis ID auto-increment dalam transaksi DB
     * untuk menghindari benturan akibat penghapusan data sebelumnya.
     */
    public function store(StorePendaftaranRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $fotoPath = null;

        if ($request->hasFile('foto')) {
            $fotoPath = $request->file('foto')->store('pasfoto', 'public');
        }

        try {
            $pendaftaran = DB::transaction(function () use ($validated, $fotoPath) {
                $tempNomor = 'TMP-' . bin2hex(random_bytes(8));

                $record = Pendaftaran::create([
                    'nomor_pendaftaran' => $tempNomor,
                    'nama_lengkap' => $validated['nama_lengkap'],
                    'nik' => $validated['nik'],
                    'prodi_id' => $validated['prodi_id'],
                    'asal_sekolah' => $validated['asal_sekolah'],
                    'nilai_rapor' => $validated['nilai_rapor'],
                    'status' => $validated['status'] ?? 'Menunggu',
                    'foto' => $fotoPath,
                ]);

                $year = date('Y');
                $sequence = (int) $record->pendaftaran_id;
                $nomorPendaftaran = sprintf('PMB-%s-%03d', $year, $sequence);

                while (Pendaftaran::where('nomor_pendaftaran', $nomorPendaftaran)->exists()) {
                    $sequence++;
                    $nomorPendaftaran = sprintf('PMB-%s-%03d', $year, $sequence);
                }

                $record->update(['nomor_pendaftaran' => $nomorPendaftaran]);

                return $record;
            });
        } catch (Throwable $e) {
            if ($fotoPath && Storage::disk('public')->exists($fotoPath)) {
                Storage::disk('public')->delete($fotoPath);
            }
            throw $e;
        }

        $pendaftaran->load('programStudi');

        return (new PendaftaranResource($pendaftaran))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * ADMIN UPDATE: Perbarui data pendaftar dan ganti pasfoto bila ada berkas baru.
     */
    public function update(UpdatePendaftaranRequest $request, string $id): PendaftaranResource
    {
        $pendaftaran = Pendaftaran::findOrFail($id);
        $validated = $request->validated();

        $fotoPath = $pendaftaran->foto;
        if ($request->hasFile('foto')) {
            if ($pendaftaran->foto && Storage::disk('public')->exists($pendaftaran->foto)) {
                Storage::disk('public')->delete($pendaftaran->foto);
            }
            $fotoPath = $request->file('foto')->store('pasfoto', 'public');
        }

        $pendaftaran->update([
            'nama_lengkap' => $validated['nama_lengkap'],
            'nik' => $validated['nik'],
            'prodi_id' => $validated['prodi_id'],
            'asal_sekolah' => $validated['asal_sekolah'],
            'nilai_rapor' => $validated['nilai_rapor'],
            'status' => $validated['status'],
            'foto' => $fotoPath,
        ]);

        $pendaftaran->load('programStudi');

        return new PendaftaranResource($pendaftaran);
    }

    /**
     * ADMIN DELETE: Hapus data pendaftaran beserta berkas pasfoto fisik.
     */
    public function destroy(string $id): JsonResponse
    {
        $pendaftaran = Pendaftaran::findOrFail($id);

        if ($pendaftaran->foto && Storage::disk('public')->exists($pendaftaran->foto)) {
            Storage::disk('public')->delete($pendaftaran->foto);
        }

        $pendaftaran->delete();

        return response()->json([
            'message' => 'Data pendaftaran berhasil dihapus.',
        ]);
    }
}
