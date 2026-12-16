<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RoleRequest extends Model
{
    protected $fillable = [
        'name',
        'email',
        'role',
        'chat_contact',
        'message',
        'status',
    ];
}
