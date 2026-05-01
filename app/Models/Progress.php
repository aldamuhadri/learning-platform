<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Progress extends Model
{
    protected $fillable = [
        'user_id',
        'lesson_id',
        'completed_at',
    ];

    // Progresi i përket një përdoruesi
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Progresi i përket një leksioni
    public function lesson()
    {
        return $this->belongsTo(Lesson::class);
    }
}