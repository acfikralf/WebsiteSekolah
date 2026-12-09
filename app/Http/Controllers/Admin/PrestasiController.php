<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Prestasi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PrestasiController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'judul'     => 'required|string|max:255',
            'siswa'     => 'nullable|string|max:255',
            'kategori'  => 'nullable|string|max:100',
            'tingkat'   => 'nullable|string|max:100',
            'tanggal'   => 'nullable|date',
            'deskripsi' => 'nullable|string',
            'foto'      => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('foto')) {
            $fotoBaru = $request->file('foto')->store('prestasi', 'public');

            if (!$fotoBaru) {
                return back()->withErrors([
                    'foto' => 'Gagal mengunggah foto. Silakan coba kembali.',
                ]);
            }

            $data['foto'] = $fotoBaru;
        } else {
            unset($data['foto']);
        }

        Prestasi::create($data);

        return back()->with('success', 'Prestasi berhasil ditambahkan.');
    }

    public function update(Request $request, Prestasi $prestasi)
    {
        $data = $request->validate([
            'judul'     => 'required|string|max:255',
            'siswa'     => 'nullable|string|max:255',
            'kategori'  => 'nullable|string|max:100',
            'tingkat'   => 'nullable|string|max:100',
            'tanggal'   => 'nullable|date',
            'deskripsi' => 'nullable|string',
            'foto'      => 'nullable|image|max:2048',
        ]);

        $fotoLama = $prestasi->foto;

        if ($request->hasFile('foto')) {
            $fotoBaru = $request->file('foto')->store('prestasi', 'public');

            if (!$fotoBaru) {
                return back()->withErrors([
                    'foto' => 'Gagal mengunggah foto. Silakan coba kembali.',
                ]);
            }

            $data['foto'] = $fotoBaru;
        } else {
            // Pertahankan foto lama jika tidak ada upload baru.
            unset($data['foto']);
        }

        $prestasi->update($data);

        // Hapus foto lama hanya jika foto baru berhasil disimpan.
        if (
            $request->hasFile('foto') &&
            $fotoLama &&
            $fotoLama !== $prestasi->foto
        ) {
            Storage::disk('public')->delete($fotoLama);
        }

        return back()->with('success', 'Prestasi berhasil diperbarui.');
    }

    public function destroy(Prestasi $prestasi)
    {
        $fotoLama = $prestasi->foto;

        $prestasi->delete();

        if ($fotoLama) {
            Storage::disk('public')->delete($fotoLama);
        }

        return back()->with('success', 'Prestasi berhasil dihapus.');
    }
}
