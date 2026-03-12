import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function StatusPage() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    useEffect(() => {
        const fetchApplications = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setLoading(false);
                return;
            }
            try {
                const res = await axios.get('http://127.0.0.1:5000/api/application', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setApplications(res.data);
            } catch (err) {
                console.error("Failed to fetch applications");
            } finally {
                setLoading(false);
            }
        };
        fetchApplications();
    }, []);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Loading Dashboard...</div>;

    if (!user) {
        return (
            <div className="glass-panel" style={{ textAlign: 'center', marginTop: '4rem' }}>
                <h2>Welcome to DYP Admissions</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Please log in to track your applications.</p>
                <Link to="/auth" className="btn btn-primary">Go to Login</Link>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Dashboard</h2>
                <span>Welcome, <strong style={{ color: 'var(--primary)' }}>{user.name}</strong></span>
            </div>

            {applications.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>You haven't submitted any applications yet.</p>
                    <Link to="/apply" className="btn btn-primary">Start New Application</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {applications.map(app => (
                        <div key={app._id} className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>{app.program}</h3>
                                <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <span>Submitted: {new Date(app.submittedAt).toLocaleDateString()}</span>
                                    <span>GPA: {app.gpa}</span>
                                    <span>Test: {app.testScore}</span>
                                </div>
                            </div>

                            <div style={{ textAlign: 'right' }}>
                                <div style={{
                                    display: 'inline-block',
                                    padding: '0.4rem 1rem',
                                    borderRadius: '20px',
                                    fontSize: '0.85rem',
                                    fontWeight: 600,
                                    backgroundColor: app.status === 'Approved' ? 'rgba(16, 185, 129, 0.2)'
                                        : app.status === 'Rejected' ? 'rgba(239, 68, 68, 0.2)'
                                            : 'rgba(99, 102, 241, 0.2)',
                                    color: app.status === 'Approved' ? 'var(--success)'
                                        : app.status === 'Rejected' ? '#ef4444'
                                            : 'var(--primary)',
                                    marginBottom: '0.5rem'
                                }}>
                                    {app.status}
                                </div>
                                {app.aiScreeningScore !== null && (
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        AI Screen Score: <span style={{ color: 'var(--text-main)', fontWeight: 'bold' }}>{app.aiScreeningScore}/100</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default StatusPage;
