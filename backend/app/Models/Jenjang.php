<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Jenjang extends Model
{
    protected $fillable = ['kode', 'nama', 'deskripsi'];

    public function mapels(): HasMany
    {
        // Urutan id = urutan pada seeder, sama dengan src/data/catalog.js.
        return $this->hasMany(Mapel::class)->orderBy('id');
    }
}
