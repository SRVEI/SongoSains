<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Jenjang extends Model
{
    protected $fillable = ['kode', 'nama', 'deskripsi'];

    public function mapels(): HasMany
    {
        return $this->hasMany(Mapel::class);
    }
}
