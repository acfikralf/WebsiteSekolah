<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Mading;
use Illuminate\Support\Facades\Storage;
use App\Models\Fasilitas;

class SettingController extends Controller
{
    public function index()
    {
        return \Inertia\Inertia::render('Admin/Dashboard', [
            'settings'         => \App\Models\Setting::all_as_array(),
            'ekstrakurikulers' => \App\Models\Ekstrakurikuler::latest()->get(),
            'beritas'          => \App\Models\Berita::latest('tanggal')->get()->map(fn($b) => [
                'id' => $b->id,
                'judul' => $b->judul,
                'kategori' => $b->kategori,
                'status' => $b->status,
                'tanggal' => $b->tanggal->format('Y-m-d'),
                'gambar_url' => $b->gambar_url,
                'ringkasan' => $b->ringkasan,
                'konten' => $b->konten,
            ]),
            'agendas' => \App\Models\Agenda::latest('tanggal')->get()->map(fn($agenda) => [
                'id' => $agenda->id,
                'judul' => $agenda->judul,
                'tanggal' => $agenda->tanggal->format('Y-m-d'),
                'waktu' => $agenda->waktu,
                'lokasi' => $agenda->lokasi,
                'deskripsi' => $agenda->deskripsi,
            ]),
            'prestasis' => \App\Models\Prestasi::latest('tanggal')->get()->map(fn($prestasi) => [
                'id' => $prestasi->id,
                'judul' => $prestasi->judul,
                'siswa' => $prestasi->siswa,
                'kategori' => $prestasi->kategori,
                'tingkat' => $prestasi->tingkat,
                'tanggal' => $prestasi->tanggal->format('Y-m-d'),
                'foto' => $prestasi->foto,
                'deskripsi' => $prestasi->deskripsi,
            ]),

            // PERBAIKAN 1: Mengganti ordered() menjadi orderBy('urutan', 'asc')
            'gurus'     => \App\Models\Guru::orderBy('urutan', 'asc')->get()->map(fn($g) => [
                'id'       => $g->id,
                'nama'     => $g->nama,
                'jabatan'  => $g->jabatan,
                'mapel'    => $g->mapel,
                'foto_url' => $g->foto_url,
                'urutan'   => $g->urutan,
            ]),

            // PERBAIKAN 2: Mengganti ordered() menjadi orderBy('urutan', 'asc')
            'galeris' => \App\Models\Galeri::orderBy('urutan', 'asc')->get()->map(fn($g) => [
                'id'         => $g->id,
                'judul'      => $g->judul,
                'kategori'   => $g->kategori,
                'gambar'     => $g->gambar,
                'gambar_url' => $g->gambar_url,
                'urutan'     => $g->urutan,
            ]),

            'polling' => (function () {
                $p = \App\Models\Polling::with('options')->latest()->first();
                return $p ? [
                    'id'         => $p->id,
                    'pertanyaan' => $p->pertanyaan,
                    'aktif'      => $p->aktif,
                    'options'    => $p->options->map(fn($o) => [
                        'id'    => $o->id,
                        'opsi'  => $o->opsi,
                        'votes' => $o->votes,
                    ]),
                ] : null;
            })(),
            'stats' => [
                'berita'   => \App\Models\Berita::count(),
                'guru'     => \App\Models\Guru::count(),
                'prestasi' => \App\Models\Prestasi::count(),
                'agenda'   => \App\Models\Agenda::count(),
                'galeri'   => \App\Models\Galeri::count(),
                'polling'  => \App\Models\Polling::count(),
            ],

            'recentBerita' => \App\Models\Berita::latest('tanggal')->take(5)->get()->map(fn($b) => [
                'id'      => $b->id,
                'judul'   => $b->judul,
                'status'  => $b->status,
                'tanggal' => $b->tanggal?->format('Y-m-d'),
            ]),

            'recentAgenda' => \App\Models\Agenda::where('tanggal', '>=', now()->startOfDay())
                ->orderBy('tanggal')
                ->take(3)
                ->get()
                ->map(fn($a) => [
                    'id'      => $a->id,
                    'judul'   => $a->judul,
                    'tanggal' => $a->tanggal?->format('Y-m-d'),
                    'waktu'   => $a->waktu,
                    'lokasi'  => $a->lokasi,
                ]),

            'recentPrestasi' => \App\Models\Prestasi::orderBy('tanggal', 'desc')->take(3)->get()->map(fn($p) => [
                'id'       => $p->id,
                'judul'    => $p->judul,
                'siswa'    => $p->siswa,
                'kategori' => $p->kategori,
                'tingkat'  => $p->tingkat,
                'tanggal'  => $p->tanggal?->format('Y-m-d'),
                'foto_url' => $p->foto ? asset('storage/' . $p->foto) : null,
            ]),
            'invitations' => \App\Models\Invitation::with('inviter')
                ->whereNull('accepted_at')
                ->latest()
                ->get()
                ->map(fn($i) => [
                    'id'         => $i->id,
                    'email'      => $i->email,
                    'expires_at' => $i->expires_at->format('Y-m-d H:i'),
                    'inviter'    => $i->inviter?->name,
                    'created_at' => $i->created_at->format('Y-m-d'),
                ]),

            'users' => \App\Models\User::orderBy('id')->get()->map(fn($u) => [
                'id'         => $u->id,
                'name'       => $u->name,
                'email'      => $u->email,
                'created_at' => $u->created_at->format('Y-m-d'),
            ]),
            'madings' => Mading::latest()->get()->map(fn($mading) => [
                'id' => $mading->id,
                'nama_murid' => $mading->nama_murid,
                'kelas' => $mading->kelas,
                'judul' => $mading->judul,
                'kategori' => $mading->kategori,
                'konten' => $mading->konten,
                'gambar' => $mading->gambar,
                'gambar_url' => $mading->gambar
                    ? Storage::disk('public')->url($mading->gambar)
                    : null,
                'status' => $mading->status,
                'created_at' => $mading->created_at,
            ]),

            'profil' => [
                'sejarah'       => Setting::get('profil_sejarah', ''),
                'sambutan'      => Setting::get('profil_sambutan', ''),
                'kepala_nama'   => Setting::get('profil_kepala_nama', ''),
                'kepala_foto'   => Setting::get('profil_kepala_foto', null),

                'timeline'      => Setting::get('profil_timeline', ''),
                'visi'          => Setting::get('profil_visi', ''),
                'misi'          => Setting::get('profil_misi', ''),
                'tujuan'        => Setting::get('profil_tujuan', ''),
                'program'       => Setting::get('profil_program', ''),

                'npsn'          => Setting::get('profil_npsn', ''),
                'status'        => Setting::get('profil_status', ''),
                'alamat'        => Setting::get('profil_alamat', ''),
                'telepon'       => Setting::get('profil_telepon', ''),
                'email'         => Setting::get('profil_email', ''),
                'tahun_berdiri' => Setting::get('profil_tahun_berdiri', ''),
            ],

            'fasilitas' => Fasilitas::with('gambars')
                ->latest()
                ->get()
                ->map(fn($fasilitas) => [
                    'id' => $fasilitas->id,
                    'nama' => $fasilitas->nama,
                    'deskripsi_singkat' => $fasilitas->deskripsi_singkat,
                    'konten' => $fasilitas->konten,

                    'thumbnail' => $fasilitas->thumbnail,
                    'thumbnail_url' => $fasilitas->thumbnail
                        ? Storage::disk('public')->url($fasilitas->thumbnail)
                        : null,

                    'gambars' => $fasilitas->gambars->map(fn($gambar) => [
                        'id' => $gambar->id,
                        'gambar' => $gambar->gambar,
                        'gambar_url' => $gambar->gambar
                            ? Storage::disk('public')->url($gambar->gambar)
                            : null,
                    ]),

                    'created_at' => $fasilitas->created_at,
                ]),

        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'site_title'       => 'required|string|max:255',
            'site_tagline'     => 'required|string|max:255',
            'site_description' => 'nullable|string',
        ]);

        foreach ($validated as $key => $value) {
            Setting::set($key, $value);
        }

        return back()->with('success', 'Pengaturan berhasil disimpan.');
    }

    public function updateStatistik(Request $request)
    {
        $validated = $request->validate([
            'stat_siswa'           => 'required|integer|min:0',
            'stat_guru'            => 'required|integer|min:0',
            'stat_prestasi'        => 'required|integer|min:0',
            'stat_ekstrakurikuler' => 'required|integer|min:0',
        ]);

        foreach ($validated as $key => $value) {
            Setting::set($key, $value);
        }

        return back()->with('success', 'Statistik berhasil disimpan.');
    }
}
