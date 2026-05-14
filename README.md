# 📚 LearnHub - Platformë për Kurse Online

## 🌐 Fusha
E-learning / Web Application

## 📝 Përshkrimi
LearnHub është një aplikacion web ku përdoruesit mund të shikojnë kurse, të regjistrohen dhe të ndjekin materialet mësimore. Administratori ka mundësi të shtojë kurse dhe leksione, të menaxhojë përdoruesit dhe të shikojë statistika bazike për progresin e pjesëmarrësve. Sistemi përfshin gjithashtu një panel përdoruesi për ndjekjen e përparimit në kurse dhe një panel administratori për menaxhimin e përmbajtjes dhe përdoruesve.

## 🚀 Teknologjitë e Përdorura
- **Backend:** PHP me framework-un Laravel
- **Database:** MySQL
- **Frontend:** React me JavaScript, HTML dhe CSS
- **Authentication:** Laravel Breeze + Inertia.js

## ✨ Funksionalitetet

### 🎓 Studenti mund të:
- Regjistrohet dhe logohet në platformë
- Shikojë të gjitha kurset e disponueshme
- Regjistrohet në kurse (Enroll)
- Ndjekë leksionet
- Shikojë progresin e tij në përqindje (%)
- Markojë leksionet si të përfunduara ✓
- Vlerësojë kurset me yje ⭐ dhe lërë komente
- Editojë profilin e tij (emri, email, telefoni)
- Marrë certifikatë kur përfundon kursin 🏆

### ⚙️ Admini mund të:
- Shtojë, editojë dhe fshijë kurse ✏️🗑️
- Shtojë, editojë dhe fshijë leksione ✏️🗑️
- Menaxhojë përdoruesit
- Ndryshojë rolet e përdoruesve (Admin/Student)
- Fshijë përdorues
- Shikojë statistika (Total Students, Courses, Enrollments)

## 🛠️ Instalimi

### Kërkesat
- PHP >= 8.2
- Composer
- Node.js >= 18
- npm
- MySQL

### Hapat e instalimit

**1. Klono projektin:**
```bash
git clone 
cd learning-platform
```

**2. Instalo dependencies:**
```bash
composer install
npm install --legacy-peer-deps
```

**3. Konfiguro .env:**
```bash
cp .env.example .env
php artisan key:generate
```

**4. Konfiguro database në .env:**
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=learning_platform
DB_USERNAME=root
DB_PASSWORD=your_password

**5. Krijo tabelat:**
```bash
php artisan migrate
```

**6. Starto aplikacionin:**
```bash
php artisan serve
npm run dev
```

**7. Hap browserin te:**
http://127.0.0.1:8000

## 👤 Llogaritë e testimit

| Roli | Email | Password |
|------|-------|----------|
| Admin | admin@admin.com | Admin@1234 |
| Student | aldamuhadrii@gmail.com | Password@123 |

## 📁 Struktura e Projektit
learning-platform/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── AdminController.php
│   │   │   ├── CourseController.php
│   │   │   ├── LessonController.php
│   │   │   ├── EnrollmentController.php
│   │   │   ├── ProgressController.php
│   │   │   ├── RatingController.php
│   │   │   └── ProfileController.php
│   │   └── Middleware/
│   │       ├── AdminMiddleware.php
│   │       └── HandleInertiaRequests.php
│   └── Models/
│       ├── User.php
│       ├── Course.php
│       ├── Lesson.php
│       ├── Enrollment.php
│       ├── Progress.php
│       └── Rating.php
├── resources/
│   └── js/
│       └── Pages/
│           ├── Admin/
│           │   ├── Index.jsx
│           │   └── Users.jsx
│           ├── Courses/
│           │   ├── Index.jsx
│           │   ├── Show.jsx
│           │   └── Edit.jsx
│           ├── Enrollments/
│           │   └── Index.jsx
│           ├── Profile/
│           │   └── Edit.jsx
│           └── Auth/
│               ├── Login.jsx
│               └── Register.jsx
└── routes/
└── web.php

## 🗄️ Database Schema

| Tabela | Kolonat |
|--------|---------|
| users | id, name, email, password, role, phone |
| courses | id, title, description, thumbnail, user_id |
| lessons | id, course_id, title, content, order |
| enrollments | id, user_id, course_id |
| progress | id, user_id, lesson_id, completed_at |
| ratings | id, user_id, course_id, rating, comment |

## 🎨 UI/UX Features
- Dizajn modern me gradiente
- Responsive layout
- Notifikime elegante (sukses/gabim)
- Progress bar interaktiv
- Certifikatë për kurset e përfunduara 🏆
- Search për kurse dhe users
- Role-based access control

## 📅 Afati i Projektit
**Data e dorëzimit:** 10.05.2026

## 👨‍💻 Zhvilluesi
- **Praktika:** Tectigon Academy - Full Stack Development
- **Pozita:** Full Stack Developer