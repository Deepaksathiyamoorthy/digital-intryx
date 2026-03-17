import React from 'react';
import './Values.scss';
import { UserCheck, Search, Trophy, GraduationCap } from 'lucide-react';

const Values: React.FC = () => {
    const valuesList = [
        {
            icon: <UserCheck size={28} color="#3b82f6" />,
            title: 'User-first thinking',
            description: 'Everything we build starts with the person using it. Empathy is our primary design tool.'
        },
        {
            icon: <Search size={28} color="#3b82f6" />,
            title: 'Transparency',
            description: 'Honest communication and open processes. We view our clients as true partners.'
        },
        {
            icon: <Trophy size={28} color="#3b82f6" />,
            title: 'Quality',
            description: 'We don\'t cut corners. High performance code and pixel perfect design are non-negotiable.'
        },
        {
            icon: <GraduationCap size={28} color="#3b82f6" />,
            title: 'Continuous Learning',
            description: 'The digital landscape shifts daily. We stay ahead by never stopping our education.'
        }
    ];

    return (
        <section className="values-section">
            <h2 className="section-title">The Values That Drive Us</h2>

            <div className="values-grid">
                {valuesList.map((val, idx) => (
                    <div className="value-card" key={idx}>
                        <div className="icon-wrapper">
                            {val.icon}
                        </div>
                        <h3>{val.title}</h3>
                        <p>{val.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Values;
