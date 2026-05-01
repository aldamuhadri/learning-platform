import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Show({ course, isEnrolled, progress, averageRating, userRating, isAdmin, completedLessonIds }) {
    const { data, setData, post, processing, reset } = useForm({
        title: '',
        content: '',
    });

    const { post: enroll, processing: enrolling } = useForm({});

    const { data: ratingData, setData: setRatingData, post: postRating, processing: ratingProcessing, reset: resetRating } = useForm({
        rating: userRating ? userRating.rating : 5,
        comment: '',
    });

    const [editingLesson, setEditingLesson] = useState(null);
    const { data: editData, setData: setEditData, put, processing: editProcessing } = useForm({
        title: '',
        content: '',
    });

    function submitLesson(e) {
        e.preventDefault();
        post(`/courses/${course.id}/lessons`, {
            onSuccess: () => reset(),
        });
    }

    function enrollCourse() {
        enroll(`/courses/${course.id}/enroll`);
    }

    function submitRating(e) {
        e.preventDefault();
        postRating(`/courses/${course.id}/rate`, {
            onSuccess: () => resetRating(),
        });
    }

    function startEdit(lesson) {
        setEditingLesson(lesson.id);
        setEditData('title', lesson.title);
        setEditData('content', lesson.content);
    }

    function submitEdit(e, lessonId) {
        e.preventDefault();
        put(`/lessons/${lessonId}`, {
            onSuccess: () => setEditingLesson(null),
        });
    }

    return (
        <AuthenticatedLayout>
            <Head title={course.title} />
            <div style={{minHeight: '100vh', backgroundColor: '#f8fafc'}}>

                {/* Hero */}
                <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    padding: '50px 20px',
                    color: 'white'
                }}>
                    <div style={{maxWidth: '900px', margin: '0 auto'}}>
                        <h1 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '12px'}}>
                            📖 {course.title}
                        </h1>
                        <p style={{fontSize: '16px', opacity: '0.9', marginBottom: '24px'}}>
                            {course.description}
                        </p>

                        <div style={{marginBottom: '16px'}}>
                            <span style={{fontSize: '20px'}}>
                                {'⭐'.repeat(Math.round(averageRating))}
                            </span>
                            <span style={{fontSize: '14px', opacity: '0.9', marginLeft: '8px'}}>
                                {averageRating} / 5 ({course.ratings ? course.ratings.length : 0} ratings)
                            </span>
                        </div>

                        {isEnrolled && (
                            <div style={{marginBottom: '20px'}}>
                                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                                    <span style={{fontSize: '14px', opacity: '0.9'}}>Your Progress</span>
                                    <span style={{fontSize: '14px', fontWeight: 'bold'}}>{progress}%</span>
                                </div>
                                <div style={{backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '9999px', height: '10px'}}>
                                    <div style={{
                                        backgroundColor: 'white',
                                        borderRadius: '9999px',
                                        height: '10px',
                                        width: `${progress}%`,
                                        transition: 'width 0.5s ease'
                                    }}></div>
                                </div>
                            </div>
                        )}

                        {isEnrolled && progress === 100 ? (
                            <div style={{display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap'}}>
                                <span style={{
                                    backgroundColor: 'rgba(255,255,255,0.2)',
                                    color: 'white',
                                    padding: '8px 20px',
                                    borderRadius: '20px',
                                    fontSize: '14px',
                                    fontWeight: 'bold',
                                    border: '2px solid rgba(255,255,255,0.5)'
                                }}>
                                    ✓ Enrolled
                                </span>
                                <span style={{
                                    backgroundColor: '#fbbf24',
                                    color: '#1e293b',
                                    padding: '8px 20px',
                                    borderRadius: '20px',
                                    fontSize: '14px',
                                    fontWeight: 'bold',
                                }}>
                                    🏆 Course Completed!
                                </span>
                            </div>
                        ) : isEnrolled ? (
                            <span style={{
                                backgroundColor: 'rgba(255,255,255,0.2)',
                                color: 'white',
                                padding: '8px 20px',
                                borderRadius: '20px',
                                fontSize: '14px',
                                fontWeight: 'bold',
                                border: '2px solid rgba(255,255,255,0.5)'
                            }}>
                                ✓ Enrolled
                            </span>
                        ) : (
                            <button
                                onClick={enrollCourse}
                                disabled={enrolling}
                                style={{
                                    backgroundColor: 'white',
                                    color: '#667eea',
                                    padding: '12px 28px',
                                    borderRadius: '8px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '15px',
                                    fontWeight: 'bold'
                                }}
                            >
                                🎓 Enroll in Course
                            </button>
                        )}
                    </div>
                </div>

                <div style={{maxWidth: '900px', margin: '0 auto', padding: '40px 20px'}}>

                    {/* Lista e leksioneve */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '16px',
                        padding: '28px',
                        marginBottom: '32px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    }}>
                        <h2 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#1e293b'}}>
                            📝 Lessons
                        </h2>
                        {course.lessons && course.lessons.length > 0 ? (
                            course.lessons.map((lesson, index) => (
                                <div key={lesson.id} style={{
                                    padding: '16px',
                                    marginBottom: '12px',
                                    backgroundColor: completedLessonIds?.includes(lesson.id) ? '#f0fdf4' : '#f8fafc',
                                    borderRadius: '12px',
                                    border: completedLessonIds?.includes(lesson.id) ? '1px solid #86efac' : '1px solid #e2e8f0'
                                }}>
                                    {editingLesson === lesson.id ? (
                                        <form onSubmit={(e) => submitEdit(e, lesson.id)}>
                                            <input
                                                type="text"
                                                value={editData.title}
                                                onChange={e => setEditData('title', e.target.value)}
                                                style={{
                                                    width: '100%',
                                                    padding: '10px 14px',
                                                    borderRadius: '8px',
                                                    border: '2px solid #667eea',
                                                    marginBottom: '8px',
                                                    fontSize: '14px',
                                                    outline: 'none',
                                                    boxSizing: 'border-box'
                                                }}
                                            />
                                            <textarea
                                                value={editData.content}
                                                onChange={e => setEditData('content', e.target.value)}
                                                rows={3}
                                                style={{
                                                    width: '100%',
                                                    padding: '10px 14px',
                                                    borderRadius: '8px',
                                                    border: '2px solid #667eea',
                                                    marginBottom: '12px',
                                                    fontSize: '14px',
                                                    outline: 'none',
                                                    resize: 'vertical',
                                                    boxSizing: 'border-box'
                                                }}
                                            />
                                            <div style={{display: 'flex', gap: '8px'}}>
                                                <button
                                                    type="submit"
                                                    disabled={editProcessing}
                                                    style={{
                                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                        color: 'white',
                                                        padding: '8px 16px',
                                                        borderRadius: '8px',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        fontSize: '13px',
                                                        fontWeight: 'bold'
                                                    }}
                                                >
                                                    ✓ Save
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setEditingLesson(null)}
                                                    style={{
                                                        backgroundColor: '#f1f5f9',
                                                        color: '#64748b',
                                                        padding: '8px 16px',
                                                        borderRadius: '8px',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        fontSize: '13px',
                                                        fontWeight: 'bold'
                                                    }}
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </form>
                                    ) : (
                                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                            <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                                                <div style={{
                                                    width: '36px',
                                                    height: '36px',
                                                    borderRadius: '50%',
                                                    background: completedLessonIds?.includes(lesson.id)
                                                        ? 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
                                                        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'white',
                                                    fontWeight: 'bold',
                                                    fontSize: '14px',
                                                    flexShrink: 0
                                                }}>
                                                    {completedLessonIds?.includes(lesson.id) ? '✓' : index + 1}
                                                </div>
                                                <div>
                                                    <h4 style={{fontWeight: 'bold', color: '#1e293b', marginBottom: '4px'}}>
                                                        {lesson.title}
                                                    </h4>
                                                    <p style={{color: '#64748b', fontSize: '14px'}}>
                                                        {lesson.content}
                                                    </p>
                                                </div>
                                            </div>
                                            <div style={{display: 'flex', gap: '8px', marginLeft: '16px', flexShrink: 0}}>
                                                {isAdmin && (
                                                    <>
                                                        <button
                                                            onClick={() => startEdit(lesson)}
                                                            style={{
                                                                backgroundColor: '#fef9c3',
                                                                color: '#ca8a04',
                                                                padding: '6px 12px',
                                                                borderRadius: '8px',
                                                                border: 'none',
                                                                cursor: 'pointer',
                                                                fontSize: '13px',
                                                                fontWeight: 'bold'
                                                            }}
                                                        >
                                                            ✏️
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                if (confirm('Delete this lesson?')) {
                                                                    router.delete(`/lessons/${lesson.id}`);
                                                                }
                                                            }}
                                                            style={{
                                                                backgroundColor: '#fee2e2',
                                                                color: '#ef4444',
                                                                padding: '6px 12px',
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
                                                {completedLessonIds?.includes(lesson.id) ? (
                                                    <span style={{
                                                        background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                                                        color: 'white',
                                                        padding: '8px 16px',
                                                        borderRadius: '8px',
                                                        fontSize: '13px',
                                                        fontWeight: 'bold',
                                                        whiteSpace: 'nowrap'
                                                    }}>
                                                        ✓ Completed
                                                    </span>
                                                ) : (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            e.preventDefault();
                                                            router.post(`/lessons/${lesson.id}/complete`, {}, {
                                                                preserveScroll: true,
                                                                onSuccess: () => {},
                                                                onError: () => {},
                                                            });
                                                        }}
                                                        style={{
                                                            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                                            color: 'white',
                                                            padding: '8px 16px',
                                                            borderRadius: '8px',
                                                            border: 'none',
                                                            cursor: 'pointer',
                                                            fontSize: '13px',
                                                            fontWeight: 'bold',
                                                            whiteSpace: 'nowrap'
                                                        }}
                                                    >
                                                        ✓ Complete
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div style={{textAlign: 'center', padding: '40px', color: '#94a3b8'}}>
                                <div style={{fontSize: '48px', marginBottom: '12px'}}>📭</div>
                                <p>No lessons yet. Add your first lesson!</p>
                            </div>
                        )}
                    </div>

                    {/* Forma për leksion - vetëm admini */}
                    {isAdmin && (
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '28px',
                            marginBottom: '32px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                        }}>
                            <h2 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#1e293b'}}>
                                ➕ Add New Lesson
                            </h2>
                            <form onSubmit={submitLesson}>
                                <input
                                    type="text"
                                    placeholder="Lesson title..."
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
                                    placeholder="Lesson content..."
                                    value={data.content}
                                    onChange={e => setData('content', e.target.value)}
                                    rows={4}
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
                                        background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                                        color: 'white',
                                        padding: '12px 28px',
                                        borderRadius: '8px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '15px',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {processing ? 'Adding...' : '✓ Add Lesson'}
                                </button>
                            </form>
                        </div>
                    )}

                    {/* Rating Form */}
                    {isEnrolled && (
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '28px',
                            marginBottom: '32px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                        }}>
                            <h2 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#1e293b'}}>
                                ⭐ Rate this Course
                            </h2>
                            <form onSubmit={submitRating}>
                                <div style={{marginBottom: '16px'}}>
                                    <label style={{fontSize: '14px', color: '#64748b', marginBottom: '8px', display: 'block'}}>
                                        Your Rating
                                    </label>
                                    <div style={{display: 'flex', gap: '8px'}}>
                                        {[1,2,3,4,5].map(star => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRatingData('rating', star)}
                                                style={{
                                                    fontSize: '28px',
                                                    background: 'none',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    opacity: ratingData.rating >= star ? 1 : 0.3
                                                }}
                                            >
                                                ⭐
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <textarea
                                    placeholder="Write a comment (optional)..."
                                    value={ratingData.comment}
                                    onChange={e => setRatingData('comment', e.target.value)}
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
                                    disabled={ratingProcessing}
                                    style={{
                                        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                        color: 'white',
                                        padding: '12px 28px',
                                        borderRadius: '8px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '15px',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {ratingProcessing ? 'Submitting...' : '⭐ Submit Rating'}
                                </button>
                            </form>

                            {course.ratings && course.ratings.length > 0 && (
                                <div style={{marginTop: '24px'}}>
                                    <h3 style={{fontSize: '16px', fontWeight: 'bold', marginBottom: '16px', color: '#1e293b'}}>
                                        💬 Student Reviews
                                    </h3>
                                    {course.ratings.map(rating => (
                                        <div key={rating.id} style={{
                                            backgroundColor: '#f8fafc',
                                            borderRadius: '12px',
                                            padding: '16px',
                                            marginBottom: '12px',
                                            border: '1px solid #e2e8f0'
                                        }}>
                                            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                                                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                                                    <div style={{
                                                        width: '36px',
                                                        height: '36px',
                                                        borderRadius: '50%',
                                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'white',
                                                        fontWeight: 'bold',
                                                        fontSize: '14px'
                                                    }}>
                                                        {rating.user?.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span style={{fontWeight: 'bold', color: '#1e293b'}}>
                                                        {rating.user?.name}
                                                    </span>
                                                </div>
                                                <span style={{fontSize: '18px'}}>
                                                    {'⭐'.repeat(rating.rating)}
                                                </span>
                                            </div>
                                            {rating.comment && (
                                                <p style={{color: '#64748b', fontSize: '14px', marginLeft: '46px'}}>
                                                    {rating.comment}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Certifikata */}
                    {isEnrolled && progress === 100 && (
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '40px',
                            marginTop: '32px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                            textAlign: 'center',
                            border: '3px solid #fbbf24'
                        }}>
                            <div style={{fontSize: '64px', marginBottom: '16px'}}>🏆</div>
                            <h2 style={{fontSize: '28px', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px'}}>
                                Congratulations!
                            </h2>
                            <p style={{color: '#64748b', fontSize: '16px', marginBottom: '24px'}}>
                                You have successfully completed <strong>{course.title}</strong>
                            </p>
                            <div style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                padding: '20px 40px',
                                borderRadius: '12px',
                                display: 'inline-block'
                            }}>
                                <p style={{fontSize: '12px', opacity: '0.8', marginBottom: '4px'}}>CERTIFICATE OF COMPLETION</p>
                                <p style={{fontSize: '20px', fontWeight: 'bold'}}>{course.title}</p>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}