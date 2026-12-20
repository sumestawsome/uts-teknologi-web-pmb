<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProgramStudiResource;
use App\Models\ProgramStudi;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ProgramStudiController extends Controller
{
    /**
     * READ: Menampilkan daftar seluruh program studi (mendukung filter kata kunci).
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = ProgramStudi::query();

        if ($request->filled('keyword')) {
            $kw = $request->keyword;
            $query->where(function ($q) use ($kw) {
                $q->where('nama_prodi', 'like', "%{$kw}%")
                    ->orWhere('fakultas', 'like', "%{$kw}%");
            });
        }

        $programStudis = $query->orderBy('nama_prodi', 'asc')->get();

        return ProgramStudiResource::collection($programStudis);
    }
}
