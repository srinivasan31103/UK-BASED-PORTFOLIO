import { motion } from 'framer-motion';
import { professorData } from '../../data/professorData';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.overlay} />
      <div className={styles.pattern} />

      <div className={`container ${styles.content}`}>
        <motion.div
          className={styles.photoWrapper}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className={styles.photo}>
            <div className={styles.photoPlaceholder}>
              <span>{professorData.firstName[0]}{professorData.lastName[0]}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.textContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.badge}>
            <span>{professorData.university}</span>
          </div>

          <h1 className={styles.name}>{professorData.name}</h1>
          <p className={styles.title}>{professorData.title}</p>
          <p className={styles.department}>{professorData.department}</p>
          <p className={styles.tagline}>{professorData.tagline}</p>

          <div className={styles.buttons}>
            <a href="#research" className={styles.btnPrimary}>
              View Research
            </a>
            <a href="#contact" className={styles.btnSecondary}>
              Get in Touch
            </a>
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
  );
}
