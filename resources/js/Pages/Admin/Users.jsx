import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Users({ users }) {
    const [search, setSearch] = useState('');
    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AuthenticatedLayout>
            <Head title="Manage Users" />
            <div style={{minHeight: '100vh', backgroundColor: '#f8fafc'}}>

                {/* Hero */}
                <div style={{
                    background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
                    padding: '50px 20px',
                    color: 'white'
                }}>
                    <div style={{maxWidth: '1200px', margin: '0 auto'}}>
                        <h1 style={{fontSize: '36px', fontWeight: 'bold', marginBottom: '8px'}}>
                            👥 Manage Users
                        </h1>
                        <p style={{opacity: '0.7', fontSize: '16px'}}>
                            {users.length} total users
                        </p>
                    </div>
                </div>

                <div style={{maxWidth: '1200px', margin: '0 auto', padding: '40px 20px'}}>

                    {/* Search */}
                    <input
                        type="text"
                        placeholder="🔍 Search users..."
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

                    {/* Tabela */}
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    }}>
                        <table style={{width: '100%', borderCollapse: 'collapse'}}>
                            <thead>
                                <tr style={{backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0'}}>
                                    <th style={{padding: '16px 20px', textAlign: 'left', fontSize: '13px', color: '#64748b', fontWeight: '600'}}>NAME</th>
                                    <th style={{padding: '16px 20px', textAlign: 'left', fontSize: '13px', color: '#64748b', fontWeight: '600'}}>EMAIL</th>
                                    <th style={{padding: '16px 20px', textAlign: 'left', fontSize: '13px', color: '#64748b', fontWeight: '600'}}>ROLE</th>
                                    <th style={{padding: '16px 20px', textAlign: 'left', fontSize: '13px', color: '#64748b', fontWeight: '600'}}>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.map(user => (
                                    <tr key={user.id} style={{borderBottom: '1px solid #f1f5f9'}}>
                                        <td style={{padding: '16px 20px'}}>
                                            <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                                                <div style={{
                                                    width: '40px',
                                                    height: '40px',
                                                    borderRadius: '50%',
                                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'white',
                                                    fontWeight: 'bold',
                                                    fontSize: '16px'
                                                }}>
                                                    {user.name.charAt(0).toUpperCase()}
                                                </div>
                                                <span style={{fontWeight: '600', color: '#1e293b'}}>{user.name}</span>
                                            </div>
                                        </td>
                                        <td style={{padding: '16px 20px', color: '#64748b'}}>{user.email}</td>
                                        <td style={{padding: '16px 20px'}}>
                                            <span style={{
                                                backgroundColor: user.role === 'admin' ? '#ede9fe' : '#dcfce7',
                                                color: user.role === 'admin' ? '#7c3aed' : '#16a34a',
                                                padding: '4px 12px',
                                                borderRadius: '20px',
                                                fontSize: '12px',
                                                fontWeight: '600'
                                            }}>
                                                {user.role === 'admin' ? '⚙️ Admin' : '🎓 Student'}
                                            </span>
                                        </td>
                                        <td style={{padding: '16px 20px'}}>
                                            <div style={{display: 'flex', gap: '8px'}}>
                                                {user.role === 'student' ? (
                                                    <button
                                                        onClick={() => router.post(`/admin/users/${user.id}/make-admin`)}
                                                        style={{
                                                            backgroundColor: '#ede9fe',
                                                            color: '#7c3aed',
                                                            padding: '6px 14px',
                                                            borderRadius: '8px',
                                                            border: 'none',
                                                            cursor: 'pointer',
                                                            fontSize: '13px',
                                                            fontWeight: '600'
                                                        }}
                                                    >
                                                        Make Admin
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => router.post(`/admin/users/${user.id}/make-student`)}
                                                        style={{
                                                            backgroundColor: '#dcfce7',
                                                            color: '#16a34a',
                                                            padding: '6px 14px',
                                                            borderRadius: '8px',
                                                            border: 'none',
                                                            cursor: 'pointer',
                                                            fontSize: '13px',
                                                            fontWeight: '600'
                                                        }}
                                                    >
                                                        Make Student
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => {
                                                        if (confirm('Are you sure you want to delete this user?')) {
                                                            router.delete(`/admin/users/${user.id}`);
                                                        }
                                                    }}
                                                    style={{
                                                        backgroundColor: '#fee2e2',
                                                        color: '#ef4444',
                                                        padding: '6px 14px',
                                                        borderRadius: '8px',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        fontSize: '13px',
                                                        fontWeight: '600'
                                                    }}
                                                >
                                                    🗑️ Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}