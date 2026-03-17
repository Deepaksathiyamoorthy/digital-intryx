import React from 'react';
import { ArrowRight } from 'lucide-react';
import './FeaturedWorks.scss';

import imgSecurePlus from '../../assets/assets/assets/577shots_so-1.png';
import imgSashti from '../../assets/assets/assets/470shots_so-(1)-1.png';
import imgManam from '../../assets/assets/assets/191shots_so-1.png';

const FeaturedWorks: React.FC = () => {
    const works = [
        {
            title: 'Secure Plus',
            category: 'Insurance agency',
            image: imgSecurePlus
        },
        {
            title: 'Sashti Fashion',
            category: 'Fashion hub',
            image: imgSashti
        },
        {
            title: 'Manam',
            category: 'bakes & organics',
            image: imgManam
        }
    ];

    return (
        <section className="featured-works-section" id="works">
            <div className="fw-header">
                <h2>Featured Works</h2>
                <button className="see-all-btn">
                    See all works
                    <ArrowRight size={18} />
                </button>
            </div>

            <div className="fw-grid">
                {works.map((work, index) => (
                    <div className="work-card" key={index}>
                        <div className="img-wrapper">
                            <img src={work.image} alt={work.title} />
                        </div>
                        <h3 className="work-title">{work.title}</h3>
                        <p className="work-category">{work.category}</p>
                    </div>
                ))}
            </div>

            <div className="fw-pagination">
                <span className="dot active"></span>
                <span className="dot"></span>
            </div>
        </section>
    );
};

export default FeaturedWorks;
