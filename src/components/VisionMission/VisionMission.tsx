import React from 'react';
import './VisionMission.scss';
import { Telescope, ClipboardCheck } from 'lucide-react';

const VisionMission: React.FC = () => {
    return (
        <section className="vision-mission-section">
            <div className="vm-container">
                <div className="vm-card">
                    <div className="icon-wrapper">
                        <Telescope size={32} color="#3b82f6" />
                    </div>
                    <h2>Our Vision</h2>
                    <ul>
                        <li>To become a trusted digital partner for brands seeking meaningful growth.</li>
                        <li>To drive innovation through design, technology, and intelligent strategy.</li>
                        <li>To create impactful digital experiences that inspire and empower businesses.</li>
                    </ul>
                </div>

                <div className="vm-card">
                    <div className="icon-wrapper badge-icon">
                        <ClipboardCheck size={32} color="#3b82f6" />
                    </div>
                    <h2>Our Mission</h2>
                    <ul>
                        <li>To design user-first digital solutions that solve real business problems.</li>
                        <li>To deliver scalable, high-performance products with precision and care.</li>
                        <li>To maintain transparent communication and collaborative workflows.</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default VisionMission;
