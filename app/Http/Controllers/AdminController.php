<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Course;
use App\Models\Enrollment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    // Panel kryesor i adminit
    public function index()
    {
        $totalUsers = User::where('role', 'student')->count();
        $totalCourses = Course::count();
        $totalEnrollments = Enrollment::count();

        return Inertia::render('Admin/Index', [
            'totalUsers' => $totalUsers,
            'totalCourses' => $totalCourses,
            'totalEnrollments' => $totalEnrollments,
        ]);
    }

    // Lista e përdoruesve
    public function users()
    {
        $users = User::all();
        return Inertia::render('Admin/Users', [
            'users' => $users
        ]);
    }

    // Bëje admin
    public function makeAdmin(User $user)
    {
        $user->update(['role' => 'admin']);
        return redirect()->back()->with('success', 'User is now admin!');
    }

    // Bëje student
    public function makeStudent(User $user)
    {
        $user->update(['role' => 'student']);
        return redirect()->back()->with('success', 'User is now student!');
    }

    // Fshi përdoruesin
    public function deleteUser(User $user)
    {
        $user->delete();
        return redirect()->back()->with('success', 'User deleted successfully!');
    }
}