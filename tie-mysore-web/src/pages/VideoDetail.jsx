import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { videos } from '../data/videos';
import { ArrowLeft, User, Calendar, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const VideoDetail = () => {
    const { id } = useParams();
    const video = videos.find(v => v.id === parseInt(id));

    if (!video) {
        return <div className="container text-center py-20">Video not found</div>;
    }

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <Link to="/videos" className="flex items-center gap-2 mb-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                <ArrowLeft size={16} /> Back to Library
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-4 overflow-hidden"
            >
                {/* Video Embed */}
                <div className="aspect-video w-full bg-black mb-4 rounded overflow-hidden">
                    <iframe
                        width="100%"
                        height="100%"
                        src={video.videoUrl}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>

                <div className="p-4 md:p-8">
                    <h1 className="section-title text-left mb-2" style={{ textAlign: 'left', fontSize: '2rem' }}>{video.title}</h1>

                    <div className="flex flex-wrap gap-4 mb-8" style={{ color: 'var(--text-muted)' }}>
                        <div className="flex items-center gap-2">
                            <User size={18} color="var(--primary)" />
                            <span className="font-semibold text-white">{video.speaker}</span>
                            <span>({video.role})</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar size={18} color="var(--primary)" />
                            <span>{video.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Tag size={18} color="var(--primary)" />
                            <span>{video.topic}</span>
                        </div>
                    </div>

                    <div className="grid-cols-auto" style={{ gridTemplateColumns: 'repea(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                        <div>
                            <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--accent)' }}>About the Session</h3>
                            <p className="mb-4" style={{ color: '#e2e8f0' }}>{video.description}</p>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--accent)' }}>Key Takeaways</h3>
                            <ul className="flex flex-col gap-2">
                                {video.takeaways.map((point, index) => (
                                    <li key={index} className="flex gap-3">
                                        <span style={{ color: 'var(--primary)' }}>•</span>
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default VideoDetail;
