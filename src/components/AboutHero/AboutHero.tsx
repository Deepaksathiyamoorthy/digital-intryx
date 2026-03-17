import React from 'react';
import './AboutHero.scss';

const AboutHero: React.FC = () => {
    return (
        <section className="about-hero">
            <div className="hero-content">
                <span className="pill-tag">Our Story</span>
                <h1>A Digital Agency Built for<br />Impact</h1>
                <p>We help businesses design, build, and scale digital products through strategy, design,<br />and technology.</p>
            </div>
        </section>
    );
};

export default AboutHero;
