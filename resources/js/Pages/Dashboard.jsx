import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Dashboard() {
    const { auth } = usePage().props;
    const user = auth?.user;

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />
            <div style={{minHeight: '100vh', backgroundColor: '#f8fafc'}}>

                {/* Hero */}
                <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    padding: '60px 20px',
                    color: 'white',
                    textAlign: 'center'
                }}>
                    <div style={{fontSize: '64px', marginBottom: '16px'}}>👋</div>
                    <h1 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '8px'}}>
                        Welcome back, {user?.name}!
                    </h1>
                    <p style={{fontSize: '18px', opacity: '0.9'}}>
                        Continue your learning journey today
                    </p>
                </div>

                <div style={{maxWidth: '1200px', margin: '0 auto', padding: '40px 20px'}}>

                    {/* Quick Actions */}
                    <h2 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '24px', color: '#1e293b'}}>
                        🚀 Quick Actions
                    </h2>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px'}}>
                        <Link href="/courses" style={{textDecoration: 'none'}}>
                            <div style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                borderRadius: '16px',
                                padding: '28px',
                                color: 'white',
                                cursor: 'pointer'
                            }}>
                                <div style={{fontSize: '40px', marginBottom: '12px'}}>📚</div>
                                <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '8px'}}>Browse Courses</h3>
                                <p style={{opacity: '0.8', fontSize: '14px'}}>Discover new courses to learn</p>
                            </div>
                        </Link>

                        <Link href="/my-courses" style={{textDecoration: 'none'}}>
                            <div style={{
                                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                borderRadius: '16px',
                                padding: '28px',
                                color: 'white',
                                cursor: 'pointer'
                            }}>
                                <div style={{fontSize: '40px', marginBottom: '12px'}}>🎓</div>
                                <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '8px'}}>My Courses</h3>
                                <p style={{opacity: '0.8', fontSize: '14px'}}>Continue where you left off</p>
                            </div>
                        </Link>

                        <Link href="/profile" style={{textDecoration: 'none'}}>
                            <div style={{
                                background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                                borderRadius: '16px',
                                padding: '28px',
                                color: 'white',
                                cursor: 'pointer'
                            }}>
                                <div style={{fontSize: '40px', marginBottom: '12px'}}>👤</div>
                                <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '8px'}}>My Profile</h3>
                                <p style={{opacity: '0.8', fontSize: '14px'}}>Update your information</p>
                            </div>
                        </Link>

                        {user?.role === 'admin' && (
                            <Link href="/admin" style={{textDecoration: 'none'}}>
                                <div style={{
                                    background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
                                    borderRadius: '16px',
                                    padding: '28px',
                                    color: 'white',
                                    cursor: 'pointer'
                                }}>
                                    <div style={{fontSize: '40px', marginBottom: '12px'}}>⚙️</div>
                                    <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '8px'}}>Admin Panel</h3>
                                    <p style={{opacity: '0.8', fontSize: '14px'}}>Manage your platform</p>
                                </div>
                            </Link>
                        )}
                    </div>

                    {/* Info Card */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '16px',
                        padding: '28px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '20px'
                    }}>
                        <div style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '28px',
                            fontWeight: 'bold',
                            flexShrink: 0
                        }}>
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h3 style={{fontSize: '18px', fontWeight: 'bold', color: '#1e293b', marginBottom: '4px'}}>
                                {user?.name}
                            </h3>
                            <p style={{color: '#64748b', fontSize: '14px', marginBottom: '4px'}}>
                                {user?.email}
                            </p>
                            <span style={{
                                backgroundColor: user?.role === 'admin' ? '#ede9fe' : '#dcfce7',
                                color: user?.role === 'admin' ? '#7c3aed' : '#16a34a',
                                padding: '2px 10px',
                                borderRadius: '20px',
                                fontSize: '12px',
                                fontWeight: '600'
                            }}>
                                {user?.role === 'admin' ? '⚙️ Admin' : '🎓 Student'}
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
