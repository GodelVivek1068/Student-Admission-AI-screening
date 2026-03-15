import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hello! I'm the DYP AI Admission Assistant. How can I help you today?", isBot: true }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const latestMessageRef = useRef(null);

    useEffect(() => {
        if (latestMessageRef.current) {
            latestMessageRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages, isTyping]);

    const toggleChat = () => setIsOpen(!isOpen);

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = input;
        setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
        setInput('');
        setIsTyping(true);

        try {
            const token = localStorage.getItem('token');
            const headers = token ? { Authorization: `Bearer ${token}` } : {};

            const res = await axios.post('http://127.0.0.1:5000/api/chatbot', { message: userMessage }, { headers });

            setTimeout(() => {
                setMessages(prev => [...prev, { text: res.data.reply, isBot: true }]);
                setIsTyping(false);
            }, 600);
        } catch (err) {
            setMessages(prev => [...prev, { text: "Sorry, I'm having trouble connecting to my server.", isBot: true }]);
            setIsTyping(false);
        }
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <button
                onClick={toggleChat}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                    border: 'none',
                    color: 'white',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    boxShadow: '0 8px 32px rgba(236, 72, 153, 0.4)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                {isOpen ? '✕' : '💬'}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="glass-panel animate-fade-in" style={{
                    position: 'fixed',
                    bottom: '6rem',
                    right: '2rem',
                    width: '350px',
                    height: '500px',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: 0,
                    overflow: 'hidden',
                    zIndex: 1000,
                    boxShadow: '0 12px 40px rgba(0,0,0,0.5)'
                }}>
                    {/* Chat Header */}
                    <div style={{
                        padding: '1rem',
                        background: 'rgba(0,0,0,0.2)',
                        borderBottom: '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 8px var(--success)' }}></div>
                        <h3 style={{ margin: 0, fontSize: '1rem' }}>DYP AI Support</h3>
                    </div>

                    {/* Chat Messages */}
                    <div style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: '1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}>
                        {messages.map((msg, idx) => (
                            <div key={idx} style={{
                                alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
                                background: msg.isBot ? 'rgba(255,255,255,0.05)' : 'var(--primary)',
                                padding: '0.8rem 1rem',
                                borderRadius: msg.isBot ? '16px 16px 16px 0' : '16px 16px 0 16px',
                                maxWidth: '80%',
                                fontSize: '0.9rem',
                                lineHeight: '1.4',
                                border: msg.isBot ? '1px solid var(--border-color)' : 'none'
                            }}>
                                {msg.text}
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ alignSelf: 'flex-start', color: 'var(--text-muted)', fontSize: '0.8rem', padding: '0.5rem' }}>
                                AI is typing...
                            </div>
                        )}
                        <div ref={latestMessageRef} />
                    </div>

                    {/* Chat Input */}
                    <form onSubmit={sendMessage} style={{
                        padding: '1rem',
                        borderTop: '1px solid var(--border-color)',
                        display: 'flex',
                        gap: '0.5rem'
                    }}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your message..."
                            style={{
                                background: 'rgba(0,0,0,0.3)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '20px',
                                padding: '0.6rem 1rem',
                                flex: 1,
                                fontSize: '0.9rem'
                            }}
                        />
                        <button type="submit" style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--primary)',
                            cursor: 'pointer',
                            padding: '0 0.5rem',
                            fontWeight: 'bold',
                            fontSize: '1.2rem'
                        }}>
                            ➤
                        </button>
                    </form>
                </div>
            )}
        </>
    );
}

export default Chatbot;
