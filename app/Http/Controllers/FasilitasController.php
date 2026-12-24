<?php

namespace App\Http\Controllers;

use App\Models\Fasilitas;
use Inertia\Inertia;

class FasilitasController extends Controller
{
    public function index()
    {
        return Inertia::render('Fasilitas/Index', [
            'fasilitasList' => Fasilitas::withCount('gambars')
                ->latest()
                ->get()
        ]);
    }

    public function show(Fasilitas $fasilitas)
    {
        // Load fasilitas beserta gambar galerinya
        $fasilitas->load('gambars');
        
        return Inertia::render('Fasilitas/Show', [
            'fasilitas' => $fasilitas,
            'lainnya' => Fasilitas::withCount('gambars')
                ->where('id', '!=', $fasilitas->id)
                ->take(3)
                ->get()
        ]);
    }
}