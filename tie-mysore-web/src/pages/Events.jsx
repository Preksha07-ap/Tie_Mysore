import React, { useState } from 'react';
import { upcomingEvents, pastEvents } from '../data/events';
import UpcomingEventCard from '../components/UpcomingEventCard';
import PastEventCard from '../components/PastEventCard';
import { motion, AnimatePresence } from 'framer-motion';

const Events = () => {
    const [view, setView] = useState('upcoming'); // 'upcoming' | 'past'

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div className="text-center mb-8">
                <h1 className="section-title">Events Hub</h1>
                <p className="hero-subtitle mb-6">Join us for learning, networking, and growth.</p>

                {/* View Toggle */}
                <div className="inline-flex rounded-full p-1 glass-panel">
                    <button
                        onClick={() => setView('upcoming')}
                        className={`btn ${view === 'upcoming' ? 'btn-primary' : ''}`}
                        style={{ background: view !== 'upcoming' ? 'transparent' : undefined, fontSize: '0.9rem' }}
                    >
                        Upcoming Events
                    </button>
                    <button
                        onClick={() => setView('past')}
                        className={`btn ${view === 'past' ? 'btn-primary' : ''}`}
                        style={{ background: view !== 'past' ? 'transparent' : undefined, fontSize: '0.9rem' }}
                    >
                        Past Archive
                    </button>
                </div>
            </div>

            <div className="max-w-4xl mx-auto min-h-[500px]">
                <AnimatePresence mode="wait">
                    {view === 'upcoming' ? (
                        <motion.div
                            key="upcoming"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col gap-6"
                        >
                            {upcomingEvents.map(event => (
                                <UpcomingEventCard key={event.id} event={event} />
                            ))}
                            {upcomingEvents.length === 0 && <p className="text-center text-muted">No upcoming events at the moment.</p>}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="past"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col gap-6"
                        >
                            {pastEvents.map(event => (
                                <PastEventCard key={event.id} event={event} />
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Events;
