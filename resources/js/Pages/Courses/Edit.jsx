import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Edit({ course }) {
    const { data, setData, put, processing, errors } = useForm({
        title: course.title || '',
        description: course.description || '',
    });

    function submit(e) {
        e.preventDefault();
        put(`/courses/${course.id}`);
    }

    return (
        <AuthenticatedLayout>
            <Head title="Edit Course" />
            <div style={{minHeight: '100vh', backgroundColor: '#f8fafc'}}>

                <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    padding: '50px 20px',
                    color: 'white'
                }}>
                    <div style={{maxWidth: '700px', margin: '0 auto'}}>
                        <h1 style={{fontSize: '32px', fontWeight: 'bold'}}>
                            ✏️ Edit Course
                        </h1>
                    </div>
                </div>

                <div style={{maxWidth: '700px', margin: '0 auto', padding: '40px 20px'}}>
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '16px',
                        padding: '32px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    }}>
                        <form onSubmit={submit}>
                            <div style={{marginBottom: '16px'}}>
                                <label style={{display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '6px'}}>
                                    Course Title
                                </label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        border: errors.title ? '2px solid #ef4444' : '2px solid #e2e8f0',
                                        fontSize: '15px',
                                        outline: 'none',
                                        boxSizing: 'border-box'
                                    }}
                                />
                                {errors.title && <p style={{color: '#ef4444', fontSize: '13px', marginTop: '4px'}}>{errors.title}</p>}
                            </div>

                            <div style={{marginBottom: '24px'}}>
                                <label style={{display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '6px'}}>
                                    Course Description
                                </label>
                                <textarea
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    rows={4}
                                    style={{
                                        width: '100%',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        border: '2px solid #e2e8f0',
                                        fontSize: '15px',
                                        outline: 'none',
                                        resize: 'vertical',
                                        boxSizing: 'border-box'
                                    }}
                                />
                            </div>

                            <div style={{display: 'flex', gap: '12px'}}>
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
                                        fontWeight: 'bold',
                                        flex: 1
                                    }}
                                >
                                    {processing ? 'Saving...' : '✓ Save Changes'}
                                </button>
                                <Link
                                    href="/courses"
                                    style={{
                                        backgroundColor: '#f1f5f9',
                                        color: '#64748b',
                                        padding: '12px 28px',
                                        borderRadius: '8px',
                                        textDecoration: 'none',
                                        fontSize: '15px',
                                        fontWeight: 'bold',
                                        textAlign: 'center'
                                    }}
                                >
                                    Cancel
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}