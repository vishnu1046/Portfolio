import React from 'react';
import { FaExternalLinkAlt, FaGithub, FaProjectDiagram } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Career Guidance Platform for Students',
      description: 'A comprehensive web-based system designed to assist students in identifying suitable career paths through structured assessments and AI-powered recommendations. The platform integrates career assessment, learning resources, assessments, and industry insights to provide personalized career recommendations.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'Chart.js'],
      image: '/api/placeholder/400/250',
      github: '#',
      live: '#',
      featured: true,
      highlights: [
        'Weighted scoring algorithm for personalized career recommendations',
        'Role-based access control (Students, Staff, Admin)',
        'MCQ-based assessments and learning progress tracking',
        'Industry insights with salary trends and growth opportunities',
        'Data-driven insights to align academic learning with industry requirements'
      ]
    },
    {
      id: 2,
      title: 'IoT Based Pathway for Emergency Vehicle',
      description: 'An innovative IoT-based system that automates traffic signal control to ensure unobstructed pathways for emergency vehicles. Leveraging RFID technology, ESP8266 NodeMCU, and real-time monitoring to revolutionize traffic management and enhance public safety. The system reduces human dependency, minimizes delays, and enables faster emergency response times through intelligent traffic control mechanisms.',
      technologies: ['IoT', 'RFID', 'ESP8266 NodeMCU', 'Arduino Uno', 'Embedded Systems'],
      image: '/api/placeholder/400/250',
      github: '#',
      live: '#',
      featured: false,
      highlights: [
        'Automated traffic signal control using ESP8266 NodeMCU',
        'RFID-based vehicle identification and authentication',
        'Real-time monitoring and status updates via LCD display',
        'Manual override feature for traffic authorities',
        'Integration with existing traffic infrastructure',
        'Reduces emergency response time and saves lives'
      ]
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'A modern responsive portfolio website built with React and Vite, featuring smooth animations and dark/light mode toggle.',
      technologies: ['React', 'Vite', 'CSS3', 'JavaScript'],
      image: '/api/placeholder/400/250',
      github: 'https://github.com/vishnu1046',
      live: '#',
      featured: false
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="section-header">
          <h2>Projects</h2>
          <div className="section-line"></div>
        </div>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`project-card ${project.featured ? 'featured' : ''}`}
            >
              <div className="project-image">
                <img 
                  src={project.image} 
                  alt={project.title}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="project-placeholder">
                  <FaProjectDiagram />
                </div>
                {project.featured && (
                  <div className="featured-badge">Featured</div>
                )}
              </div>
              
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                {project.highlights && (
                  <div className="project-highlights">
                    <ul>
                      {project.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className="project-links">
                  <a 
                    href={project.github} 
                    className="project-link"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <FaGithub /> GitHub
                  </a>
                  {project.live !== '#' && (
                    <a 
                      href={project.live} 
                      className="project-link"
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;