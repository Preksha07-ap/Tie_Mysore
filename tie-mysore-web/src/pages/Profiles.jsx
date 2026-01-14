import React from 'react';
import { profiles } from '../data/profiles';
import ProfileCard from '../components/ProfileCard';

const Profiles = () => {
    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div className="text-center mb-8">
                <h1 className="section-title">Speakers & Mentors</h1>
                <p className="hero-subtitle">Meet the industry leaders shaping the future.</p>
            </div>

            <div className="grid-cols-auto" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                {profiles.map(profile => (
                    <ProfileCard key={profile.id} profile={profile} />
                ))}
            </div>
        </div>
    );
};

export default Profiles;
