<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Progress;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function index()
    {
        $courses = Course::with('user')->get();
        return Inertia::render('Courses/Index', [
            'courses' => $courses,
            'isAdmin' => auth()->user()->role === 'admin',
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        Course::create([
            'title' => $request->title,
            'description' => $request->description,
            'user_id' => auth()->id(),
        ]);

        return redirect()->back()->with('success', 'Course added successfully!');
    }

    public function show(Course $course)
    {
        $course->load('lessons', 'ratings.user');

        $isEnrolled = $course->enrollments()
            ->where('user_id', auth()->id())
            ->exists();

        $totalLessons = $course->lessons->count();
        $lessonIds = $course->lessons->pluck('id');

        $completedLessonIds = Progress::where('user_id', auth()->id())
            ->whereIn('lesson_id', $lessonIds)
            ->pluck('lesson_id')
            ->toArray();

        $completedCount = count($completedLessonIds);
        $progress = $totalLessons > 0 ? round(($completedCount / $totalLessons) * 100) : 0;

        $averageRating = $course->ratings->avg('rating') ?? 0;
        $userRating = $course->ratings->where('user_id', auth()->id())->first();

        return Inertia::render('Courses/Show', [
            'course' => $course,
            'isEnrolled' => $isEnrolled,
            'progress' => $progress,
            'averageRating' => round($averageRating, 1),
            'userRating' => $userRating,
            'isAdmin' => auth()->user()->role === 'admin',
            'completedLessonIds' => $completedLessonIds,
        ]);
    }

    public function edit(Course $course)
    {
        return Inertia::render('Courses/Edit', [
            'course' => $course,
        ]);
    }

    public function update(Request $request, Course $course)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $course->update([
            'title' => $request->title,
            'description' => $request->description,
        ]);

        return redirect('/courses')->with('success', 'Course updated successfully!');
    }

    public function destroy(Course $course)
    {
        $course->delete();
        return redirect()->back()->with('success', 'Course deleted successfully!');
    }
}