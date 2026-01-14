import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Calendar, User } from 'lucide-react';
import { motion } from 'framer-motion';

const VideoCard = ({ video }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-panel group cursor-pointer"
            style={{ border: '1px solid rgba(255,255,255,0.05)' }}
        >
            {/* Thumbnail Container */}
            <div className="relative aspect-video overflow-hidden">
                <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="rounded-full bg-white/10 p-4 backdrop-blur-md border border-white/20"
                        style={{ animation: 'pulse-glow 2s infinite' }}
                    >
                        <PlayCircle size={48} className="text-white" fill="rgba(255,255,255,0.2)" />
                    </motion.div>
                </div>
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10">
                    {video.topic}
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col h-full bg-gradient-to-b from-transparent to-black/20">
                <h3 className="text-lg font-bold mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors">
                    {video.title}
                </h3>

                <div className="flex items-center gap-2 text-sm text-muted mb-2">
                    <User size={14} className="text-blue-500" />
                    <span>{video.speaker}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted mb-6">
                    <Calendar size={14} className="text-blue-500" />
                    <span>{video.date}</span>
                </div>

                <div className="mt-auto pt-4 border-t border-white/5">
                    <Link
                        to={`/video/${video.id}`}
                        className="text-sm font-semibold flex items-center justify-between text-white group-hover:text-blue-400 transition-colors"
                    >
                        Watch Video
                        <span className="opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">→</span>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default VideoCard;
