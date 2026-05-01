import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ courses, isAdmin }) {
    const { data, setData, post, processing } = useForm({
        title: '',
        description: '',
    });

    const [search, setSearch] = useState('');
    const filteredCourses = courses.filter(c =>
        c.title.toLowerCase().includes(search.toLowerCase())
    );

    function submit(e) {
        e.preventDefault();
        post('/courses');
    }

    return (
        <AuthenticatedLayout>
            <Head title="Courses" />
            <div style={{minHeight: '100vh', backgroundColor: '#f8fafc'}}>

                {/* Hero Section */}
                <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    padding: '60px 20px',
                    textAlign: 'center',
                    color: 'white'
                }}>
                    <h1 style={{fontSize: '42px', fontWeight: 'bold', marginBottom: '12px'}}>
                        📚 Learning Platform
                    </h1>
                    <p style={{fontSize: '18px', opacity: '0.9'}}>
                        Discover and learn from our amazing courses
                    </p>
                </div>

                <div style={{maxWidth: '1200px', margin: '0 auto', padding: '40px 20px'}}>

                    {/* Search */}
                    <h2 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '16px', color: '#1e293b'}}>
                        🎓 All Courses
                    </h2>
                    <input
                        type="text"
                        placeholder="🔍 Search courses..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            borderRadius: '8px',
                            border: '2px solid #e2e8f0',
                            marginBottom: '24px',
                            fontSize: '15px',
                            outline: 'none',
                            boxSizing: 'border-box'
                        }}
                    />

                    {/* Lista e kurseve */}
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px', marginBottom: '40px'}}>
                        {filteredCourses.map((course, index) => {
                            const colors = [
                                'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                                'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                            ];
                            const color = colors[index % colors.length];
                            return (
                                <div key={course.id} style={{
                                    backgroundColor: 'white',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                }}>
                                    <div style={{
                                        background: color,
                                        height: '120px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '48px'
                                    }}>
                                        📖
                                    </div>
                                    <div style={{padding: '20px'}}>
                                        <h3 style={{fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#1e293b'}}>
                                            {course.title}
                                        </h3>
                                        <p style={{color: '#64748b', fontSize: '14px', marginBottom: '16px', lineHeight: '1.5'}}>
                                            {course.description || 'No description available'}
                                        </p>
                                        <div style={{display: 'flex', gap: '8px'}}>
                                            <Link
                                                href={`/courses/${course.id}`}
                                                style={{
                                                    background: color,
                                                    color: 'white',
                                                    padding: '8px 16px',
                                                    borderRadius: '8px',
                                                    textDecoration: 'none',
                                                    fontSize: '13px',
                                                    fontWeight: 'bold',
                                                    flex: 1,
                                                    textAlign: 'center'
                                                }}
                                            >
                                                View Course →
                                            </Link>
                                            {isAdmin && (
                                                <>
                                                    <Link
                                                        href={`/courses/${course.id}/edit`}
                                                        style={{
                                                            backgroundColor: '#fef9c3',
                                                            color: '#ca8a04',
                                                            padding: '8px 16px',
                                                            borderRadius: '8px',
                                                            textDecoration: 'none',
                                                            fontSize: '13px',
                                                            fontWeight: 'bold'
                                                        }}
                                                    >
                                                        ✏️
                                                    </Link>
                                                    <button
                                                        onClick={() => {
                                                            if (confirm('Are you sure you want to delete this course?')) {
                                                                router.delete(`/courses/${course.id}`);
                                                            }
                                                        }}
                                                        style={{
                                                            backgroundColor: '#fee2e2',
                                                            color: '#ef4444',
                                                            padding: '8px 16px',
                                                            borderRadius: '8px',
                                                            border: 'none',
                                                            cursor: 'pointer',
                                                            fontSize: '13px',
                                                            fontWeight: 'bold'
                                                        }}
                                                    >
                                                        🗑️
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {filteredCourses.length === 0 && (
                        <div style={{textAlign: 'center', padding: '60px', color: '#94a3b8'}}>
                            <div style={{fontSize: '64px', marginBottom: '16px'}}>📭</div>
                            <p style={{fontSize: '18px'}}>No courses found!</p>
                        </div>
                    )}

                    {/* Forma për kurs — vetëm admini */}
                    {isAdmin && (
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '32px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                            border: '1px solid #e2e8f0'
                        }}>
                            <h2 style={{fontSize: '22px', fontWeight: 'bold', marginBottom: '20px', color: '#1e293b'}}>
                                ➕ Add New Course
                            </h2>
                            <form onSubmit={submit}>
                                <input
                                    type="text"
                                    placeholder="Course title..."
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        border: '2px solid #e2e8f0',
                                        marginBottom: '12px',
                                        fontSize: '15px',
                                        outline: 'none',
                                        boxSizing: 'border-box'
                                    }}
                                />
                                <textarea
                                    placeholder="Course description..."
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    rows={3}
                                    style={{
                                        width: '100%',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        border: '2px solid #e2e8f0',
                                        marginBottom: '16px',
                                        fontSize: '15px',
                                        outline: 'none',
                                        resize: 'vertical',
                                        boxSizing: 'border-box'
                                    }}
                                />
                                <button
                                    type="submit"
                                    disabled={processing}
                                    style={{
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        color: 'white',
                                        padding: '12px 28px',
                                        borderRadius: '8px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '15px',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {processing ? 'Adding...' : 'Add Course'}
                                </button>
                            </form>
                        </div>
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}