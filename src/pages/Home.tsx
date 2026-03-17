import React from 'react';
import Hero from '../components/Hero/Hero';
import BottomBanner from '../components/BottomBanner/BottomBanner';
import IntroSection from '../components/IntroSection/IntroSection';
import Services from '../components/Services/Services';
import HowWeWork from '../components/HowWeWork/HowWeWork';
import FeaturedWorks from '../components/FeaturedWorks/FeaturedWorks';
import Industries from '../components/Industries/Industries';
import Testimonials from '../components/Testimonials/Testimonials';

const Home: React.FC = () => {
    return (
        <main>
            <Hero />
            <BottomBanner />
            <IntroSection />
            <Services />
            <HowWeWork />
            <FeaturedWorks />
            <Industries />
            <Testimonials />
        </main>
    );
};

export default Home;
