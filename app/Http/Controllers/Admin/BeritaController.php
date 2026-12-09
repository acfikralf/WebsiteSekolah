<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Berita;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BeritaController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul'     => 'required|string|max:255',
            'ringkasan' => 'nullable|string|max:500',
            'konten'    => 'required|string',
            'kategori'  => 'required|string|max:100',
            'status'    => 'required|in:draft,published',
            'tanggal'   => 'required|date',
            'gambar'    => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('gambar')) {
            $gambarBaru = $request->file('gambar')->store('berita', 'public');

            if (!$gambarBaru) {
                return back()->withErrors([
                    'gambar' => 'Gagal mengunggah gambar. Silakan coba kembali.',
                ]);
            }

            $validated['gambar'] = $gambarBaru;
        } else {
            unset($validated['gambar']);
        }

        $validated['slug'] = Str::slug($validated['judul']) . '-' . time();

        Berita::create($validated);

        return back()->with('success', 'Berita berhasil ditambahkan.');
    }

    public function update(Request $request, Berita $berita)
    {
        $validated = $request->validate([
            'judul'     => 'required|string|max:255',
            'ringkasan' => 'nullable|string|max:500',
            'konten'    => 'required|string',
            'kategori'  => 'required|string|max:100',
            'status'    => 'required|in:draft,published',
            'tanggal'   => 'required|date',
            'gambar'    => 'nullable|image|max:2048',
        ]);

        $gambarLama = $berita->gambar;

        if ($request->hasFile('gambar')) {
            $gambarBaru = $request->file('gambar')->store('berita', 'public');

            if (!$gambarBaru) {
                return back()->withErrors([
                    'gambar' => 'Gagal mengunggah gambar. Silakan coba kembali.',
                ]);
            }

            $validated['gambar'] = $gambarBaru;
        } else {
            // Jangan sampai gambar lama tertimpa null.
            unset($validated['gambar']);
        }

        $berita->update($validated);

        // Hapus gambar lama setelah gambar baru berhasil disimpan.
        if (
            $request->hasFile('gambar') &&
            $gambarLama &&
            $gambarLama !== $berita->gambar
        ) {
            Storage::disk('public')->delete($gambarLama);
        }

        return back()->with('success', 'Berita berhasil diperbarui.');
    }

    public function destroy(Berita $berita)
    {
        $gambarLama = $berita->gambar;

        $berita->delete();

        if ($gambarLama) {
            Storage::disk('public')->delete($gambarLama);
        }

        return back()->with('success', 'Berita berhasil dihapus.');
    }
}
