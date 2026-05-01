import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';

export default function Edit({ user }) {
    const { data, setData, patch, processing, errors } = useForm({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
    });

    function submit(e) {
        e.preventDefault();
        patch('/profile');
    }

    return (
        <AuthenticatedLayout>
            <Head title="My Profile" />
            <div style={{minHeight: '100vh', backgroundColor: '#f8fafc'}}>

                {/* Hero */}
                <div style={{
                    background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                    padding: '50px 20px',
                    color: 'white',
                    textAlign: 'center'
                }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(255,255,255,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '36px',
                        fontWeight: 'bold',
                        margin: '0 auto 16px',
                        border: '3px solid white'
                    }}>
                        {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <h1 style={{fontSize: '28px', fontWeight: 'bold', marginBottom: '8px'}}>
                        {user.name}
                    </h1>
                    <span style={{
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        padding: '4px 16px',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: 'bold'
                    }}>
                        {user.role === 'admin' ? '⚙️ Admin' : '🎓 Student'}
                    </span>
                </div>

                <div style={{maxWidth: '700px', margin: '0 auto', padding: '40px 20px'}}>

                    {/* Profile Form */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '16px',
                        padding: '32px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                        marginBottom: '24px'
                    }}>
                        <h2 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '24px', color: '#1e293b'}}>
                            👤 Edit Profile
                        </h2>
                        <form onSubmit={submit}>
                            <div style={{marginBottom: '16px'}}>
                                <label style={{display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '6px'}}>
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        border: errors.name ? '2px solid #ef4444' : '2px solid #e2e8f0',
                                        fontSize: '15px',
                                        outline: 'none',
                                        boxSizing: 'border-box'
                                    }}
                                />
                                {errors.name && <p style={{color: '#ef4444', fontSize: '13px', marginTop: '4px'}}>{errors.name}</p>}
                            </div>

                            <div style={{marginBottom: '16px'}}>
                                <label style={{display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '6px'}}>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        border: errors.email ? '2px solid #ef4444' : '2px solid #e2e8f0',
                                        fontSize: '15px',
                                        outline: 'none',
                                        boxSizing: 'border-box'
                                    }}
                                />
                                {errors.email && <p style={{color: '#ef4444', fontSize: '13px', marginTop: '4px'}}>{errors.email}</p>}
                            </div>

                            <div style={{marginBottom: '24px'}}>
                                <label style={{display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '6px'}}>
                                    Phone Number
                                </label>
                                <input
                                    type="text"
                                    placeholder="+383 44 123 456"
                                    value={data.phone}
                                    onChange={e => setData('phone', e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        border: errors.phone ? '2px solid #ef4444' : '2px solid #e2e8f0',
                                        fontSize: '15px',
                                        outline: 'none',
                                        boxSizing: 'border-box'
                                    }}
                                />
                                {errors.phone && <p style={{color: '#ef4444', fontSize: '13px', marginTop: '4px'}}>{errors.phone}</p>}
                            </div>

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
                                    fontWeight: 'bold',
                                    width: '100%'
                                }}
                            >
                                {processing ? 'Saving...' : '✓ Save Changes'}
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
