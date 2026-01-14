import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            background: 'var(--bg-card)',
            padding: '2rem 0',
            marginTop: '4rem',
            borderTop: '1px solid rgba(255,255,255,0.05)'
        }}>
            <div className="container text-center">
                <h2 className="brand" style={{ marginBottom: '1rem' }}>TiE Mysore</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                    Fostering Entrepreneurship through Mentoring, Networking, and Education.
                </p>
                <div className="flex justify-between items-center" style={{
                    maxWidth: '300px',
                    margin: '0 auto',
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem'
                }}>
                    <span>© 2026 TiE Mysore</span>
                    {/* Placeholders for social links */}
                    <span>LinkedIn</span>
                    <span>Twitter</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
