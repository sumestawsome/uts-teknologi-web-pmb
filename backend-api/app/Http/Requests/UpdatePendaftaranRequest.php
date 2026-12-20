<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePendaftaranRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'nama_lengkap' => 'required|string|max:150',
            'nik' => [
                'required',
                'string',
                'digits:16',
                Rule::unique('pendaftarans', 'nik')->ignore($this->route('id'), 'pendaftaran_id'),
            ],
            'prodi_id' => 'required|integer|exists:program_studis,prodi_id',
            'asal_sekolah' => 'required|string|max:150',
            'nilai_rapor' => 'required|numeric|between:0,100',
            'status' => 'required|string|in:Menunggu,Lulus,Tidak Lulus',
            'foto' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ];
    }

    /**
     * Custom validation messages in Indonesian.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'nama_lengkap.required' => 'Nama lengkap calon mahasiswa wajib diisi.',
            'nama_lengkap.max' => 'Nama lengkap maksimal 150 karakter.',
            'nik.required' => 'NIK wajib diisi.',
            'nik.digits' => 'NIK harus terdiri dari tepat 16 digit angka.',
            'nik.unique' => 'NIK sudah digunakan oleh pendaftar lain.',
            'prodi_id.required' => 'Program studi pilihan wajib dipilih.',
            'prodi_id.integer' => 'Format program studi tidak valid.',
            'prodi_id.exists' => 'Program studi yang dipilih tidak ditemukan.',
            'asal_sekolah.required' => 'Asal sekolah wajib diisi.',
            'asal_sekolah.max' => 'Asal sekolah maksimal 150 karakter.',
            'nilai_rapor.required' => 'Nilai rapor wajib diisi.',
            'nilai_rapor.numeric' => 'Nilai rapor harus berupa angka.',
            'nilai_rapor.between' => 'Nilai rapor harus berada pada rentang 0 sampai 100.',
            'status.required' => 'Status seleksi wajib dipilih.',
            'status.in' => 'Status seleksi hanya boleh bernilai Menunggu, Lulus, atau Tidak Lulus.',
            'foto.image' => 'Berkas pasfoto harus berupa gambar.',
            'foto.mimes' => 'Format pasfoto harus JPG, JPEG, atau PNG.',
            'foto.max' => 'Ukuran pasfoto maksimal 2 MB.',
        ];
    }
}
