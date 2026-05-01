<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    protected $fillable = [
        'course_id',
        'title',
        'content',
        'order',
    ];

    // Leksioni i përket një kursi
    public function course()
    {
        return $this->belongsTo(Course::class);
    }

    // Leksioni ka shumë progrese
    public function progress()
    {
        return $this->hasMany(Progress::class);
    }
}
