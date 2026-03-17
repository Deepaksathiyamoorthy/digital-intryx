import React from 'react';
import { Code2, Globe, ShoppingCart, Award, Tag, Smartphone, AppWindow } from 'lucide-react';
import './IntroSection.scss';

const IntroSection: React.FC = () => {
    const skills = [
        { name: 'Websites', icon: <Code2 size={16} /> },
        { name: 'UI/UX', icon: <Globe size={16} /> },
        { name: 'Ecommerce', icon: <ShoppingCart size={16} /> },
        { name: 'Branding', icon: <Award size={16} /> },
        { name: 'Marketing', icon: <Tag size={16} /> },
        { name: 'Apps', icon: <Smartphone size={16} /> },
        { name: 'Software', icon: <AppWindow size={16} /> },
    ];

    return (
        <section className="intro-section">
            <div className="content-container">
                <h2 className="intro-text">
                    <span className="light">We create </span>
                    <span className="dark">digital experiences</span>
                    <span className="light"> users</span>
                    <br />
                    <span className="light">fall in </span>
                    <span className="dark">love with</span>
                    <span className="light">. And deliver results</span>
                    <br />
                    <span className="dark">businesses trust</span>
                    <span className="light"> every time.</span>
                </h2>

                <div className="skills-container">
                    <div className="skills-row">
                        {skills.slice(0, 4).map((skill, index) => (
                            <div className="skill-pill" key={index}>
                                <span className="icon">{skill.icon}</span>
                                <span className="name">{skill.name}</span>
                            </div>
                        ))}
                    </div>
                    <div className="skills-row center-row">
                        {skills.slice(4).map((skill, index) => (
                            <div className="skill-pill" key={index}>
                                <span className="icon">{skill.icon}</span>
                                <span className="name">{skill.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IntroSection;
