import { Link } from 'react-router-dom';
import { FiArrowUp } from 'react-icons/fi';
import { SiGooglescholar, SiOrcid, SiResearchgate, SiLinkedin } from 'react-icons/si';
import { professorData } from '../../data/professorData';
import styles from './Footer.module.css';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Research', to: '/research' },
  { label: 'Publications', to: '/publications' },
  { label: 'Teaching', to: '/teaching' },
  { label: 'Contact', to: '/contact' },
];

const socialLinks = [
  { icon: SiGooglescholar, url: professorData.contact.links.scholar, label: 'Google Scholar' },
  { icon: SiOrcid, url: professorData.contact.links.orcid, label: 'ORCID' },
  { icon: SiResearchgate, url: professorData.contact.links.researchgate, label: 'ResearchGate' },
  { icon: SiLinkedin, url: professorData.contact.links.linkedin, label: 'LinkedIn' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logoCrest}>
              <span>RW</span>
            </div>
            <div>
              <h4 className={styles.name}>{professorData.name}</h4>
              <p className={styles.uni}>{professorData.title}</p>
              <p className={styles.uni}>{professorData.university}</p>
            </div>
          </div>

          <nav className={styles.nav}>
            <h5 className={styles.navTitle}>Quick Links</h5>
            <ul>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.social}>
            <h5 className={styles.navTitle}>Academic Profiles</h5>
            <div className={styles.socialLinks}>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className={styles.socialLink}
                >
                  <link.icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {professorData.name}. {professorData.university}. All rights reserved.
          </p>
          <button className={styles.backToTop} onClick={scrollToTop} aria-label="Scroll to top">
            <FiArrowUp />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
