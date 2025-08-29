# Complete React.js Portfolio Website Code

## Project Setup Commands

First, create your React project:
```bash
npm create vite@latest prabhat-portfolio -- --template react
cd prabhat-portfolio
npm install
npm install react-icons
```

## File Structure
```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Navbar.module.css
│   ├── Hero.jsx
│   ├── Hero.module.css
│   ├── Experience.jsx
│   ├── Experience.module.css
│   ├── Skills.jsx
│   ├── Skills.module.css
│   ├── Projects.jsx
│   ├── Projects.module.css
│   ├── Certificates.jsx
│   ├── Certificates.module.css
│   ├── Contact.jsx
│   └── Contact.module.css
├── App.jsx
├── App.css
└── index.css
```

---

## 1. Navbar Component

### `src/components/Navbar.jsx`
```jsx
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          <span>Prabhat Ranjan</span>
        </div>
        <ul className={styles.navMenu}>
          <li><button onClick={() => scrollToSection('experience')}>Experience</button></li>
          <li><button onClick={() => scrollToSection('skills')}>Skills</button></li>
          <li><button onClick={() => scrollToSection('projects')}>Projects</button></li>
          <li><button onClick={() => scrollToSection('contact')}>Contact</button></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
```

### `src/components/Navbar.module.css`
```css
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.scrolled {
  background: rgba(255, 255, 255, 0.98);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
}

.navContainer {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo span {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2563eb;
}

.navMenu {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
}

.navMenu button {
  background: none;
  border: none;
  font-size: 1rem;
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  transition: color 0.3s ease;
}

.navMenu button:hover {
  color: #2563eb;
}

@media (max-width: 768px) {
  .navContainer {
    padding: 1rem;
  }
  
  .navMenu {
    gap: 1rem;
  }
  
  .navMenu button {
    font-size: 0.9rem;
  }
}
```

---

## 2. Hero Component

### `src/components/Hero.jsx`
```jsx
import styles from './Hero.module.css';

const Hero = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = () => {
    // You can replace this with actual resume file
    window.open('/resume.pdf', '_blank');
  };

  return (
    <section className={styles.hero}>
      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <h1 className={styles.name}>Prabhat Ranjan Shahi</h1>
          <h2 className={styles.title}>Technical Support Specialist | SQL & Data Analysis</h2>
          <p className={styles.bio}>
            A technical support specialist skilled in SQL and data analysis, with proven experience 
            in troubleshooting, reporting, and delivering data-driven insights to enhance support efficiency.
          </p>
          <div className={styles.buttonGroup}>
            <button className={styles.primaryBtn} onClick={scrollToProjects}>
              View My Work
            </button>
            <button className={styles.secondaryBtn} onClick={downloadResume}>
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
```

### `src/components/Hero.module.css`
```css
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  position: relative;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
}

.heroContainer {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  position: relative;
  z-index: 1;
}

.heroContent {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.name {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
}

.title {
  font-size: 1.5rem;
  font-weight: 400;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.bio {
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 3rem;
  opacity: 0.8;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.buttonGroup {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.primaryBtn, .secondaryBtn {
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
}

.primaryBtn {
  background: #2563eb;
  color: white;
}

.primaryBtn:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
}

.secondaryBtn {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.secondaryBtn:hover {
  background: white;
  color: #2563eb;
}

@media (max-width: 768px) {
  .name {
    font-size: 2.5rem;
  }
  
  .title {
    font-size: 1.2rem;
  }
  
  .bio {
    font-size: 1rem;
  }
  
  .buttonGroup {
    flex-direction: column;
    align-items: center;
  }
  
  .primaryBtn, .secondaryBtn {
    width: 200px;
  }
}
```

---

## 3. Experience Component

