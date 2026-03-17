import React from 'react';
import { Link } from 'react-router-dom';
import './CTA.scss';

import bgImage from '../../assets/assets/assets/modern-office-interior-1.png';

const CTA: React.FC = () => {
    return (
        <section className="cta-section" id="contact">
            <div
                className="cta-container"
                style={{ backgroundImage: `url(${bgImage})` }}
            >
                <div className="cta-overlay"></div>

                <div className="cta-content">
                    <h2 className="cta-title">
                        Let's Build Something<br />Impactful Together
                    </h2>
                    <p className="cta-description">
                        Tell us about your idea and we'll help you turn it into a scalable digital experience.
                    </p>

                    <div className="cta-buttons">
                        <Link to="/contact" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>Start a Project</Link>
                        <Link to="/contact" className="btn-secondary" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>Get a Free Consultation</Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
