import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Video, Users } from 'lucide-react';

const Home = () => {
    return (
        <div className="container" style={{ padding: '10rem 2rem 6rem' }}>

            <div className="text-center mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Welcome to TiE Mysore
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="hero-subtitle"
                >
                    Connect, Learn, and Grow with the best entrepreneurial community.
                </motion.p>
            </div>

            {/* 3-Column Grid Layout */}
            <div className="grid-cols-auto gap-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>

                {/* Video Library Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-panel p-8 flex flex-col items-center text-center h-full hover:border-blue-500/30"
                >
                    <div className="p-4 rounded-full bg-red-500/10 text-red-500 mb-6 border border-red-500/20">
                        <Video size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Video Library</h3>
                    <p className="text-muted mb-8 flex-grow">
                        Access over 50+ hours of exclusive sessions from top founders and industry leaders.
                    </p>
                    <Link to="/videos" className="btn btn-primary w-full">
                        Watch Now
                    </Link>
                </motion.div>

                {/* Upcoming Events Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="glass-panel p-8 flex flex-col items-center text-center h-full hover:border-blue-500/30"
                >
                    <div className="p-4 rounded-full bg-blue-500/10 text-blue-500 mb-6 border border-blue-500/20">
                        <Calendar size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Upcoming Events</h3>
                    <p className="text-muted mb-8 flex-grow">
                        Stay updated with our flagship mixers, workshops, and networking sessions.
                    </p>
                    <Link to="/events" className="btn btn-primary w-full">
                        View Calendar
                    </Link>
                </motion.div>

                {/* Mentorship Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="glass-panel p-8 flex flex-col items-center text-center h-full hover:border-blue-500/30"
                >
                    <div className="p-4 rounded-full bg-yellow-500/10 text-yellow-500 mb-6 border border-yellow-500/20">
                        <Users size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Mentorship</h3>
                    <p className="text-muted mb-8 flex-grow">
                        Connect with our curated list of mentors to get guidance on your startup journey.
                    </p>
                    <Link to="/profiles" className="btn" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', width: '100%' }}>
                        Find a Mentor
                    </Link>
                </motion.div>

            </div>
        </div>
    );
};

export default Home;
