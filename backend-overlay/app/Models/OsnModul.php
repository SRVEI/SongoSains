<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OsnModul extends Model
{
    protected $table = 'osn_moduls';

    protected $fillable = ['jenjang', 'bidang_slug', 'slug', 'judul', 'ringkas', 'isi'];

    protected function casts(): array
    {
        return [
            'isi' => 'array',
        ];
    }
}
