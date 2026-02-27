import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiBookOpen, FiFileText, FiUsers, FiMail } from 'react-icons/fi';
import { professorData } from '../data/professorData';
import professorImg from '../assets/professor.jpg';
import styles from './HomePage.module.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1 }
  })
};

const quickLinks = [
  { to: '/research', icon: FiBookOpen, title: 'Research', desc: `${professorData.research.filter(r => r.status === 'Active').length} active research projects`, color: '#1B4332' },
  { to: '/publications', icon: FiFileText, title: 'Publications', desc: `${professorData.publications.reduce((sum, g) => sum + g.items.length, 0)}+ peer-reviewed publications`, color: '#2D6A4F' },
  { to: '/teaching', icon: FiUsers, title: 'Teaching', desc: `${professorData.teaching.courses.length} courses at Imperial`, color: '#3D8B6E' },
  { to: '/contact', icon: FiMail, title: 'Contact', desc: 'Research collaborations & enquiries', color: '#D4A373' },
];

export default function HomePage() {
  return (
    <div className={styles.home}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroPattern} />
        <div className={styles.heroDots} />
        <div className={styles.heroGlow1} />
        <div className={styles.heroGlow2} />
        <div className={styles.heroLine1} />
        <div className={styles.heroLine2} />

        <div className={`container ${styles.heroContent}`}>
          <motion.div
            className={styles.photoWrapper}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.photo}>
              <img
                src={professorImg}
                alt={professorData.name}
                className={styles.photoImg}
              />
            </div>
          </motion.div>

          <motion.div
            className={styles.heroText}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.badge}>
              <span>{professorData.university}</span>
            </div>
            <h1>{professorData.name}</h1>
            <p className={styles.title}>{professorData.title}</p>
            <p className={styles.dept}>{professorData.department}</p>
            <p className={styles.tagline}>{professorData.tagline}</p>

            <div className={styles.heroBtns}>
              <Link to="/about" className={styles.btnPrimary}>
                Learn More <FiArrowRight />
              </Link>
              <Link to="/contact" className={styles.btnSecondary}>
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>

        <div className={styles.scrollIndicator}>
          <motion.div
            className={styles.scrollDot}
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </section>

      {/* Quick Links */}
      <section className={styles.quickLinks}>
        <div className="container">
          <div className={styles.quickGrid}>
            {quickLinks.map((item, i) => (
              <motion.div
                key={item.to}
                custom={i}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
              >
                <Link to={item.to} className={styles.quickCard}>
                  <div className={styles.quickIcon} style={{ background: item.color }}>
                    <item.icon />
                  </div>
                  <div className={styles.quickText}>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <FiArrowRight className={styles.quickArrow} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brief About */}
      <section className={styles.briefAbout}>
        <div className="container">
          <motion.div
            className={styles.briefContent}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.briefText}>
              <h2>Distinguished Scholar & Researcher</h2>
              <p>{professorData.about.bio[0]}</p>
              <div className={styles.briefStats}>
                <div className={styles.stat}>
                  <span className={styles.statNum}>150+</span>
                  <span className={styles.statLabel}>Publications</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNum}>20+</span>
                  <span className={styles.statLabel}>Years Experience</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNum}>{professorData.research.filter(r => r.status === 'Active').length}</span>
                  <span className={styles.statLabel}>Active Projects</span>
                </div>
              </div>
              <Link to="/about" className={styles.readMore}>
                Read Full Biography <FiArrowRight />
              </Link>
            </div>

            <div className={styles.briefHighlights}>
              <div className={styles.highlightCard}>
                <h4>Research Interests</h4>
                <div className={styles.interestTags}>
                  {professorData.about.interests.slice(0, 4).map((tag, i) => (
                    <span key={i} className={styles.interestTag}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className={styles.highlightCard}>
                <h4>Key Affiliations</h4>
                <ul className={styles.affiliations}>
                  {professorData.about.memberships.slice(0, 3).map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
