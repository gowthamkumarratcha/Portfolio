import { FaArrowDown, FaExternalLinkAlt, FaGithub, FaLinkedin } from 'react-icons/fa';
import './Home.css';

const RESUME_URL = 'https://drive.google.com/file/d/13xURr-_zANzsBQbfC4v7PCkqonpRddpR/view?usp=sharing';

export default function Home() {
  return (
    <section id="home" className="home">
      <div className="home-container">
        <div className="home-text">
          <p className="home-eyebrow"><span className="availability-dot" /> COMPUTER SCIENCE GRADUATE · OPEN TO OPPORTUNITIES</p>
          <h1 className="home-title">I build software that solves <span>real problems.</span></h1>
          <p className="home-role">AI Engineer <span>·</span> Full-Stack Developer</p>
          <p className="home-intro">I’m Ratcha Gowtham Kumar. I turn ideas into useful products—from an AI crop advisor for farmers to a community road hazard platform. I care about thoughtful engineering, clear user experiences, and shipping work people can try.</p>
          <div className="home-buttons">
            <a href="#projects" className="btn-primary">Explore my work <FaArrowDown aria-hidden="true" /></a>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">View resume <FaExternalLinkAlt aria-hidden="true" /></a>
          </div>
          <div className="home-socials">
            <a href="https://github.com/gowthamkumarratcha" target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> GitHub</a>
            <a href="https://www.linkedin.com/in/gowtham-kumar-ratcha-863771285/" target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
            <span>AWS Certified Cloud Practitioner</span>
          </div>
        </div>
        <div className="home-photo-wrap">
          <div className="home-photo-accent" aria-hidden="true" />
          <img className="home-photo" src="/mine.JPG" alt="Ratcha Gowtham Kumar" />
          <div className="home-photo-caption"><strong>Ratcha Gowtham Kumar</strong><span>AI · Full stack · Product minded</span></div>
        </div>
      </div>
      <a href="#projects" className="home-scroll" aria-label="Scroll to selected projects"><span /> Scroll to explore</a>
    </section>
  );
}
