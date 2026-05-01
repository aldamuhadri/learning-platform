<?php

namespace App\Http\Controllers;

use App\Models\Progress;
use App\Models\Lesson;
use Illuminate\Http\Request;

class ProgressController extends Controller
{
    // Shëno leksionin si të përfunduar
    public function store(Lesson $lesson)
    {
        $exists = Progress::where('user_id', auth()->id())
            ->where('lesson_id', $lesson->id)
            ->exists();

        if (!$exists) {
            Progress::create([
                'user_id' => auth()->id(),
                'lesson_id' => $lesson->id,
                'completed_at' => now(),
            ]);
        }

        return redirect()->back()->with('success', 'Lesson completed!');
    }
}