### `src/components/Experience.jsx`
```jsx
import styles from './Experience.module.css';

const Experience = () => {
  const experiences = [
    {
      role: "Technical Support Engineer (Analyst)",
      company: "Insiza Technologies Pvt Ltd, Bajaj Finance Ltd.",
      date: "04/2025",
      location: "Patna",
      responsibilities: [
        "Used SQL queries to extract and analyze user login details",
        "Coordinated asset allocation and maintained inventory databases", 
        "Analyzed ticket data to identify recurring issues for targeted support",
        "Generated detailed reports on ticket volumes and trends for senior management"
      ]
    },
    {
      role: "Support Analyst", 
      company: "Power Control Technology",
      date: "07/2023 – 12/2024",
      location: "Bhopal",
      responsibilities: [
        "Provided technical support for software and hardware",
        "Created and maintained technical documentation and reports in Excel",
        "Monitored system performance to proactively address potential issues", 
        "Assisted in developing dashboards for technical support metrics"
      ]
    }
  ];

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Professional Experience</h2>
        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.experienceCard}>
                <h3 className={styles.role}>{exp.role}</h3>
                <h4 className={styles.company}>{exp.company}</h4>
                <p className={styles.dateLocation}>{exp.date} | {exp.location}</p>
                <ul className={styles.responsibilities}>
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
```

### `src/components/Experience.module.css`
```css
.experience {
  padding: 5rem 0;
  background: #f8fafc;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.sectionTitle {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 3rem;
}

.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 30px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #e5e7eb;
}

.timelineItem {
  position: relative;
  margin-bottom: 3rem;
  padding-left: 80px;
}

.timelineDot {
  position: absolute;
  left: 21px;
  top: 20px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #2563eb;
  border: 4px solid white;
  box-shadow: 0 0 0 4px #e5e7eb;
}

.experienceCard {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  border: 1px solid #e5e7eb;
}

.role {
  font-size: 1.4rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.company {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2563eb;
  margin-bottom: 0.5rem;
}

.dateLocation {
  font-size: 0.9rem;
  color: #6b7280;
  margin-bottom: 1.5rem;
}

.responsibilities {
  list-style: none;
  padding: 0;
  margin: 0;
}

.responsibilities li {
  position: relative;
  padding-left: 1.5rem;
  margin-bottom: 0.8rem;
  color: #374151;
  line-height: 1.6;
}

.responsibilities li::before {
  content: '▶';
  position: absolute;
  left: 0;
  color: #2563eb;
  font-size: 0.8rem;
}

@media (max-width: 768px) {
  .timeline::before {
    left: 15px;
  }
  
  .timelineItem {
    padding-left: 50px;
  }
  
  .timelineDot {
    left: 6px;
  }
  
  .experienceCard {
    padding: 1.5rem;
  }
}
```

---

## 4. Skills Component

### `src/components/Skills.jsx`
```jsx
import { 
  SiMysql, 
  SiPowerbi, 
  SiTableau, 
  SiMicrosoftexcel 
} from 'react-icons/si';
import { 
  BiData, 
  BiChart 
} from 'react-icons/bi';
import styles from './Skills.module.css';

const Skills = () => {
  const skills = [
    { name: 'MySQL', icon: <SiMysql /> },
    { name: 'Power BI', icon: <SiPowerbi /> },
    { name: 'Tableau', icon: <SiTableau /> },
    { name: 'Data Visualization', icon: <BiChart /> },
    { name: 'Database Management', icon: <BiData /> },
    { name: 'Microsoft Excel', icon: <SiMicrosoftexcel /> }
  ];

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Technical Skills</h2>
        <div className={styles.skillsGrid}>
          {skills.map((skill, index) => (
            <div key={index} className={styles.skillCard}>
              <div className={styles.skillIcon}>
                {skill.icon}
              </div>
              <h3 className={styles.skillName}>{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
```

### `src/components/Skills.module.css`
```css
.skills {
  padding: 5rem 0;
  background: white;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.sectionTitle {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 3rem;
}

.skillsGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.skillCard {
  background: #f8fafc;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.skillCard:hover {
  background: white;
  border-color: #2563eb;
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(37, 99, 235, 0.1);
}

.skillIcon {
  font-size: 3rem;
  color: #2563eb;
  margin-bottom: 1rem;
}

.skillName {
  font-size: 1.2rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

@media (max-width: 768px) {
  .skillsGrid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
  }
  
  .skillCard {
    padding: 1.5rem;
  }
  
  .skillIcon {
    font-size: 2.5rem;
  }
}
```

