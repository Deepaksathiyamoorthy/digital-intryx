import React from 'react';
import './ContactPage.scss';
import officeImage from '../../assets/assets/contact-me.png';

const ContactPage: React.FC = () => {
    return (
        <main className="contact-page">
            <section className="contact-hero">
                <h1>Let's work Together</h1>
                <p>Tell us about your project and we'll help you bring it to life with our digital expertise. We transform complex ideas into seamless digital experiences.</p>
            </section>

            <section className="contact-content">
                <div className="contact-container">
                    <div className="image-column">
                        <img src={officeImage} alt="Modern Office Interior" />
                    </div>

                    <div className="form-column">
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input type="text" placeholder="Ramesh" />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" placeholder="Rameshkanaga@gmail.com" />
                            </div>

                            <div className="form-group">
                                <label>Project Type</label>
                                <select defaultValue="">
                                    <option value="" disabled>Select an option</option>
                                    <option value="uiux">UI/UX Design</option>
                                    <option value="webdev">Web Development</option>
                                    <option value="mobile">Mobile App</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Project details</label>
                                <textarea placeholder="Message here.." rows={5}></textarea>
                            </div>

                            <button type="submit" className="submit-btn">Submit Message</button>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ContactPage;
