import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Hero.scss';

const Hero: React.FC = () => {
    return (
        <section className="hero-section">
            <div className="hero-content">
                <h1 className="hero-title">
                    Transform Ideas into Impactful<br />Digital Experiences
                </h1>
                <p className="hero-subtitle">
                    From UI/UX design to scalable web & app development, Intryx helps brands build digital products that convert and scale.
                </p>
                <Link to="/contact" className="hero-cta" style={{ textDecoration: 'none', display: 'inline-flex' }}>
                    Start Your Project <ArrowRight className="arrow" size={18} />
                </Link>
            </div>

            {/* Blank grey box shown in reference layout */}
            <div className="hero-mockup"></div>
        </section>
    );
};

export default Hero;
