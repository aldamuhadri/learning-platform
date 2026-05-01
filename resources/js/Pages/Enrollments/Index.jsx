import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ enrollments }) {
    return (
        <AuthenticatedLayout>
            <Head title="My Courses" />
            <div style={{minHeight: '100vh', backgroundColor: '#f8fafc'}}>

                {/* Hero */}
                <div style={{
                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    padding: '50px 20px',
                    color: 'white'
                }}>
                    <div style={{maxWidth: '1200px', margin: '0 auto'}}>
                        <h1 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '8px'}}>
                            🎓 My Courses
                        </h1>
                        <p style={{opacity: '0.9', fontSize: '16px'}}>
                            Continue your learning journey
                        </p>
                    </div>
                </div>

                <div style={{maxWidth: '1200px', margin: '0 auto', padding: '40px 20px'}}>
                    {enrollments.length > 0 ? (
                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px'}}>
                            {enrollments.map((enrollment, index) => {
                                const colors = [
                                    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                                ];
                                const color = colors[index % colors.length];
                                return (
                                    <div key={enrollment.id} style={{
                                        backgroundColor: 'white',
                                        borderRadius: '16px',
                                        overflow: 'hidden',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                    }}>
                                        <div style={{
                                            background: color,
                                            height: '100px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '40px'
                                        }}>
                                            📖
                                        </div>
                                        <div style={{padding: '20px'}}>
                                            <h3 style={{fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#1e293b'}}>
                                                {enrollment.course.title}
                                            </h3>
                                            <p style={{color: '#64748b', fontSize: '14px', marginBottom: '16px'}}>
                                                {enrollment.course.description}
                                            </p>
                                            <Link
                                                href={`/courses/${enrollment.course.id}`}
                                                style={{
                                                    background: color,
                                                    color: 'white',
                                                    padding: '10px 20px',
                                                    borderRadius: '8px',
                                                    textDecoration: 'none',
                                                    fontSize: '14px',
                                                    fontWeight: 'bold',
                                                    display: 'inline-block'
                                                }}
                                            >
                                                Continue Learning →
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div style={{textAlign: 'center', padding: '80px', color: '#94a3b8'}}>
                            <div style={{fontSize: '64px', marginBottom: '16px'}}>📭</div>
                            <p style={{fontSize: '20px', marginBottom: '16px'}}>No courses yet!</p>
                            <Link
                                href="/courses"
                                style={{
                                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                    color: 'white',
                                    padding: '12px 28px',
                                    borderRadius: '8px',
                                    textDecoration: 'none',
                                    fontWeight: 'bold'
                                }}
                            >
                                Browse Courses
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}