<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Guru;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class GuruController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'nama'    => 'required|string|max:255',
            'jabatan' => 'nullable|string|max:255',
            'mapel'   => 'nullable|string|max:255',
            'urutan'  => 'nullable|integer',
            'foto'    => 'nullable|image|max:8192',
        ]);

        // Upload foto jika tersedia.
        if ($request->hasFile('foto')) {
            $data['foto'] = $request->file('foto')->store('guru', 'public');
        } else {
            unset($data['foto']);
        }

        $data['urutan'] = $data['urutan'] ?? 0;

        Guru::create($data);

        return back()->with('success', 'Guru berhasil ditambahkan.');
    }

    public function update(Request $request, Guru $guru)
    {
        $data = $request->validate([
            'nama'    => 'required|string|max:255',
            'jabatan' => 'nullable|string|max:255',
            'mapel'   => 'nullable|string|max:255',
            'urutan'  => 'nullable|integer',
            'foto'    => 'nullable|image|max:8192',
        ]);

        // Simpan lokasi foto lama.
        $fotoLama = $guru->foto;

        if ($request->hasFile('foto')) {

            // Upload foto baru terlebih dahulu.
            $fotoBaru = $request->file('foto')->store('guru', 'public');

            if (!$fotoBaru) {
                return back()->withErrors([
                    'foto' => 'Gagal mengunggah foto. Silakan coba kembali.',
                ]);
            }

            $data['foto'] = $fotoBaru;

        } else {
            // PENTING: Jangan menimpa foto lama dengan null.
            unset($data['foto']);
        }

        // Update data guru.
        $guru->update($data);

        // Hapus foto lama setelah update berhasil.
        if (
            $request->hasFile('foto') &&
            $fotoLama &&
            $fotoLama !== $guru->foto
        ) {
            Storage::disk('public')->delete($fotoLama);
        }

        return back()->with('success', 'Guru berhasil diperbarui.');
    }

    public function destroy(Guru $guru)
    {
        $fotoLama = $guru->foto;

        // Hapus data guru.
        $guru->delete();

        // Hapus file foto.
        if ($fotoLama) {
            Storage::disk('public')->delete($fotoLama);
        }

        return back()->with('success', 'Guru berhasil dihapus.');
    }
}
