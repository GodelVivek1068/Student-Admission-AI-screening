import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [msg, setMsg] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMsg('Authenticating...');
        try {
            const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
            const res = await axios.post(`http://127.0.0.1:5000${endpoint}`, formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setMsg('Success!');
            setTimeout(() => navigate('/'), 1000); // Redirect to dashboard
        } catch (err) {
            setMsg(err.response?.data?.message || 'Error occurred during authentication');
        }
    };

    return (
        <div className="glass-panel" style={{ maxWidth: '400px', margin: '4rem auto' }}>
            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                {isLogin ? 'Sign in to check your admission status.' : 'Register to start your journey.'}
            </p>

            {msg && <p style={{ color: msg === 'Success!' ? 'var(--success)' : 'var(--secondary)', marginBottom: '1rem' }}>{msg}</p>}

            <form onSubmit={handleSubmit}>
                {!isLogin && (
                    <div className="form-group animate-fade-in">
                        <label>Full Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                )}
                <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                    {isLogin ? 'Sign In' : 'Sign Up'}
                </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <span
                    style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}
                    onClick={() => setIsLogin(!isLogin)}
                >
                    {isLogin ? 'Sign up' : 'Sign in'}
                </span>
            </p>
        </div>
    );
}

export default Auth;
