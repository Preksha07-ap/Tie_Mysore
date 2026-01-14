import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { videos } from '../data/videos';
import VideoCard from '../components/VideoCard';
import { motion } from 'framer-motion';

const VideoLibrary = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [filterType, setFilterType] = useState('topic'); // 'topic' or 'speaker'

    const topics = ['All', ...new Set(videos.map(v => v.topic))];
    const speakers = ['All', ...new Set(videos.map(v => v.speaker))];

    const filteredVideos = useMemo(() => {
        if (activeFilter === 'All') return videos;
        if (filterType === 'topic') return videos.filter(v => v.topic === activeFilter);
        if (filterType === 'speaker') return videos.filter(v => v.speaker === activeFilter);
        return videos;
    }, [activeFilter, filterType]);

    // Auto-scroll logic
    const location = useLocation();

    useEffect(() => {
        if (location.state?.scrollToContent) {
            const element = document.getElementById('video-library-content');
            if (element) {
                // Small delay to ensure render
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        } else {
            // Optional: Scroll to top if just navigating normally (optional enhancement)
            window.scrollTo(0, 0);
        }
    }, [location]);

    return (
        <div id="video-library-content" className="container" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
            <div className="text-center mb-12">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="section-title"
                >
                    Video Library
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="hero-subtitle"
                >
                    Explore our archive of talks and sessions.
                </motion.p>
            </div>

            {/* Filter Controls */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-panel p-6 mb-12 flex flex-col gap-6 items-center"
                style={{ maxWidth: '800px', margin: '0 auto 4rem' }}
            >
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => { setFilterType('topic'); setActiveFilter('All'); }}
                        className={`btn ${filterType === 'topic' ? 'btn-primary' : ''}`}
                        style={{ background: filterType !== 'topic' ? 'transparent' : undefined }}
                    >
                        By Topic
                    </button>
                    <button
                        onClick={() => { setFilterType('speaker'); setActiveFilter('All'); }}
                        className={`btn ${filterType === 'speaker' ? 'btn-primary' : ''}`}
                        style={{ background: filterType !== 'speaker' ? 'transparent' : undefined }}
                    >
                        By Speaker
                    </button>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                    {(filterType === 'topic' ? topics : speakers).map(item => (
                        <button
                            key={item}
                            onClick={() => setActiveFilter(item)}
                            style={{
                                padding: '10px 20px',
                                borderRadius: '50px',
                                border: '1px solid var(--border-linear)',
                                background: activeFilter === item ? 'rgba(255, 62, 65, 0.15)' : 'transparent',
                                color: activeFilter === item ? '#fff' : 'var(--text-muted)',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                fontWeight: activeFilter === item ? '600' : '400'
                            }}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Video Grid */}
            <div className="grid-cols-auto gap-8">
                {filteredVideos.map((video, index) => (
                    <motion.div
                        key={video.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <VideoCard video={video} />
                    </motion.div>
                ))}
            </div>

            {filteredVideos.length === 0 && (
                <div className="text-center p-4">
                    <p className="text-muted">No videos found for this filter.</p>
                </div>
            )}
        </div>
    );
};

export default VideoLibrary;
