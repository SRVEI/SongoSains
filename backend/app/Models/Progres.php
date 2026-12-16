<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Progres extends Model
{
    protected $table = 'progres';

    protected $fillable = ['user_id', 'materi_key', 'selesai', 'skor', 'data'];

    protected function casts(): array
    {
        return [
            'selesai' => 'boolean',
            'skor' => 'integer',
            'data' => 'array',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
