<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Fasilitas;
use App\Models\FasilitasGambar;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class FasilitasController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard', [
            'activeSection' => 'fasilitas',
            // Load fasilitas beserta gambar-gambar galerinya
            'fasilitasList' => Fasilitas::with('gambars')->latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
            'deskripsi_singkat' => 'nullable|string',
            'konten' => 'nullable|string',
            'thumbnail' => 'nullable|image|max:4096',
            'gambars' => 'nullable|array',
            'gambars.*' => 'image|max:4096',
        ]);

        $data = $request->except(['gambars']);
        
        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('fasilitas/thumbnails', 'public');
        }

        $fasilitas = Fasilitas::create($data);

        // Upload banyak gambar galeri
        if ($request->hasFile('gambars')) {
            foreach ($request->file('gambars') as $file) {
                $path = $file->store('fasilitas/galleries', 'public');
                $fasilitas->gambars()->create(['gambar' => $path]);
            }
        }

        return back()->with('success', 'Fasilitas berhasil ditambahkan.');
    }

    public function update(Request $request, Fasilitas $fasilitas)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
            'deskripsi_singkat' => 'nullable|string',
            'konten' => 'nullable|string',
            'thumbnail' => 'nullable|image|max:4096',
            'gambars' => 'nullable|array',
            'gambars.*' => 'image|max:4096',
        ]);

        $data = $request->except(['gambars']);

        if ($request->hasFile('thumbnail')) {
            if ($fasilitas->thumbnail && Storage::disk('public')->exists($fasilitas->thumbnail)) {
                Storage::disk('public')->delete($fasilitas->thumbnail);
            }
            $data['thumbnail'] = $request->file('thumbnail')->store('fasilitas/thumbnails', 'public');
        }

        $fasilitas->update($data);

        // Tambah gambar galeri baru (jika ada)
        if ($request->hasFile('gambars')) {
            foreach ($request->file('gambars') as $file) {
                $path = $file->store('fasilitas/galleries', 'public');
                $fasilitas->gambars()->create(['gambar' => $path]);
            }
        }

        return back()->with('success', 'Fasilitas berhasil diperbarui.');
    }

    public function destroy(Fasilitas $fasilitas)
    {
        // Hapus thumbnail
        if ($fasilitas->thumbnail && Storage::disk('public')->exists($fasilitas->thumbnail)) {
            Storage::disk('public')->delete($fasilitas->thumbnail);
        }
        
        // Hapus semua gambar galeri
        foreach ($fasilitas->gambars as $gambar) {
            if (Storage::disk('public')->exists($gambar->gambar)) {
                Storage::disk('public')->delete($gambar->gambar);
            }
        }

        $fasilitas->delete(); // Cascade akan menghapus record di tabel fasilitas_gambars
        return back()->with('success', 'Fasilitas berhasil dihapus.');
    }

    // Fungsi khusus untuk menghapus 1 gambar galeri dari dalam form edit
    public function destroyGambar(FasilitasGambar $gambar)
    {
        if (Storage::disk('public')->exists($gambar->gambar)) {
            Storage::disk('public')->delete($gambar->gambar);
        }
        $gambar->delete();
        return back()->with('success', 'Foto galeri dihapus.');
    }
}