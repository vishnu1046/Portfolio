import React, { useState, useEffect } from 'react';
import { FaArrowDown, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Lalith Vishnu P</h1>
            <h2>Aspiring Web Developer & Tech Enthusiast</h2>
            <p>
              MCA Student | Kongu Engineering College, Perundurai | 2025-2027<br/>
              Passionate about creating innovative solutions with modern technologies
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-secondary">Contact Me</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="placeholder-avatar"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
