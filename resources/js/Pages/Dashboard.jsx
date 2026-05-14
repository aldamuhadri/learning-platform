import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { jsPDF } from 'jspdf';

export default function Dashboard({ certificates }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    function downloadCertificate(certificate) {
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
        });

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        // Background
        doc.setFillColor(245, 247, 255);
        doc.rect(0, 0, pageWidth, pageHeight, 'F');

        // Border i jashtëm
        doc.setDrawColor(102, 126, 234);
        doc.setLineWidth(3);
        doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

        // Border i brendshëm
        doc.setDrawColor(118, 75, 162);
        doc.setLineWidth(1);
        doc.rect(14, 14, pageWidth - 28, pageHeight - 28);

        // Titulli kryesor
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(36);
        doc.setTextColor(102, 126, 234);
        doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, 45, { align: 'center' });

        // Vija dekorative
        doc.setDrawColor(102, 126, 234);
        doc.setLineWidth(0.5);
        doc.line(40, 52, pageWidth - 40, 52);

        // "This is to certify that"
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(14);
        doc.setTextColor(100, 100, 100);
        doc.text('This is to certify that', pageWidth / 2, 70, { align: 'center' });

        // Emri i studentit
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(28);
        doc.setTextColor(30, 41, 59);
        doc.text(user?.name || 'Student', pageWidth / 2, 90, { align: 'center' });

        // Vija poshtë emrit
        doc.setDrawColor(118, 75, 162);
        doc.setLineWidth(0.5);
        doc.line(80, 95, pageWidth - 80, 95);

        // "has successfully completed"
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(14);
        doc.setTextColor(100, 100, 100);
        doc.text('has successfully completed the course', pageWidth / 2, 110, { align: 'center' });

        // Emri i kursit
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(22);
        doc.setTextColor(102, 126, 234);
        doc.text(certificate.course_title, pageWidth / 2, 128, { align: 'center' });

        // Data
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(12);
        doc.setTextColor(100, 100, 100);
        doc.text(`Completed on: ${certificate.completed_at}`, pageWidth / 2, 148, { align: 'center' });

        // Footer
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(16);
        doc.setTextColor(102, 126, 234);
        doc.text('LearnHub', pageWidth / 2, 170, { align: 'center' });

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(150, 150, 150);
        doc.text('Online Learning Platform', pageWidth / 2, 178, { align: 'center' });

        // Shkarko PDF
        doc.save(`Certificate-${certificate.course_title}.pdf`);
    }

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
                        gap: '20px',
                        marginBottom: '40px'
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

                    {/* Certifikatat */}
                    {certificates && certificates.length > 0 && (
                        <div>
                            <h2 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '24px', color: '#1e293b'}}>
                                🏆 My Certificates
                            </h2>
                            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px'}}>
                                {certificates.map((certificate, index) => (
                                    <div key={index} style={{
                                        backgroundColor: 'white',
                                        borderRadius: '16px',
                                        padding: '28px',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                        border: '2px solid #fbbf24',
                                        textAlign: 'center'
                                    }}>
                                        <div style={{fontSize: '48px', marginBottom: '12px'}}>🏆</div>
                                        <h3 style={{fontSize: '18px', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px'}}>
                                            {certificate.course_title}
                                        </h3>
                                        <p style={{color: '#64748b', fontSize: '13px', marginBottom: '16px'}}>
                                            Completed on: {certificate.completed_at}
                                        </p>
                                        <button
                                            onClick={() => downloadCertificate(certificate)}
                                            style={{
                                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                color: 'white',
                                                padding: '10px 24px',
                                                borderRadius: '8px',
                                                border: 'none',
                                                cursor: 'pointer',
                                                fontSize: '14px',
                                                fontWeight: 'bold',
                                                width: '100%'
                                            }}
                                        >
                                            📄 Download Certificate
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}