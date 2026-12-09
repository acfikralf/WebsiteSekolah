<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Fasilitas extends Model
{
    protected $fillable = ['nama', 'deskripsi_singkat', 'konten', 'thumbnail'];
    protected $appends = ['thumbnail_url'];

    public function getThumbnailUrlAttribute()
    {
        return $this->thumbnail ? asset('storage/' . $this->thumbnail) : null;
    }

    // Relasi: Satu fasilitas punya banyak gambar galeri
    public function gambars()
    {
        return $this->hasMany(FasilitasGambar::class);
    }
}