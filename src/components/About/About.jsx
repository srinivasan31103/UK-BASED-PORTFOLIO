import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiUsers } from 'react-icons/fi';
import { professorData } from '../../data/professorData';
import styles from './About.module.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function About() {
  const { about } = professorData;

  return (
    <section className={styles.about} id="about">
      <div className="container">
        <div className="section-header">
          <h2>About</h2>
          <p>Academic background, research interests, and professional affiliations</p>
        </div>

        <div className={styles.grid}>
          <motion.div
            className={styles.bioSection}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {about.bio.map((paragraph, i) => (
              <p key={i} className={styles.bioText}>{paragraph}</p>
            ))}
          </motion.div>

          <div className={styles.sidebar}>
            <motion.div
              className={styles.card}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className={styles.cardHeader}>
                <FiAward className={styles.cardIcon} />
                <h4>Qualifications</h4>
              </div>
              <ul className={styles.credentialsList}>
                {about.credentials.map((cred, i) => (
                  <li key={i} className={styles.credential}>
                    <span className={styles.credDegree}>{cred.degree}</span>
                    <span className={styles.credInstitution}>{cred.institution}</span>
                    <span className={styles.credYear}>{cred.year}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className={styles.card}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className={styles.cardHeader}>
                <FiBookOpen className={styles.cardIcon} />
                <h4>Research Interests</h4>
              </div>
              <div className={styles.tags}>
                {about.interests.map((interest, i) => (
                  <span key={i} className={styles.tag}>{interest}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className={styles.card}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className={styles.cardHeader}>
                <FiUsers className={styles.cardIcon} />
                <h4>Professional Memberships</h4>
              </div>
              <ul className={styles.membershipList}>
                {about.memberships.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
