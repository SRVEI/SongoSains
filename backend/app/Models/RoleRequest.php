<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RoleRequest extends Model
{
    protected $fillable = [
        'name',
        'email',
        'role',
        'school_name',
        'school_npsn',
        'chat_contact',
        'message',
        'status',
    ];
}
