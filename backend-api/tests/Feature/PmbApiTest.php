<?php

namespace Tests\Feature;

use App\Models\Pendaftaran;
use App\Models\ProgramStudi;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class PmbApiTest extends TestCase
{
    use RefreshDatabase;

    private ProgramStudi $prodiIlkom;

    private ProgramStudi $prodiSi;

    private User $admin;

    private User $regularUser;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');

        $this->prodiIlkom = ProgramStudi::create([
            'nama_prodi' => 'Ilmu Komputer',
            'fakultas' => 'Teknik dan Kejuruan',
            'kuota' => 80,
        ]);

        $this->prodiSi = ProgramStudi::create([
            'nama_prodi' => 'Sistem Informasi',
            'fakultas' => 'Teknik dan Kejuruan',
            'kuota' => 60,
        ]);

        $this->admin = User::create([
            'name' => 'Panitia Test',
            'email' => 'panitia.test@example.test',
            'password' => Hash::make('secret-admin-pass'),
            'role' => 'admin',
        ]);

        $this->regularUser = User::create([
            'name' => 'User Biasa',
            'email' => 'user.test@example.test',
            'password' => Hash::make('secret-user-pass'),
            'role' => 'user',
        ]);
    }

    private function createDummyPendaftar(array $overrides = []): Pendaftaran
    {
        return Pendaftaran::create(array_merge([
            'nomor_pendaftaran' => 'PMB-' . date('Y') . '-001',
            'nama_lengkap' => 'Calon Mahasiswa Satu',
            'nik' => '9999000011110001',
            'prodi_id' => $this->prodiIlkom->prodi_id,
            'asal_sekolah' => 'SMA Contoh 1',
            'nilai_rapor' => 90.50,
            'status' => 'Lulus',
            'foto' => null,
        ], $overrides));
    }

    public function test_get_program_studis_returns_list(): void
    {
        $response = $this->getJson('/api/program-studis');

        $response->assertStatus(200)
            ->assertJsonCount(2, 'data')
            ->assertJsonFragment(['nama_prodi' => 'Ilmu Komputer'])
            ->assertJsonMissing(['id' => $this->prodiIlkom->prodi_id]);
    }

    public function test_get_public_pendaftarans_supports_search_and_filter(): void
    {
        $this->createDummyPendaftar([
            'nomor_pendaftaran' => 'PMB-2026-001',
            'nama_lengkap' => 'Budi Santoso',
            'nik' => '9999000011110001',
            'prodi_id' => $this->prodiIlkom->prodi_id,
        ]);
        $this->createDummyPendaftar([
            'nomor_pendaftaran' => 'PMB-2026-002',
            'nama_lengkap' => 'Siti Aminah',
            'nik' => '9999000011110002',
            'prodi_id' => $this->prodiSi->prodi_id,
        ]);

        $this->getJson('/api/pendaftarans?keyword=Budi')
            ->assertStatus(200)
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.nama_lengkap', 'Budi Santoso');

        $this->getJson('/api/pendaftarans?prodi_id=' . $this->prodiSi->prodi_id)
            ->assertStatus(200)
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.nama_lengkap', 'Siti Aminah');
    }

    public function test_public_endpoints_do_not_expose_nik_or_nilai_rapor_or_search_by_nik(): void
    {
        $pendaftar = $this->createDummyPendaftar([
            'nik' => '9999000011119999',
            'nilai_rapor' => 91.25,
        ]);

        $listResponse = $this->getJson('/api/pendaftarans');
        $listResponse->assertStatus(200)
            ->assertJsonMissingPath('data.0.nik')
            ->assertJsonMissingPath('data.0.nilai_rapor')
            ->assertJsonMissingPath('data.0.price')
            ->assertJsonMissingPath('data.0.category');

        $detailResponse = $this->getJson('/api/pendaftarans/' . $pendaftar->pendaftaran_id);
        $detailResponse->assertStatus(200)
            ->assertJsonMissingPath('data.nik')
            ->assertJsonMissingPath('data.nilai_rapor');

        // Pencarian publik berdasarkan NIK harus tidak mengembalikan hasil
        $searchByNik = $this->getJson('/api/pendaftarans?keyword=9999000011119999');
        $searchByNik->assertStatus(200)->assertJsonCount(0, 'data');
    }

    public function test_admin_login_succeeds(): void
    {
        $response = $this->postJson('/api/login', [
            'email' => $this->admin->email,
            'password' => 'secret-admin-pass',
        ]);

        $response->assertStatus(200)
            ->assertJsonStructure(['message', 'token', 'token_type', 'user'])
            ->assertJsonPath('user.role', 'admin');
    }

    public function test_unauthenticated_requests_are_rejected_with_401(): void
    {
        $this->getJson('/api/profile')->assertStatus(401);
        $this->getJson('/api/admin/pendaftarans')->assertStatus(401);
        $this->getJson('/api/admin/pendaftarans/stats')->assertStatus(401);
        $this->postJson('/api/pendaftarans', [])->assertStatus(401);
    }

    public function test_non_admin_and_self_registered_users_are_rejected_with_403(): void
    {
        $token = $this->regularUser->createToken('test_user')->plainTextToken;

        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/admin/pendaftarans')
            ->assertStatus(403);

        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/pendaftarans', [])
            ->assertStatus(403);

        // Upaya privilege escalation lewat POST /api/register dengan role: 'admin'
        $regResponse = $this->postJson('/api/register', [
            'name' => 'Self Registered',
            'email' => 'self@example.test',
            'password' => 'password123',
            'role' => 'admin',
        ]);

        $regResponse->assertStatus(201)->assertJsonPath('user.role', 'user');
        $newToken = $regResponse->json('token');

        app('auth')->forgetGuards();

        $this->withHeader('Authorization', 'Bearer ' . $newToken)
            ->getJson('/api/admin/pendaftarans/stats')
            ->assertStatus(403);
    }

    public function test_admin_can_store_pendaftar_with_pasfoto(): void
    {
        $token = $this->admin->createToken('test_admin')->plainTextToken;
        $foto = UploadedFile::fake()->image('pasfoto.jpg', 300, 400);

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->post('/api/pendaftarans', [
                'nama_lengkap' => 'Dewi Lestari',
                'nik' => '0102030405060708',
                'prodi_id' => $this->prodiIlkom->prodi_id,
                'asal_sekolah' => 'SMAN 2 Contoh',
                'nilai_rapor' => 94.75,
                'status' => 'Lulus',
                'foto' => $foto,
            ], ['Accept' => 'application/json']);

        $response->assertStatus(201)
            ->assertJsonPath('data.nama_lengkap', 'Dewi Lestari')
            ->assertJsonPath('data.nik', '0102030405060708')
            ->assertJsonPath('data.program_studi.nama_prodi', 'Ilmu Komputer')
            ->assertJsonMissingPath('data.price')
            ->assertJsonMissingPath('data.category');

        $stored = Pendaftaran::first();
        $this->assertNotNull($stored->foto);
        Storage::disk('public')->assertExists($stored->foto);
        $this->assertNotEmpty($response->json('data.foto_url'));
    }

    public function test_invalid_nik_and_status_return_422(): void
    {
        $token = $this->admin->createToken('test_admin')->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/pendaftarans', [
                'nama_lengkap' => 'Test Invalid',
                'nik' => 'ABCDEFGHIJKLMNOP',
                'prodi_id' => $this->prodiIlkom->prodi_id,
                'asal_sekolah' => 'SMA Invalid',
                'nilai_rapor' => 120,
                'status' => 'StatusAsal',
            ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['nik', 'nilai_rapor', 'status']);
    }

    public function test_duplicate_nik_returns_422(): void
    {
        $this->createDummyPendaftar(['nik' => '9999000011112222']);
        $token = $this->admin->createToken('test_admin')->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/pendaftarans', [
                'nama_lengkap' => 'Duplikat NIK',
                'nik' => '9999000011112222',
                'prodi_id' => $this->prodiIlkom->prodi_id,
                'asal_sekolah' => 'SMA Duplikat',
                'nilai_rapor' => 85,
                'status' => 'Menunggu',
            ]);

        $response->assertStatus(422)->assertJsonValidationErrors(['nik']);
    }

    public function test_admin_can_update_pendaftar_via_method_spoofing_and_manage_foto(): void
    {
        $token = $this->admin->createToken('test_admin')->plainTextToken;
        $oldFotoPath = UploadedFile::fake()->image('old.jpg', 300, 400)->store('pasfoto', 'public');
        $pendaftar = $this->createDummyPendaftar(['foto' => $oldFotoPath]);

        // 1. Update tanpa foto baru -> foto lama dipertahankan & NIK sama diizinkan
        $updateWithoutFoto = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->post('/api/pendaftarans/' . $pendaftar->pendaftaran_id . '?_method=PUT', [
                'nama_lengkap' => 'Nama Diperbarui',
                'nik' => $pendaftar->nik,
                'prodi_id' => $this->prodiSi->prodi_id,
                'asal_sekolah' => 'SMA Baru',
                'nilai_rapor' => 89.00,
                'status' => 'Menunggu',
            ], ['Accept' => 'application/json']);

        $updateWithoutFoto->assertStatus(200)
            ->assertJsonPath('data.nama_lengkap', 'Nama Diperbarui')
            ->assertJsonPath('data.status', 'Menunggu');
        Storage::disk('public')->assertExists($oldFotoPath);

        // 2. Update dengan foto baru -> foto lama dihapus & foto baru tersimpan
        $newFoto = UploadedFile::fake()->image('new.png', 300, 400);
        $updateWithFoto = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->post('/api/pendaftarans/' . $pendaftar->pendaftaran_id . '?_method=PUT', [
                'nama_lengkap' => 'Nama Foto Baru',
                'nik' => $pendaftar->nik,
                'prodi_id' => $this->prodiSi->prodi_id,
                'asal_sekolah' => 'SMA Baru',
                'nilai_rapor' => 95.00,
                'status' => 'Lulus',
                'foto' => $newFoto,
            ], ['Accept' => 'application/json']);

        $updateWithFoto->assertStatus(200);
        $pendaftar->refresh();
        Storage::disk('public')->assertMissing($oldFotoPath);
        Storage::disk('public')->assertExists($pendaftar->foto);
    }

    public function test_admin_can_delete_pendaftar_and_physical_foto(): void
    {
        $token = $this->admin->createToken('test_admin')->plainTextToken;
        $fotoPath = UploadedFile::fake()->image('hapus.jpg', 300, 400)->store('pasfoto', 'public');
        $pendaftar = $this->createDummyPendaftar(['foto' => $fotoPath]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->deleteJson('/api/pendaftarans/' . $pendaftar->pendaftaran_id);

        $response->assertStatus(200);
        $this->assertDatabaseMissing('pendaftarans', ['pendaftaran_id' => $pendaftar->pendaftaran_id]);
        Storage::disk('public')->assertMissing($fotoPath);
    }

    public function test_store_after_delete_generates_unique_nomor_pendaftaran(): void
    {
        $token = $this->admin->createToken('test_admin')->plainTextToken;
        $first = $this->createDummyPendaftar([
            'nomor_pendaftaran' => 'PMB-' . date('Y') . '-001',
            'nik' => '9999000011110001',
        ]);
        $this->createDummyPendaftar([
            'nomor_pendaftaran' => 'PMB-' . date('Y') . '-002',
            'nik' => '9999000011110002',
        ]);

        // Hapus data pertama sehingga count() menjadi 1
        $first->delete();

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/pendaftarans', [
                'nama_lengkap' => 'Pendaftar Ketiga',
                'nik' => '9999000011110003',
                'prodi_id' => $this->prodiIlkom->prodi_id,
                'asal_sekolah' => 'SMA Contoh 3',
                'nilai_rapor' => 87.50,
                'status' => 'Menunggu',
            ]);

        $response->assertStatus(201);
        $generated = $response->json('data.nomor_pendaftaran');
        $this->assertMatchesRegularExpression('/^PMB-\d{4}-\d{3,}$/', $generated);
        $this->assertNotEquals('PMB-' . date('Y') . '-002', $generated);
    }

    public function test_logout_revokes_token_and_cannot_be_reused(): void
    {
        $loginRes = $this->postJson('/api/login', [
            'email' => $this->admin->email,
            'password' => 'secret-admin-pass',
        ]);
        $token = $loginRes->json('token');

        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/logout')
            ->assertStatus(200);

        app('auth')->forgetGuards();

        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/profile')
            ->assertStatus(401);
    }

    public function test_admin_stats_returns_accurate_database_totals(): void
    {
        $token = $this->admin->createToken('test_admin')->plainTextToken;
        $this->createDummyPendaftar(['nomor_pendaftaran' => 'PMB-2026-001', 'nik' => '9999000011110001', 'status' => 'Lulus']);
        $this->createDummyPendaftar(['nomor_pendaftaran' => 'PMB-2026-002', 'nik' => '9999000011110002', 'status' => 'Menunggu']);
        $this->createDummyPendaftar(['nomor_pendaftaran' => 'PMB-2026-003', 'nik' => '9999000011110003', 'status' => 'Tidak Lulus']);
        $this->createDummyPendaftar(['nomor_pendaftaran' => 'PMB-2026-004', 'nik' => '9999000011110004', 'status' => 'Lulus']);

        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/admin/pendaftarans/stats')
            ->assertStatus(200)
            ->assertJsonPath('data.total_pendaftar', 4)
            ->assertJsonPath('data.total_lulus', 2)
            ->assertJsonPath('data.total_menunggu', 1)
            ->assertJsonPath('data.total_tidak_lulus', 1)
            ->assertJsonPath('data.total_prodi', 2);
    }

    public function test_legacy_ecommerce_aliases_are_removed(): void
    {
        $this->getJson('/api/products')->assertStatus(404);
        $this->getJson('/api/categories')->assertStatus(404);
    }
}
