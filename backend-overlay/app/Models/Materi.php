<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Materi extends Model
{
    protected $fillable = ['kelas_id', 'slug', 'judul', 'ringkasan', 'video_url', 'model_url', 'kuis'];

    protected $casts = [
        'kuis' => 'array',
    ];

    public function kelas(): BelongsTo
    {
        return $this->belongsTo(Kelas::class);
    }
}