---

## 5. Projects Component

### `src/components/Projects.jsx`
```jsx
import styles from './Projects.module.css';

const Projects = () => {
  const projects = [
    {
      title: "SQL Data Analysis Dashboard",
      description: "A comprehensive dashboard analyzing user login patterns and ticket trends using SQL queries and data visualization tools.",
      technologies: ["SQL", "Power BI", "Data Analysis"],
      image: "/placeholder-project1.jpg",
      liveDemo: "#",
      githubRepo: "#"
    },
    {
      title: "Support Metrics Visualization",
      description: "Interactive dashboard for technical support metrics tracking customer satisfaction and issue resolution times.",
      technologies: ["Tableau", "Excel", "Data Visualization"],
      image: "/placeholder-project2.jpg", 
      liveDemo: "#",
      githubRepo: "#"
    },
    {
      title: "Database Management System",
      description: "Automated system for asset allocation and inventory management with real-time reporting capabilities.",
      technologies: ["MySQL", "Database Management", "Reporting"],
      image: "/placeholder-project3.jpg",
      liveDemo: "#", 
      githubRepo: "#"
    }
  ];

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Featured Projects</h2>
        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <div className={styles.projectImage}>
                <img src={project.image} alt={project.title} />
              </div>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.technologies}>
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className={styles.tech}>{tech}</span>
                  ))}
                </div>
                <div className={styles.projectLinks}>
                  <a href={project.liveDemo} className={styles.liveDemo}>
                    Live Demo
                  </a>
                  <a href={project.githubRepo} className={styles.githubRepo}>
                    GitHub Repo
                  </a>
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
```

### `src/components/Projects.module.css`
```css
.projects {
  padding: 5rem 0;
  background: #f8fafc;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.sectionTitle {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 3rem;
}

.projectsGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.projectCard {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  transition: all 0.3s ease;
}

.projectCard:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.projectImage {
  height: 200px;
  background: #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  font-size: 1.1rem;
}

.projectImage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.projectContent {
  padding: 2rem;
}

.projectTitle {
  font-size: 1.4rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
}

.projectDescription {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.tech {
  background: #e0f2fe;
  color: #0277bd;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.projectLinks {
  display: flex;
  gap: 1rem;
}

.liveDemo, .githubRepo {
  padding: 0.8rem 1.5rem;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.liveDemo {
  background: #2563eb;
  color: white;
}

.liveDemo:hover {
  background: #1d4ed8;
}

.githubRepo {
  background: transparent;
  color: #374151;
  border: 2px solid #d1d5db;
}

.githubRepo:hover {
  background: #374151;
  color: white;
}

@media (max-width: 768px) {
  .projectsGrid {
    grid-template-columns: 1fr;
  }
  
  .projectContent {
    padding: 1.5rem;
  }
  
  .projectLinks {
    flex-direction: column;
  }
}
```

---

## 6. Certificates Component

### `src/components/Certificates.jsx`
```jsx
import { HiAcademicCap } from 'react-icons/hi';
import styles from './Certificates.module.css';

const Certificates = () => {
  const certificates = [
    {
      title: "Professional Certificate in Data Analysis",
      provider: "Udemy",
      type: "Data Analyst"
    },
    {
      title: "The Advance SQL Course", 
      provider: "Udemy",
      type: "SQL"
    },
    {
      title: "SQL Masterclass: SQL For Data Analytics",
      provider: "Udemy", 
      type: "SQL Analytics"
    }
  ];

  return (
    <section className={styles.certificates}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Certifications</h2>
        <div className={styles.certificatesGrid}>
          {certificates.map((cert, index) => (
            <div key={index} className={styles.certificateCard}>
              <div className={styles.certificateIcon}>
                <HiAcademicCap />
              </div>
              <div className={styles.certificateContent}>
                <h3 className={styles.certificateTitle}>{cert.title}</h3>
                <p className={styles.certificateProvider}>
                  <span className={styles.type}>{cert.type}</span> • {cert.provider}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
```

