import React from 'react';
import { Clock, MapPin, User, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const UpcomingEventCard = ({ event }) => {
    const dateObj = new Date(event.date);
    const day = dateObj.getDate();
    const month = dateObj.toLocaleString('default', { month: 'short' });

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-0 flex flex-col md:flex-row gap-0 overflow-hidden group"
        >
            {/* Date Stripe */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 flex flex-col items-center justify-center min-w-[120px] text-white relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, var(--secondary), #003c9e)' }}>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="text-4xl font-bold leading-none mb-1">{day}</span>
                <span className="text-lg font-medium tracking-wider">{month.toUpperCase()}</span>
            </div>

            {/* Content */}
            <div className="p-6 flex-grow flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-grow text-center md:text-left">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{event.title}</h3>
                    <p className="mb-4 text-sm text-muted">{event.description}</p>

                    <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-muted">
                        <div className="flex items-center gap-2">
                            <Clock size={16} />
                            <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin size={16} />
                            <span>{event.venue}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <User size={16} />
                            <span>{event.speaker}</span>
                        </div>
                    </div>
                </div>

                <div>
                    <button className="btn btn-primary group-hover:scale-105 transition-transform">
                        Register <ArrowRight size={16} className="ml-2" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default UpcomingEventCard;
