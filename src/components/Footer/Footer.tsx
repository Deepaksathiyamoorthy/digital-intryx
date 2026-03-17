import React from 'react';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import './Footer.scss';

const Footer: React.FC = () => {
    return (
        <footer className="footer-section">
            <div className="footer-container">
                <div className="footer-brand">
                    <div className="brand-logo">
                        <div className="logo-icon"></div>
                        <h3>Intryx</h3>
                    </div>
                    <p>Designing digital experiences<br />that drive results.</p>
                </div>

                <div className="footer-links-grid">
                    <div className="link-column">
                        <h4>Services</h4>
                        <a href="#">UI/UX Design</a>
                        <a href="#">Web Development</a>
                        <a href="#">Mobile App</a>
                        <a href="#">Branding & Identity</a>
                        <a href="#">Digital Marketing</a>
                    </div>

                    <div className="link-column">
                        <h4>Company</h4>
                        <a href="#">About Us</a>
                        <a href="#">Our Work</a>
                        <a href="#">Industries</a>
                    </div>

                    <div className="link-column">
                        <h4>Resources</h4>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms & Conditions</a>
                        <a href="#">Contact</a>
                    </div>

                    <div className="link-column connect-col">
                        <h4>Connect</h4>
                        <div className="social-links">
                            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        </div>
                        <a href="mailto:intryxbusinesssolutions@gmail.com" className="email-link">
                            intryxbusinesssolutions@gmail.com
                        </a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2026 Intryx Digital</p>
            </div>
        </footer>
    );
};

export default Footer;
