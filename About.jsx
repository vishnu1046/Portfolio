import React from 'react';
import { FaGraduationCap, FaTrophy, FaCertificate } from 'react-icons/fa';

const About = () => {
  const education = [
    {
      degree: 'MCA (Master of Computer Applications)',
      institute: 'Kongu Engineering College',
      year: '2025–2027',
      percentage: 'Pursuing'
    },
    {
      degree: 'B.Sc. Computer Science with Data Analytics',
      institute: 'Kongu Arts and Science College, Erode',
      year: '2022–2025',
      percentage: '80.2%'
    },
    {
      degree: 'HSC',
      institute: 'Your School Name',
      year: 'Year',
      percentage: '87%'
    },
    {
      degree: 'SSLC',
      institute: 'Your School Name',
      year: 'Year',
      percentage: '55%'
    }
  ];

  const achievements = [
    'Best Outgoing Student of the Year',
    'Vice Chairman of Cyber Crews Club',
    '100% Attendance in UG Degree'
  ];

  const certifications = [
    'Programming in C',
    'Soft Skills',
    'System and Network Administration'
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="section-header">
          <h2>About Me</h2>
          <div className="section-line"></div>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              I am currently pursuing MCA (Master of Computer Applications) at Kongu Engineering College, 
              building upon my strong foundation in computer science from my B.Sc. program. As an aspiring 
              software developer, I'm passionate about creating innovative solutions that address real-world 
              problems and bridge the gap between academic learning and industry requirements.
            </p>
            <p>
              My journey in computer science has equipped me with analytical thinking and problem-solving 
              skills that I apply to develop efficient and user-friendly web applications. My recent project, 
              the Career Guidance Platform, demonstrates my ability to create comprehensive systems that 
              provide valuable insights to users.
            </p>
          </div>
          
          <div className="about-cards">
            <div className="card">
              <div className="card-icon">
                <FaGraduationCap />
              </div>
              <h3>Education</h3>
              <div className="education-list">
                {education.map((edu, index) => (
                  <div key={index} className="education-item">
                    <h4>{edu.degree}</h4>
                    <p className="institute">{edu.institute}</p>
                    <p className="year">{edu.year} • {edu.percentage}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="card">
              <div className="card-icon">
                <FaTrophy />
              </div>
              <h3>Achievements</h3>
              <ul className="achievements-list">
                {achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
            
            <div className="card">
              <div className="card-icon">
                <FaCertificate />
              </div>
              <h3>Certifications</h3>
              <ul className="certifications-list">
                {certifications.map((cert, index) => (
                  <li key={index}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;