import React from 'react';
import './HowWeWork.scss';

// Import images mapping
import imgDiscover from '../../assets/assets/assets/image-1.png';
import imgStrategy from '../../assets/assets/assets/image-2.png';
import imgDesign from '../../assets/assets/assets/image-3.png';
import imgBuild from '../../assets/assets/assets/image-3.png'; // Reused as per plan
import imgLaunch from '../../assets/assets/assets/image-4.png';

const HowWeWork: React.FC = () => {
    const stages = [
        {
            title: 'Discover',
            description: 'We dive deep into your business, users, and goals.\nThrough research and conversations, we uncover real problems worth solving.',
            image: imgDiscover
        },
        {
            title: 'Strategy',
            description: 'We turn insights into a clear, actionable plan.\nFrom positioning to user journeys, every decision is aligned with growth.',
            image: imgStrategy
        },
        {
            title: 'Design',
            description: 'We turn insights into a clear, actionable plan.\nFrom positioning to user journeys, every decision is aligned with growth.',
            image: imgDesign
        },
        {
            title: 'Build',
            description: 'We turn insights into a clear, actionable plan.\nFrom positioning to user journeys, every decision is aligned with growth.',
            image: imgBuild
        },
        {
            title: 'Launch',
            description: 'We turn insights into a clear, actionable plan.\nFrom positioning to user journeys, every decision is aligned with growth.',
            image: imgLaunch
        }
    ];

    return (
        <section className="how-we-work-section" id="how-we-work">
            <div className="hww-header">
                <h2>How We Work</h2>
                <p>We deliver end-to-end digital solutions — from first idea to launched product<br />and beyond. Loved by users. Trusted by businesses.</p>
            </div>

            <div className="hww-timeline">
                {stages.map((stage, index) => (
                    <div className="hww-stage" key={index}>
                        <div className="stage-icon">
                            <img src={stage.image} alt={`${stage.title} icon`} />
                        </div>
                        <h3 className="stage-title">{stage.title}</h3>
                        <p className="stage-description">
                            {stage.description.split('\n').map((line, i) => (
                                <React.Fragment key={i}>
                                    {line}
                                    {i === 0 && <br />}
                                </React.Fragment>
                            ))}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowWeWork;
