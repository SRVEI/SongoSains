<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Kelas extends Model
{
    protected $table = 'kelas';

    protected $fillable = ['mapel_id', 'nama', 'urutan'];

    public function mapel(): BelongsTo
    {
        return $this->belongsTo(Mapel::class);
    }

    public function materis(): HasMany
    {
        // Urutan id = urutan pada seeder, sama dengan src/data/catalog.js.
        return $this->hasMany(Materi::class)->orderBy('id');
    }
}
