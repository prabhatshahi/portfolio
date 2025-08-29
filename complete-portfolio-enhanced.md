# Enhanced React.js Portfolio Website Code - COMPLETE VERSION

## Project Setup Commands

First, create your React project:
```bash
npm create vite@latest prabhat-portfolio -- --template react
cd prabhat-portfolio
npm install
npm install react-icons
```

## Updated File Structure
```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Navbar.module.css
│   ├── Hero.jsx
│   ├── Hero.module.css
│   ├── About.jsx
│   ├── About.module.css
│   ├── Experience.jsx
│   ├── Experience.module.css
│   ├── Skills.jsx
│   ├── Skills.module.css
│   ├── Education.jsx
│   ├── Education.module.css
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

## 1. Updated Navbar Component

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
          <li><button onClick={() => scrollToSection('about')}>About</button></li>
          <li><button onClick={() => scrollToSection('experience')}>Experience</button></li>
          <li><button onClick={() => scrollToSection('skills')}>Skills</button></li>
          <li><button onClick={() => scrollToSection('education')}>Education</button></li>
          <li><button onClick={() => scrollToSection('projects')}>Projects</button></li>
          <li><button onClick={() => scrollToSection('contact')}>Contact</button></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
```

### `src/components/Navbar.module.css` (Same as before)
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
  gap: 1.5rem;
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
    gap: 0.8rem;
  }
  
  .navMenu button {
    font-size: 0.85rem;
  }
}
```

---

## 2. Hero Component (Same as before)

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

### `src/components/Hero.module.css` (Same as before)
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

## 3. NEW About Component

### `src/components/About.jsx`
```jsx
import { FiTarget, FiTrendingUp, FiUsers } from 'react-icons/fi';
import styles from './About.module.css';

