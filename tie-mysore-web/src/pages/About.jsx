import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="section-title">About This Platform</h1>
                    <p className="hero-subtitle">A Community Learning Initiative by TiE Mysore</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel p-8 mb-8"
                >
                    <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--accent)' }}>Our Mission</h2>
                    <p className="mb-4 text-lg" style={{ color: '#e2e8f0' }}>
                        To foster entrepreneurship globally through mentoring, networking, education, funding, and incubation.
                        With a focus on giving back to the community, TiE’s focus is on generating and nurturing our next generation of entrepreneurs.
                    </p>
                    <p className="text-lg" style={{ color: '#e2e8f0' }}>
                        This platform serves as a digital bridge for students and founders in Mysuru to access high-quality learning resources,
                        connect with mentors, and stay updated with the vibrant startup ecosystem events.
                    </p>
                </motion.div>

                <div className="flex flex-col md:flex-row gap-8">
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="glass-panel p-6 flex-1 text-center"
                    >
                        <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(0, 86, 210, 0.2)' }}>
                            <span className="text-3xl">🎓</span>
                        </div>
                        <h3 className="text-xl font-bold mb-2">For Students</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Gain access to masterclasses, internship opportunities, and mentorship from industry veterans.
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -5 }}
                        className="glass-panel p-6 flex-1 text-center"
                    >
                        <div className="bg-red-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(255, 62, 65, 0.2)' }}>
                            <span className="text-3xl">🚀</span>
                        </div>
                        <h3 className="text-xl font-bold mb-2">For Founders</h3>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Network with investors, find co-founders, and showcase your startup to a global audience.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default About;
