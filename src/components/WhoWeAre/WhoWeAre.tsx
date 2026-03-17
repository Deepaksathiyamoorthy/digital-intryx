import React from 'react';
import './WhoWeAre.scss';
import bgImage from '../../assets/assets/Office Discussion Scene 1.png';

const WhoWeAre: React.FC = () => {
    return (
        <section className="who-we-are-section">
            <div className="who-we-are-container">
                <div className="wwa-image-col">
                    <div className="img-wrapper">
                        <img src={bgImage} alt="Office Discussion" />
                        <div className="bubble-quote">
                            "Innovation is at the core of every line of code we write"
                        </div>
                    </div>
                </div>

                <div className="wwa-text-col">
                    <h2>Who We Are</h2>
                    <p className="primary-desc">
                        Intryx Digital is a multidisciplinary digital agency delivering end-to-end solutions — from UI/UX design to development and launch. We partner with startups and growing brands to turn ideas into impactful digital experiences.
                    </p>
                    <p className="secondary-desc">
                        Our team consists of visionary designers, strategic developers, and data driven marketers who collaborate seamlessly to bring your brand's vision to life. We dont just build websites; we build ecosystems that thrive in the digital landscape.
                    </p>

                    <div className="commitment-block">
                        <h3>100%</h3>
                        <h4>Commitment</h4>
                        <p>Every project is handled with complete ownership and attention.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhoWeAre;