### `src/components/Certificates.module.css`
```css
.certificates {
  padding: 5rem 0;
  background: white;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.sectionTitle {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 3rem;
}

.certificatesGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

.certificateCard {
  background: #f8fafc;
  padding: 2rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.certificateCard:hover {
  background: white;
  border-color: #2563eb;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(37, 99, 235, 0.1);
}

.certificateIcon {
  font-size: 2.5rem;
  color: #2563eb;
  flex-shrink: 0;
}

.certificateContent {
  flex: 1;
}

.certificateTitle {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.certificateProvider {
  color: #6b7280;
  font-size: 0.9rem;
}

.type {
  color: #2563eb;
  font-weight: 500;
}

@media (max-width: 768px) {
  .certificatesGrid {
    grid-template-columns: 1fr;
  }
  
  .certificateCard {
    padding: 1.5rem;
    flex-direction: column;
    text-align: center;
  }
  
  .certificateIcon {
    font-size: 2rem;
  }
}
```

---

## 7. Contact Component

### `src/components/Contact.jsx`
```jsx
import { HiMail, HiPhone } from 'react-icons/hi';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import styles from './Contact.module.css';

const Contact = () => {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Get In Touch</h2>
        <p className={styles.subtitle}>
          Let's connect and discuss how I can contribute to your team
        </p>
        <div className={styles.contactInfo}>
          <div className={styles.contactItem}>
            <HiMail className={styles.contactIcon} />
            <div className={styles.contactDetails}>
              <h3>Email</h3>
              <a href="mailto:ranjanprabhat555@gmail.com">
                ranjanprabhat555@gmail.com
              </a>
            </div>
          </div>
          <div className={styles.contactItem}>
            <HiPhone className={styles.contactIcon} />
            <div className={styles.contactDetails}>
              <h3>Phone</h3>
              <a href="tel:7974330090">7974330090</a>
            </div>
          </div>
        </div>
        <div className={styles.socialLinks}>
          <a 
            href="https://www.linkedin.com/in/prabhatranjan06" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <FaLinkedin />
            <span>LinkedIn</span>
          </a>
          <a 
            href="https://github.com/prabhatshahi" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <FaGithub />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
```

### `src/components/Contact.module.css`
```css
.contact {
  padding: 5rem 0;
  background: #1f2937;
  color: white;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 2rem;
  text-align: center;
}

.sectionTitle {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.subtitle {
  font-size: 1.2rem;
  opacity: 0.8;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.contactInfo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.contactItem {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.contactItem:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.contactIcon {
  font-size: 2rem;
  color: #60a5fa;
  flex-shrink: 0;
}

.contactDetails {
  text-align: left;
}

.contactDetails h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.contactDetails a {
  color: #d1d5db;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s ease;
}

.contactDetails a:hover {
  color: #60a5fa;
}

.socialLinks {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.socialLink {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.socialLink:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

.socialLink svg {
  font-size: 1.5rem;
}

@media (max-width: 768px) {
  .contactInfo {
    grid-template-columns: 1fr;
  }
  
  .contactItem {
    flex-direction: column;
    text-align: center;
  }
  
  .contactDetails {
    text-align: center;
  }
  
  .socialLinks {
    flex-direction: column;
    align-items: center;
  }
}
```

---

## 8. Main App Component

### `src/App.jsx`
```jsx
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <Certificates />
      <Contact />
    </div>
  );
}

export default App;
```

### `src/App.css`
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  line-height: 1.6;
  color: #333;
}

.App {
  min-height: 100vh;
}
```

### `src/index.css`
```css
:root {
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-text-size-adjust: 100%;
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  scroll-behavior: smooth;
}

#root {
  min-height: 100vh;
}
```

---

## Deployment Instructions

### 1. Local Development
```bash
npm run dev
```

### 2. Build for Production
```bash
npm run build
```

### 3. Deploy to Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

---

## Important Notes

1. **Replace Placeholder Images**: Add actual project images in the `public` folder
2. **Update Project Links**: Replace "#" with actual demo and GitHub links
3. **Add Resume PDF**: Place your resume PDF in the `public` folder
4. **Customize Colors**: Modify CSS variables to match your brand colors
5. **Add Real Projects**: Update the Projects section with your actual work

This portfolio is fully responsive, professional, and ready for deployment!