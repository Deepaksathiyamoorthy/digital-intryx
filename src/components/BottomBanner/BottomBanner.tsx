import React from 'react';
import './BottomBanner.scss';

// Custom 4-point star SVG to match the reference design perfectly
const SparkleIcon = () => (
    <svg className="sparkle" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M12 2C12 2 12 10.5 12 12C12 13.5 12 22 12 22C12 22 13.5 12 22 12C22 12 13.5 12 12 12C10.5 12 2 12 2 12C2 12 10.5 12 12 12C12 10.5 12 2 12 2Z"
            fill="currentColor"
        />
    </svg>
);

const BottomBanner: React.FC = () => {
    const items = [
        { text: "Digital Experiences", type: "solid" },
        { text: "UI/UX Design", type: "solid" },
        { text: "Web Development", type: "outline" },
        { text: "Mobile Apps", type: "solid" },
    ];

    // Repeat items to create an infinite scroll effect
    const displayItems = [...items, ...items, ...items, ...items];

    return (
        <div className="bottom-banner-container">
            <div className="marquee-content">
                {displayItems.map((item, index) => (
                    <div className="banner-item" key={index}>
                        <span className={`text font-serif ${item.type === 'outline' ? 'text-outline' : 'text-solid'}`}>
                            {item.text}
                        </span>
                        <SparkleIcon />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BottomBanner;
