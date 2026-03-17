import React from 'react';
import './Industries.scss';

const Industries: React.FC = () => {
    const industries = [
        {
            title: 'Startups',
            icon: '🚀',
            description: 'We help startups turn ideas into scalable digital products. From MVP design to full-stack development.',
            col: 1,
            row: 1
        },
        {
            title: 'E-commerce',
            icon: '🛒',
            description: 'We design and develop high-converting e-commerce experiences that drive sales.',
            col: 3,
            row: 1
        },
        {
            title: 'SaaS',
            icon: '💻', // Using a laptop emoji as a substitute for the specific SaaS icon in the mockup
            description: 'We craft intuitive SaaS platforms that users love to use and businesses can scale.',
            col: 2,
            row: 2
        },
        {
            title: 'Healthcare',
            icon: '🏥',
            description: 'We build secure, user-friendly digital solutions for healthcare providers.',
            col: 1,
            row: 3
        },
        {
            title: 'Local Businesses',
            icon: '🏪',
            description: 'We help local businesses build a strong digital presence that attracts and converts customers.',
            col: 3,
            row: 3
        }
    ];

    return (
        <section className="industries-section" id="industries">
            <h2 className="industries-title">Industries We Serve</h2>

            <div className="industries-grid">
                {industries.map((ind, index) => (
                    <div
                        className="industry-card"
                        key={index}
                        style={{ gridColumn: ind.col, gridRow: ind.row }}
                    >
                        <div className="card-top">
                            <span className="industry-icon">{ind.icon}</span>
                            <h3 className="industry-name">{ind.title}</h3>
                        </div>
                        <p className="industry-description">{ind.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Industries;
