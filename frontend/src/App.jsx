import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ApplicationForm from './components/ApplicationForm';
import StatusPage from './components/StatusPage';
import Chatbot from './components/Chatbot';
import Auth from './components/Auth';
import './index.css';

function App() {
    return (
        <Router>
            <div className="container animate-fade-in">
                <header className="app-header">
                    <h1>DYP Admissions</h1>
                    <nav className="nav-links">
                        <Link to="/">Dashboard</Link>
                        <Link to="/apply">New Application</Link>
                        <Link to="/auth" className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>Login</Link>
                    </nav>
                </header>

                <main>
                    <Routes>
                        <Route path="/" element={<StatusPage />} />
                        <Route path="/apply" element={<ApplicationForm />} />
                        <Route path="/auth" element={<Auth />} />
                    </Routes>
                </main>

                {/* Chatbot is a persistent float widget */}
                <Chatbot />
            </div>
        </Router>
    );
}

export default App;
