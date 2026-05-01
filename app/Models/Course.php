<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    protected $fillable = [
        'title',
        'description',
        'thumbnail',
        'user_id',
    ];

    // Kursi i përket një përdoruesi (admin)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Kursi ka shumë leksione
    public function lessons()
    {
        return $this->hasMany(Lesson::class);
    }

    // Kursi ka shumë regjistrime
    public function enrollments()
    {
        return $this->hasMany(Enrollment::class);
    }

    public function ratings()
    {
    return $this->hasMany(Rating::class);
    }
}
