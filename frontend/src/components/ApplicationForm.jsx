import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ApplicationForm() {
    const [formData, setFormData] = useState({ program: 'Computer Science', gpa: '', testScore: '', essay: '' });
    const [status, setStatus] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Submitting...');

        const token = localStorage.getItem('token');
        if (!token) {
            setStatus('You must be logged in to apply.');
            return;
        }

        try {
            await axios.post('http://127.0.0.1:5000/api/application', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStatus('Application submitted successfully! Our AI is evaluating it.');
            setTimeout(() => navigate('/'), 2000);
        } catch (err) {
            setStatus(err.response?.data?.message || 'Error occurred submitting application');
        }
    };

    return (
        <div className="glass-panel" style={{ maxWidth: '700px', margin: '2rem auto' }}>
            <h2 style={{ background: 'linear-gradient(to right, #6366f1, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>
                Start Your Application
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Provide your academic details below. Our DYP AI will give a preliminary screening.</p>

            {status && <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--success)', borderRadius: '8px', marginBottom: '1.5rem', color: 'var(--success)' }}>{status}</div>}

            <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div className="form-group">
                        <label>Program of Interest</label>
                        <select name="program" value={formData.program} onChange={handleChange}>
                            <option>Computer Science</option>
                            <option>Business Administration</option>
                            <option>Mechanical Engineering</option>
                            <option>Data Science</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Cumulative GPA</label>
                        <input type="number" step="0.01" min="0" max="4" name="gpa" value={formData.gpa} onChange={handleChange} required placeholder="e.g. 3.8" />
                    </div>
                </div>

                <div className="form-group">
                    <label>Standardized Test Score (SAT)</label>
                    <input type="number" name="testScore" value={formData.testScore} onChange={handleChange} required placeholder="e.g. 1450" />
                </div>

                <div className="form-group">
                    <label>Personal Statement</label>
                    <textarea
                        name="essay"
                        rows="6"
                        value={formData.essay}
                        onChange={handleChange}
                        required
                        placeholder="Tell us why you want to join DYP University..."
                        style={{ resize: 'vertical' }}
                    />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
                    <button type="submit" className="btn btn-primary">Submit Application</button>
                </div>
            </form>
        </div>
    );
}

export default ApplicationForm;