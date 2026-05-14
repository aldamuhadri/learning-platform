<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    if (auth()->check()) {
        return redirect('/courses');
    }
    return Inertia::render('Welcome');
});

Route::get('/dashboard', function () {
    $enrollments = \App\Models\Enrollment::where('user_id', auth()->id())
        ->with('course.lessons')
        ->get();

    $certificates = $enrollments->filter(function ($enrollment) {
        $course = $enrollment->course;
        $totalLessons = $course->lessons->count();
        if ($totalLessons === 0) return false;
        
        $completedLessons = \App\Models\Progress::where('user_id', auth()->id())
            ->whereIn('lesson_id', $course->lessons->pluck('id'))
            ->count();
        
        return $completedLessons === $totalLessons;
    })->map(function ($enrollment) {
        return [
            'course_id' => $enrollment->course->id,
            'course_title' => $enrollment->course->title,
            'completed_at' => $enrollment->updated_at->format('d/m/Y'),
        ];
    })->values();

    return Inertia::render('Dashboard', [
        'certificates' => $certificates,
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Routes për kurset
Route::middleware(['auth'])->group(function () {
    Route::get('/courses', [App\Http\Controllers\CourseController::class, 'index'])->name('courses.index');
    Route::post('/courses', [App\Http\Controllers\CourseController::class, 'store'])->name('courses.store');
    Route::get('/courses/{course}', [App\Http\Controllers\CourseController::class, 'show'])->name('courses.show');
    Route::delete('/courses/{course}', [App\Http\Controllers\CourseController::class, 'destroy'])->name('courses.destroy');
    Route::get('/courses/{course}/edit', [App\Http\Controllers\CourseController::class, 'edit'])->name('courses.edit');
    Route::put('/courses/{course}', [App\Http\Controllers\CourseController::class, 'update'])->name('courses.update');
});

// Routes për leksionet
Route::middleware(['auth'])->group(function () {
    Route::post('/courses/{course}/lessons', [App\Http\Controllers\LessonController::class, 'store'])->name('lessons.store');
    Route::delete('/lessons/{lesson}', [App\Http\Controllers\LessonController::class, 'destroy'])->name('lessons.destroy');
    Route::put('/lessons/{lesson}', [App\Http\Controllers\LessonController::class, 'update'])->name('lessons.update');
});

// Routes për enrollment
Route::middleware(['auth'])->group(function () {
    Route::post('/courses/{course}/enroll', [App\Http\Controllers\EnrollmentController::class, 'store'])->name('enrollments.store');
    Route::get('/my-courses', [App\Http\Controllers\EnrollmentController::class, 'index'])->name('enrollments.index');
});

// Routes për progress
Route::middleware(['auth'])->group(function () {
    Route::post('/lessons/{lesson}/complete', [App\Http\Controllers\ProgressController::class, 'store'])->name('progress.store');
});

// Routes për admin
Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('/admin', [App\Http\Controllers\AdminController::class, 'index'])->name('admin.index');
    Route::get('/admin/users', [App\Http\Controllers\AdminController::class, 'users'])->name('admin.users');
    Route::post('/admin/users/{user}/make-admin', [App\Http\Controllers\AdminController::class, 'makeAdmin'])->name('admin.makeAdmin');
    Route::post('/admin/users/{user}/make-student', [App\Http\Controllers\AdminController::class, 'makeStudent'])->name('admin.makeStudent');
    Route::delete('/admin/users/{user}', [App\Http\Controllers\AdminController::class, 'deleteUser'])->name('admin.deleteUser');
});

// Routes për rating
Route::middleware(['auth'])->group(function () {
    Route::post('/courses/{course}/rate', [App\Http\Controllers\RatingController::class, 'store'])->name('ratings.store');
});

require __DIR__.'/auth.php';
