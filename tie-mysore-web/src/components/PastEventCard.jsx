import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Image, Video, PlayCircle, X, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Helper Component for Skeleton Loader (Shimmer)
const ShimmerImage = ({ src, alt, className, style, onClick }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div
            className={`relative overflow-hidden ${className}`}
            style={{ ...style, backgroundColor: '#1e293b' }}
            onClick={onClick}
        >
            {/* Skeleton Loader Overlay */}
            {!isLoaded && <div className="absolute inset-0 shimmer z-20" />}

            <img
                src={src}
                alt={alt}
                onLoad={() => setIsLoaded(true)}
                className={`w-full h-full object-cover transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
        </div>
    );
};

const PastEventCard = ({ event }) => {
    const [lightboxImage, setLightboxImage] = useState(null);

    const openLightbox = (imgSrc) => setLightboxImage(imgSrc);
    const closeLightbox = () => setLightboxImage(null);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
        >
            {/* Main Compact Card Layout */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-white/20 transition-colors">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Left Column: Poster (Max 350px) */}
                    <div className="relative group overflow-hidden rounded-2xl border border-white/5" style={{ maxHeight: '350px' }}>
                        <ShimmerImage
                            src={event.poster}
                            alt={event.title}
                            className="w-full h-full cursor-pointer group-hover:scale-105 transition-transform duration-700"
                            onClick={() => openLightbox(event.poster)}
                        />
                        {/* Hover Overlay for Poster */}
                        <div
                            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer pointer-events-none"
                        >
                            <Maximize2 className="text-white drop-shadow-md" size={32} />
                        </div>
                    </div>

                    {/* Right Column: Content & Gallery */}
                    <div className="flex flex-col h-full">
                        {/* Header */}
                        <div className="mb-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-2xl font-bold text-white">{event.title}</h3>
                                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-blue-300 whitespace-nowrap">
                                    {event.date}
                                </span>
                            </div>
                            <p className="text-muted text-sm leading-relaxed mb-6 border-l-2 border-white/10 pl-4">
                                {event.summary}
                            </p>
                        </div>

                        {/* Actions (Compact Ghost Buttons) */}
                        <div className="flex gap-4 mb-8">
                            {event.videoLink && (
                                <Link to={event.videoLink} className="btn-ghost rounded-full flex items-center gap-2 group py-1 px-4 text-xs border border-white/20 hover:border-red-500/50 hover:bg-red-500/10 transition-all">
                                    <PlayCircle size={14} className="text-red-500 group-hover:animate-pulse" />
                                    <span className="group-hover:text-red-200">Watch Recording</span>
                                </Link>
                            )}
                            <button className="btn-ghost rounded-full flex items-center gap-2 group py-1 px-4 text-xs border border-white/20 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all">
                                <Image size={14} className="text-blue-400" />
                                <span className="group-hover:text-blue-200">View Gallery</span>
                            </button>
                        </div>

                        {/* Horizontal Photo Gallery (Auto-fit Grid) */}
                        <div className="grid gap-4 mt-auto" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                            {event.photos.map((photo, idx) => (
                                <div
                                    key={idx}
                                    className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group border border-white/10 hover:border-blue-500/50 transition-colors"
                                    onClick={() => openLightbox(photo)}
                                >
                                    <ShimmerImage
                                        src={photo}
                                        alt={`Gallery ${idx}`}
                                        className="w-full h-full group-hover:scale-110 transition-transform duration-700"
                                    />
                                    {/* View Icon Overlay */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                                        <Maximize2 size={16} className="text-white" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Lightbox Overlay */}
            <AnimatePresence>
                {lightboxImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
                        onClick={closeLightbox}
                    >
                        <button
                            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                            onClick={closeLightbox}
                        >
                            <X size={32} />
                        </button>

                        <motion.img
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            src={lightboxImage}
                            alt="Full size"
                            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default PastEventCard;
