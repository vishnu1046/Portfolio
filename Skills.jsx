import React, { useState } from 'react';
import { FaCode, FaTools } from 'react-icons/fa';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('programming');

  const skillsData = {
    programming: [
      { name: 'C' },
      { name: 'Python' },
      { name: 'Java' }
    ],
    tools: [
      { name: 'VS Code' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'MongoDB' },
      { name: 'Postman' }
    ]
  };

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="section-header">
          <h2>Skills</h2>
          <div className="section-line"></div>
        </div>
        
        <div className="skills-content">
          <div className="skills-categories">
            <button 
              className={`category-btn ${activeCategory === 'programming' ? 'active' : ''}`}
              onClick={() => setActiveCategory('programming')}
            >
              <FaCode />
              <span>Programming</span>
            </button>
            <button 
              className={`category-btn ${activeCategory === 'tools' ? 'active' : ''}`}
              onClick={() => setActiveCategory('tools')}
            >
              <FaTools />
              <span>Tools & Technologies</span>
            </button>
          </div>
          
          <div className="skills-grid">
            {skillsData[activeCategory].map((skill, index) => (
              <div key={index} className="skill-item">
                <h3>{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;