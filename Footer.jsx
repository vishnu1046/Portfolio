import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>Lalith Vishnu</h3>
            <p>Aspiring Web Developer & Tech Enthusiast</p>
          </div>
          
          <div className="footer-links">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          
          <div className="footer-copyright">
            <p>&copy; {new Date().getFullYear()} Lalith Vishnu. All rights reserved.</p>
            <p>Built with React & Vite</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;