<?php

namespace App\Http\Controllers;

use App\Models\Enrollment;
use App\Models\Course;
use Illuminate\Http\Request;

class EnrollmentController extends Controller
{
    // Regjistrohu në kurs
    public function store(Course $course)
    {
        $exists = Enrollment::where('user_id', auth()->id())
            ->where('course_id', $course->id)
            ->exists();

        if ($exists) {
            return redirect()->back()->with('error', 'Already enrolled!');
        }

        Enrollment::create([
            'user_id' => auth()->id(),
            'course_id' => $course->id,
        ]);

        return redirect()->back()->with('success', 'Enrolled successfully!');
    }

    // Shiko kurset e mia
    public function index()
    {
        $enrollments = Enrollment::where('user_id', auth()->id())
            ->with('course')
            ->get();

        return inertia('Enrollments/Index', [
            'enrollments' => $enrollments
        ]);
    }
}
