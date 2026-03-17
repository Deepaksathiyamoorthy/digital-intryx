import React from 'react';
import './Testimonials.scss';

import imgProfile1 from '../../assets/assets/assets/ellipse-14-3.png';
import imgProfile2 from '../../assets/assets/assets/ellipse-14.png';
import imgProfile3 from '../../assets/assets/assets/ellipse-14-2.png';

const Testimonials: React.FC = () => {
    const reviews = [
        {
            name: 'Arjun Mehta',
            title: 'Founder, Manam',
            image: imgProfile1,
            quote: '“Our product engagement improved significantly after launch.”',
            fullReview: 'Intryx helped us redesign our platform with a strong focus on usability and performance. The process was smooth, transparent, and well-structured.'
        },
        {
            name: 'Sneha Rao',
            title: 'Marketing Lead, Shopzen',
            image: imgProfile2,
            quote: '“We saw a noticeable increase in conversions within weeks.”',
            fullReview: 'The team optimized our e-commerce experience end-to-end. From design to development, everything was handled professionally.'
        },
        {
            name: 'Rahul Verma',
            title: 'Owner, UrbanRoots Cafe',
            image: imgProfile3,
            quote: '“Intryx truly understood our business needs.”',
            fullReview: 'Our online presence has completely transformed, bringing in more customers and better visibility across digital channels.'
        }
    ];

    const StarRating = () => (
        <div className="stars">
            {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#3b82f6" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
            ))}
        </div>
    );

    return (
        <section className="testimonials-section" id="testimonials">
            <div className="testi-header">
                <h2>Trusted by<br />Growing Brands</h2>
                <p>We build long-term partnerships through clarity,<br />collaboration, and results.</p>
            </div>

            <div className="testi-grid">
                {reviews.map((review, index) => (
                    <div className="testi-card" key={index}>
                        <div className="profile-row">
                            <img src={review.image} alt={review.name} className="profile-img" />
                            <div className="profile-info">
                                <h4>{review.name}</h4>
                                <span>{review.title}</span>
                            </div>
                        </div>
                        <StarRating />
                        <h3 className="quote">{review.quote}</h3>
                        <p className="full-review">{review.fullReview}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
