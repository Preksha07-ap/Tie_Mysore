import React, { useState } from 'react';
import { Linkedin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ProfileCard = ({ profile }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel overflow-hidden relative group cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ minHeight: '420px' }}
        >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={profile.image}
                    alt={profile.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-80"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full p-6 text-white justify-end">
                <motion.div
                    animate={{ y: isHovered ? -10 : 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                    <h3 className="text-2xl font-bold mb-1">{profile.name}</h3>
                    <p className="text-blue-400 font-semibold mb-3">{profile.role}</p>
                    <p className="text-white/80 text-sm line-clamp-3 mb-6">
                        {profile.bio}
                    </p>
                </motion.div>

                {/* Shiny Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
                    className="w-full"
                >
                    <a
                        href={profile.linkedinQr} // Assuming this links to profile directly now for UX
                        target="_blank"
                        rel="noreferrer"
                        className="relative w-full overflow-hidden rounded-lg p-[1px] focus:outline-none flex"
                        style={{ background: 'linear-gradient(90deg, #0077b5, #00a0dc, #0077b5)', backgroundSize: '200% 100%', animation: 'shimmer 2s infinite linear' }}
                    >
                        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-3 py-3 text-sm font-medium text-white backdrop-blur-3xl transition-colors hover:bg-slate-900 gap-2">
                            <Linkedin size={18} /> Connect on LinkedIn <ArrowRight size={16} />
                        </span>
                    </a>
                </motion.div>
            </div>

            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
        </motion.div>
    );
};

export default ProfileCard;
