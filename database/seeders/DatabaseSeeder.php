<?php

namespace Database\Seeders;

use App\Models\Course;
use App\Models\Lesson;
use App\Models\User;
use Illuminate\Database\Seeder;

class CourseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('email', 'admin@admin.com')->first();

        $courses = [
            [
                'title' => 'Introduction to PHP',
                'description' => 'Learn PHP from scratch and build dynamic web applications',
                'lessons' => [
                    ['title' => 'What is PHP?', 'content' => 'PHP is a server-side scripting language used for web development'],
                    ['title' => 'Variables and Data Types', 'content' => 'Learn how to declare variables and work with different data types in PHP'],
                    ['title' => 'Functions in PHP', 'content' => 'Learn how to create and use functions in PHP'],
                    ['title' => 'Arrays in PHP', 'content' => 'Understanding arrays and how to manipulate them in PHP'],
                    ['title' => 'PHP Forms and Validation', 'content' => 'Learn how to handle forms and validate user input'],
                ]
            ],
            [
                'title' => 'Laravel Framework',
                'description' => 'Master the Laravel PHP framework for modern web development',
                'lessons' => [
                    ['title' => 'Introduction to Laravel', 'content' => 'Laravel is a PHP framework for building modern web applications'],
                    ['title' => 'Routing in Laravel', 'content' => 'Learn how to define routes and handle HTTP requests'],
                    ['title' => 'MVC Architecture', 'content' => 'Understanding Model View Controller pattern in Laravel'],
                    ['title' => 'Eloquent ORM', 'content' => 'Learn how to interact with databases using Laravel Eloquent'],
                    ['title' => 'Laravel Middleware', 'content' => 'Learn how to use middleware to filter HTTP requests'],
                ]
            ],
            [
                'title' => 'React JavaScript',
                'description' => 'Build modern user interfaces with React and JavaScript',
                'lessons' => [
                    ['title' => 'What is React?', 'content' => 'React is a JavaScript library for building user interfaces'],
                    ['title' => 'Components and Props', 'content' => 'Learn about React components and how to pass data with props'],
                    ['title' => 'State and Hooks', 'content' => 'Understanding useState and useEffect hooks in React'],
                    ['title' => 'React Router', 'content' => 'Learn how to handle navigation in React applications'],
                    ['title' => 'API Integration', 'content' => 'Learn how to fetch data from APIs in React'],
                ]
            ],
            [
                'title' => 'MySQL Database',
                'description' => 'Learn database design and SQL queries with MySQL',
                'lessons' => [
                    ['title' => 'Introduction to MySQL', 'content' => 'MySQL is an open-source relational database management system'],
                    ['title' => 'Creating Tables', 'content' => 'Learn how to create and structure database tables'],
                    ['title' => 'SELECT Queries', 'content' => 'Learn how to retrieve data from database tables'],
                    ['title' => 'INSERT and UPDATE', 'content' => 'Learn how to insert and update data in MySQL'],
                    ['title' => 'Joins and Relations', 'content' => 'Understanding database relationships and JOIN queries'],
                ]
            ],
            [
                'title' => 'HTML & CSS Fundamentals',
                'description' => 'Learn the building blocks of web development',
                'lessons' => [
                    ['title' => 'HTML Structure', 'content' => 'Learn the basic structure of an HTML document'],
                    ['title' => 'HTML Elements', 'content' => 'Understanding different HTML elements and their usage'],
                    ['title' => 'CSS Selectors', 'content' => 'Learn how to select and style HTML elements with CSS'],
                    ['title' => 'CSS Flexbox', 'content' => 'Master flexible box layout for modern web design'],
                    ['title' => 'Responsive Design', 'content' => 'Learn how to make websites work on all screen sizes'],
                ]
            ],
            [
                'title' => 'JavaScript Basics',
                'description' => 'Master JavaScript programming from zero to hero',
                'lessons' => [
                    ['title' => 'Introduction to JavaScript', 'content' => 'JavaScript is the programming language of the web'],
                    ['title' => 'Variables and Functions', 'content' => 'Learn how to declare variables and create functions'],
                    ['title' => 'DOM Manipulation', 'content' => 'Learn how to interact with HTML elements using JavaScript'],
                    ['title' => 'Events in JavaScript', 'content' => 'Understanding event listeners and handling user interactions'],
                    ['title' => 'ES6 Features', 'content' => 'Learn modern JavaScript features like arrow functions and destructuring'],
                ]
            ],
        ];

        foreach ($courses as $courseData) {
            $course = Course::create([
                'title' => $courseData['title'],
                'description' => $courseData['description'],
                'user_id' => $admin->id,
            ]);

            foreach ($courseData['lessons'] as $index => $lessonData) {
                Lesson::create([
                    'course_id' => $course->id,
                    'title' => $lessonData['title'],
                    'content' => $lessonData['content'],
                    'order' => $index + 1,
                ]);
            }
        }
    }
}