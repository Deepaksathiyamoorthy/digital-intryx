import React from 'react';
import { Figma, Code2, PenTool, Smartphone, Tag, ShoppingCart } from 'lucide-react';
import './Services.scss';

// Import images
import uiuxImg from '../../assets/assets/kid-playing-with-paper-plane-1.jpeg';
import webDevImg from '../../assets/assets/kid-playing-with-paper-plane-1-4.jpeg';
import brandingImg from '../../assets/assets/kid-playing-with-paper-plane-1-3.png';
import mobileAppImg from '../../assets/assets/kid-playing-with-paper-plane-1-2.png';
import digitalMarketingImg from '../../assets/assets/kid-playing-with-paper-plane-1-5.jpeg';
import ecommerceImg from '../../assets/assets/kid-playing-with-paper-plane-1-6.jpeg';

const Services: React.FC = () => {
    const services = [
        {
            title: 'UI/UX\nDesign',
            icon: <Figma size={20} className="text-white" />,
            description: 'Intuitive interfaces and seamless experiences that users love to use boosting engagement, retention, and satisfaction across devices.',
            image: uiuxImg,
            iconBg: '#3b82f6' // Blue
        },
        {
            title: 'Website\nDevelopment',
            icon: <Code2 size={20} className="text-white" />,
            description: 'Intuitive interfaces and seamless experiences that users love to use boosting engagement, retention, and satisfaction across devices.',
            image: webDevImg,
            iconBg: '#3b82f6'
        },
        {
            title: 'Branding\n& Identity',
            icon: <PenTool size={20} className="text-white" />,
            description: 'Intuitive interfaces and seamless experiences that users love to use boosting engagement, retention, and satisfaction across devices.',
            image: brandingImg,
            iconBg: '#3b82f6'
        },
        {
            title: 'Mobile App\nDevelopment',
            icon: <Smartphone size={20} className="text-white" />,
            description: 'Intuitive interfaces and seamless experiences that users love to use boosting engagement, retention, and satisfaction across devices.',
            image: mobileAppImg,
            iconBg: '#3b82f6'
        },
        {
            title: 'Digital\nMarketing',
            icon: <Tag size={20} className="text-white" />,
            description: 'Intuitive interfaces and seamless experiences that users love to use boosting engagement, retention, and satisfaction across devices.',
            image: digitalMarketingImg,
            iconBg: '#3b82f6'
        },
        {
            title: 'E-commerce\nSolutions',
            icon: <ShoppingCart size={20} className="text-white" />,
            description: 'Intuitive interfaces and seamless experiences that users love to use boosting engagement, retention, and satisfaction across devices.',
            image: ecommerceImg,
            iconBg: '#3b82f6'
        }
    ];

    return (
        <section className="services-section" id="services">
            <div className="services-header">
                <h2 className="services-title">
                    Our<br />Services
                </h2>
                <div className="services-description">
                    <p>
                        We deliver end-to-end digital solutions — from first idea<br />
                        to launched product and beyond. Loved by users.<br />
                        Trusted by businesses.
                    </p>
                </div>
            </div>

            <div className="services-grid">
                {services.map((service, index) => (
                    <div className="service-card" key={index}>
                        <div className="card-content">
                            <div className="card-header">
                                <h3 className="card-title">
                                    {service.title.split('\n').map((line, i) => (
                                        <React.Fragment key={i}>
                                            {line}
                                            {i === 0 && <br />}
                                        </React.Fragment>
                                    ))}
                                </h3>
                                <div
                                    className="card-icon"
                                    style={{ backgroundColor: service.iconBg }}
                                >
                                    {service.icon}
                                </div>
                            </div>
                            <p className="card-description">{service.description}</p>
                        </div>
                        <div className="card-image-container">
                            <img src={service.image} alt={service.title.replace('\n', ' ')} className="card-image" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
