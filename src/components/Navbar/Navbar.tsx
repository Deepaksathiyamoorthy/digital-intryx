import { Link } from 'react-router-dom';
import './Navbar.scss';

const Navbar: React.FC = () => {
    return (
        <div className="navbar-container">
            <nav className="navbar">
                <Link to="/" className="brand" style={{ textDecoration: 'none' }}>
                    <div className="logo-icon"></div>
                    Intryx
                </Link>

                <div className="nav-links">
                    <Link to="/about">About</Link>
                    <a href="/#services">Services</a>
                    <a href="/#how-we-work">How we work</a>
                    <a href="/#industries">Industries</a>
                </div>

                <Link to="/contact" className="cta-button" style={{ textDecoration: 'none' }}>
                    Start Project
                </Link>
            </nav>
        </div>
    );
};

export default Navbar;
