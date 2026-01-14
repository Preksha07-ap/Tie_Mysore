import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import headerBg from '../assets/Header.jpeg';
import { motion } from 'framer-motion';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="header-hero">
            <img
                src={headerBg}
                alt="TiE Mysore Header"
                className="header-img"
            />
            <div className="header-overlay"></div>

            <nav className="nav-bar">
                <div className="nav-container">
                    <Link to="/" className="brand">
                        TiE <span style={{ color: 'var(--primary)' }}>Mysore</span>
                    </Link>

                    {/* Desktop Menu */}
                    <ul className="nav-links">
                        <li><Link to="/videos">Video Library</Link></li>
                        <li><Link to="/events">Events</Link></li>
                        <li><Link to="/profiles">Speakers</Link></li>
                        <li><Link to="/about">About</Link></li>
                    </ul>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            <div className="hero-content">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="hero-title"
                    >
                        Learning Archive & <br /> Event Hub
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="hero-subtitle mb-8"
                    >
                        Empowering <span className="hero-highlight">Startups</span> & Entrepreneurs in Mysuru
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center' }}
                    >
                        <Link
                            to="/videos"
                            state={{ scrollToContent: true }}
                            className="btn btn-primary"
                            style={{ padding: '16px 36px', fontSize: '1.2rem', boxShadow: '0 0 30px rgba(0, 86, 210, 0.8)' }}
                        >
                            Explore Video Library
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mobile-menu glass-panel"
                >
                    <Link to="/videos" onClick={() => setIsMenuOpen(false)}>Video Library</Link>
                    <Link to="/events" onClick={() => setIsMenuOpen(false)}>Events</Link>
                    <Link to="/profiles" onClick={() => setIsMenuOpen(false)}>Speakers</Link>
                    <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
                </motion.div>
            )}
        </header>
    );
};

export default Header;
