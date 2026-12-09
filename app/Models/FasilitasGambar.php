<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FasilitasGambar extends Model
{
    protected $fillable = ['fasilitas_id', 'gambar'];
    protected $appends = ['gambar_url'];

    public function getGambarUrlAttribute()
    {
        return $this->gambar ? asset('storage/' . $this->gambar) : null;
    }
}