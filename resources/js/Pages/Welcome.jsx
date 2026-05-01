import { Head, Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="Welcome" />
            <div style={{minHeight: '100vh', backgroundColor: '#f8fafc'}}>

                {/* Navbar */}
                <nav style={{
                    backgroundColor: 'white',
                    padding: '16px 40px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
                }}>
                    <h1 style={{fontSize: '24px', fontWeight: 'bold', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
                        📚 LearnHub
                    </h1>
                    <div style={{display: 'flex', gap: '12px'}}>
                        <Link
                            href="/login"
                            style={{
                                padding: '8px 20px',
                                borderRadius: '8px',
                                border: '2px solid #667eea',
                                color: '#667eea',
                                textDecoration: 'none',
                                fontWeight: 'bold',
                                fontSize: '14px'
                            }}
                        >
                            Login
                        </Link>
                        <Link
                            href="/register"
                            style={{
                                padding: '8px 20px',
                                borderRadius: '8px',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                textDecoration: 'none',
                                fontWeight: 'bold',
                                fontSize: '14px'
                            }}
                        >
                            Register
                        </Link>
                    </div>
                </nav>

                {/* Hero */}
                <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    padding: '100px 20px',
                    textAlign: 'center',
                    color: 'white'
                }}>
                    <h1 style={{fontSize: '56px', fontWeight: 'bold', marginBottom: '20px'}}>
                        Learn Anything, Anytime 🚀
                    </h1>
                    <p style={{fontSize: '20px', opacity: '0.9', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px'}}>
                        Join thousands of students and start learning today with our amazing courses
                    </p>
                    <div style={{display: 'flex', gap: '16px', justifyContent: 'center'}}>
                        <Link
                            href="/register"
                            style={{
                                backgroundColor: 'white',
                                color: '#667eea',
                                padding: '16px 36px',
                                borderRadius: '12px',
                                textDecoration: 'none',
                                fontWeight: 'bold',
                                fontSize: '18px'
                            }}
                        >
                            Get Started Free 🎓
                        </Link>
                        <Link
                            href="/login"
                            style={{
                                backgroundColor: 'rgba(255,255,255,0.2)',
                                color: 'white',
                                padding: '16px 36px',
                                borderRadius: '12px',
                                textDecoration: 'none',
                                fontWeight: 'bold',
                                fontSize: '18px',
                                border: '2px solid rgba(255,255,255,0.5)'
                            }}
                        >
                            Login
                        </Link>
                    </div>
                </div>

                {/* Features */}
                <div style={{maxWidth: '1200px', margin: '0 auto', padding: '80px 20px'}}>
                    <h2 style={{fontSize: '36px', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#1e293b'}}>
                        Why Choose LearnHub?
                    </h2>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px'}}>
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '32px',
                            textAlign: 'center',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                        }}>
                            <div style={{fontSize: '48px', marginBottom: '16px'}}>📚</div>
                            <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1e293b'}}>Amazing Courses</h3>
                            <p style={{color: '#64748b', lineHeight: '1.6'}}>Browse through hundreds of courses taught by expert instructors</p>
                        </div>
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '32px',
                            textAlign: 'center',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                        }}>
                            <div style={{fontSize: '48px', marginBottom: '16px'}}>📊</div>
                            <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1e293b'}}>Track Progress</h3>
                            <p style={{color: '#64748b', lineHeight: '1.6'}}>Monitor your learning progress with detailed analytics and progress bars</p>
                        </div>
                        <div style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '32px',
                            textAlign: 'center',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                        }}>
                            <div style={{fontSize: '48px', marginBottom: '16px'}}>⭐</div>
                            <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1e293b'}}>Rate & Review</h3>
                            <p style={{color: '#64748b', lineHeight: '1.6'}}>Share your experience and help others find the best courses</p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div style={{
                    backgroundColor: '#1e293b',
                    padding: '40px 20px',
                    textAlign: 'center',
                    color: 'white'
                }}>
                    <h2 style={{fontSize: '28px', fontWeight: 'bold', marginBottom: '16px'}}>
                        Ready to start learning?
                    </h2>
                    <Link
                        href="/register"
                        style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            padding: '14px 32px',
                            borderRadius: '10px',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            fontSize: '16px',
                            display: 'inline-block'
                        }}
                    >
                        Join for Free 🚀
                    </Link>
                    <p style={{marginTop: '24px', opacity: '0.5', fontSize: '14px'}}>
                        © 2026 LearnHub. All rights reserved.
                    </p>
                </div>

            </div>
        </>
    );
}