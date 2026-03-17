import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import AboutPage from './pages/About/AboutPage';
import ContactPage from './pages/Contact/ContactPage';

const App: React.FC = () => {
    const location = useLocation();

    return (
        <>
            <div className="bg-grid"></div>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
            </Routes>

            {/* Hide CTA on the contact page */}
            {location.pathname !== '/contact' && <CTA />}

            <Footer />
        </>
    );
};

export default App;