const About = () => {
  const highlights = [
    {
      icon: <FiTarget />,
      title: "Problem Solving",
      description: "Expert in identifying patterns and anomalies in data to support troubleshooting efforts"
    },
    {
      icon: <FiTrendingUp />,
      title: "Data-Driven Insights",
      description: "Skilled at analyzing ticket data and generating detailed reports for management decisions"
    },
    {
      icon: <FiUsers />,
      title: "Team Collaboration",
      description: "Strong collaborator focused on delivering insights to enhance support efficiency"
    }
  ];

  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}>
            <h2 className={styles.sectionTitle}>About Me</h2>
            <p className={styles.description}>
              I am a dedicated Technical Support Specialist with extensive experience in SQL and data analysis. 
              My expertise lies in transforming complex technical challenges into actionable insights that drive 
              organizational success.
            </p>
            <p className={styles.description}>
              Throughout my career, I have demonstrated proficiency in troubleshooting complex issues, 
              maintaining comprehensive documentation, and developing data visualization solutions that 
              provide clear visibility into support metrics and operational performance.
            </p>
            <p className={styles.description}>
              My approach combines technical expertise with strong analytical skills, enabling me to 
              coordinate asset allocation, manage inventory databases, and generate reports that facilitate 
              informed decision-making at all organizational levels.
            </p>
          </div>
          <div className={styles.highlights}>
            {highlights.map((highlight, index) => (
              <div key={index} className={styles.highlightCard}>
                <div className={styles.highlightIcon}>
                  {highlight.icon}
                </div>
                <h3 className={styles.highlightTitle}>{highlight.title}</h3>
                <p className={styles.highlightDescription}>{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
```

### `src/components/About.module.css`
```css
.about {
  padding: 5rem 0;
  background: white;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.aboutGrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.sectionTitle {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 2rem;
}

.description {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #4b5563;
  margin-bottom: 1.5rem;
}

.highlights {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.highlightCard {
  padding: 1.5rem;
  background: #f8fafc;
  border-radius: 12px;
  border-left: 4px solid #2563eb;
}

.highlightIcon {
  font-size: 2rem;
  color: #2563eb;
  margin-bottom: 1rem;
}

.highlightTitle {
  font-size: 1.2rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.highlightDescription {
  font-size: 0.95rem;
  color: #6b7280;
  line-height: 1.5;
}

@media (max-width: 968px) {
  .aboutGrid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
}

@media (max-width: 768px) {
  .about {
    padding: 3rem 0;
  }
  
  .sectionTitle {
    font-size: 2rem;
  }
  
  .description {
    font-size: 1rem;
  }
  
  .highlights {
    gap: 1.5rem;
  }
  
  .highlightCard {
    padding: 1.25rem;
  }
}
```

---

## 4. Experience Component (Same as before)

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

### `src/components/Experience.module.css` (Same as before - keeping the existing styles)

---

## 5. Skills Component (Same as before)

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

---

## 6. NEW Education Component

### `src/components/Education.jsx`
```jsx
import { HiAcademicCap } from 'react-icons/hi';
import { FaGraduationCap, FaSchool } from 'react-icons/fa';
import styles from './Education.module.css';

const Education = () => {
  const education = [
    {
      degree: "Bachelor Of Engineering",
      institution: "Sagar Institute of Research Technology and Science",
      duration: "08/2016 – 10/2020",
      location: "Bhopal, M.P",
      icon: <FaGraduationCap />,
      type: "Undergraduate"
    },
    {
      degree: "12th Grade",
      institution: "S.V.M Higher Secondary School",
      duration: "04/2015 – 05/2016", 
      location: "Bhopal, M.P",
      icon: <FaSchool />,
      type: "Higher Secondary"
    },
    {
      degree: "10th Grade", 
      institution: "Bonnie Foi co-ed School",
      duration: "04/2013 – 05/2015",
      location: "Bhopal, M.P", 
      icon: <FaSchool />,
      type: "Secondary"
    }
  ];

  return (
    <section id="education" className={styles.education}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Education</h2>
        <div className={styles.educationGrid}>
          {education.map((edu, index) => (
            <div key={index} className={styles.educationCard}>
              <div className={styles.educationIcon}>
                {edu.icon}
              </div>
              <div className={styles.educationContent}>
                <span className={styles.educationType}>{edu.type}</span>
                <h3 className={styles.degree}>{edu.degree}</h3>
                <h4 className={styles.institution}>{edu.institution}</h4>
                <div className={styles.educationDetails}>
                  <span className={styles.duration}>{edu.duration}</span>
                  <span className={styles.location}>{edu.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
```

### `src/components/Education.module.css`
```css
.education {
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

.educationGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.educationCard {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  transition: all 0.3s ease;
}

.educationCard:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  border-color: #2563eb;
}

.educationIcon {
  font-size: 2.5rem;
  color: #2563eb;
  flex-shrink: 0;
  padding: 0.5rem;
  background: rgba(37, 99, 235, 0.1);
  border-radius: 8px;
}

.educationContent {
  flex: 1;
}

.educationType {
  display: inline-block;
  background: #e0f2fe;
  color: #0277bd;
  padding: 0.3rem 0.8rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
  margin-bottom: 1rem;
}

.degree {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.institution {
  font-size: 1.1rem;
  font-weight: 600;
  color: #2563eb;
  margin-bottom: 1rem;
  line-height: 1.4;
}

.educationDetails {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.duration, .location {
  font-size: 0.9rem;
  color: #6b7280;
}

.duration {
  font-weight: 500;
}

@media (max-width: 768px) {
  .educationGrid {
    grid-template-columns: 1fr;
  }
  
  .educationCard {
    padding: 1.5rem;
    flex-direction: column;
    text-align: center;
  }
  
  .educationIcon {
    font-size: 2rem;
    margin: 0 auto;
  }
  
  .educationDetails {
    align-items: center;
  }
}
```

---

## 7. Projects Component (Same as before)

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

---

## 8. Certificates Component (Same as before)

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

---

## 9. Contact Component (Same as before)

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

---

## 10. UPDATED Main App Component

### `src/App.jsx`
```jsx
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Projects />
      <Certificates />
      <Contact />
    </div>
  );
}

export default App;
```

### `src/App.css` (Same as before)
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

### `src/index.css` (Same as before)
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

## Enhanced Portfolio Features

### ✅ **NEW SECTIONS ADDED:**

1. **About Section** - Detailed professional summary with highlights
2. **Education Section** - Complete educational background including:
   - Bachelor of Engineering from SIRTS
   - 12th from S.V.M Higher Secondary School
   - 10th from Bonnie Foi co-ed School

### ✅ **UPDATED NAVIGATION:**
- Now includes About and Education links
- Smooth scrolling to all sections
- Better mobile responsiveness

### ✅ **ENHANCED USER EXPERIENCE:**
- More comprehensive professional story
- Better content hierarchy
- Improved visual flow between sections

---

## Quick Setup Commands

```bash
# 1. Create React project
npm create vite@latest prabhat-portfolio -- --template react
cd prabhat-portfolio

# 2. Install dependencies  
npm install
npm install react-icons

# 3. Copy all the code from above
# 4. Run locally
npm run dev

# 5. Build for production
npm run build

# 6. Deploy to Netlify
```

This enhanced version now provides a complete, professional portfolio that showcases your full background - from education to experience to skills - exactly what recruiters want to see!