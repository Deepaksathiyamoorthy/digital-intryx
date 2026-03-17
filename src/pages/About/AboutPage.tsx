import React from 'react';
import AboutHero from '../../components/AboutHero/AboutHero';
import WhoWeAre from '../../components/WhoWeAre/WhoWeAre';
import VisionMission from '../../components/VisionMission/VisionMission';
import Values from '../../components/Values/Values';

const AboutPage: React.FC = () => {
    return (
        <main className="about-page">
            <AboutHero />
            <WhoWeAre />
            <VisionMission />
            <Values />
        </main>
    );
};

export default AboutPage;
