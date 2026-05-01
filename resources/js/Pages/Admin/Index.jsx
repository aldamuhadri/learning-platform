import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ totalUsers, totalCourses, totalEnrollments }) {
    return (
        <AuthenticatedLayout>
            <Head title="Admin Panel" />
            <div style={{minHeight: '100vh', backgroundColor: '#f8fafc'}}>

                {/* Hero */}
                <div style={{
                    background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
                    padding: '50px 20px',
                    color: 'white'
                }}>
                    <div style={{maxWidth: '1200px', margin: '0 auto'}}>
                        <h1 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '8px'}}>
                            ⚙️ Admin Panel
                        </h1>
                        <p style={{opacity: '0.7', fontSize: '16px'}}>
                            Manage your learning platform
                        </p>
                    </div>
                </div>

                <div style={{maxWidth: '1200px', margin: '0 auto', padding: '40px 20px'}}>

                    {/* Statistikat */}
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px'}}>
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '28px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                            borderLeft: '5px solid #667eea'
                        }}>
                            <p style={{color: '#64748b', fontSize: '14px', marginBottom: '8px'}}>Total Students</p>
                            <p style={{fontSize: '48px', fontWeight: 'bold', color: '#667eea'}}>{totalUsers}</p>
                        </div>
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '28px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                            borderLeft: '5px solid #22c55e'
                        }}>
                            <p style={{color: '#64748b', fontSize: '14px', marginBottom: '8px'}}>Total Courses</p>
                            <p style={{fontSize: '48px', fontWeight: 'bold', color: '#22c55e'}}>{totalCourses}</p>
                        </div>
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '28px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                            borderLeft: '5px solid #f59e0b'
                        }}>
                            <p style={{color: '#64748b', fontSize: '14px', marginBottom: '8px'}}>Total Enrollments</p>
                            <p style={{fontSize: '48px', fontWeight: 'bold', color: '#f59e0b'}}>{totalEnrollments}</p>
                        </div>
                    </div>

                    {/* Linqet */}
                    <h2 style={{fontSize: '22px', fontWeight: 'bold', marginBottom: '20px', color: '#1e293b'}}>
                        🛠️ Quick Actions
                    </h2>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px'}}>
                        <Link href="/courses" style={{textDecoration: 'none'}}>
                            <div style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                borderRadius: '16px',
                                padding: '32px',
                                color: 'white',
                                cursor: 'pointer'
                            }}>
                                <div style={{fontSize: '40px', marginBottom: '12px'}}>📚</div>
                                <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '8px'}}>Manage Courses</h3>
                                <p style={{opacity: '0.8', fontSize: '14px'}}>Add, edit, delete courses</p>
                            </div>
                        </Link>
                        <Link href="/admin/users" style={{textDecoration: 'none'}}>
                            <div style={{
                                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                borderRadius: '16px',
                                padding: '32px',
                                color: 'white',
                                cursor: 'pointer'
                            }}>
                                <div style={{fontSize: '40px', marginBottom: '12px'}}>👥</div>
                                <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '8px'}}>Manage Users</h3>
                                <p style={{opacity: '0.8', fontSize: '14px'}}>View and manage users</p>
                            </div>
                        </Link>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}