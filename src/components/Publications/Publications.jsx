import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';
import { professorData } from '../../data/professorData';
import styles from './Publications.module.css';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const typeColors = {
  'Journal': { bg: 'rgba(27, 67, 50, 0.08)', color: '#1B4332' },
  'Conference': { bg: 'rgba(59, 130, 246, 0.08)', color: '#2563EB' },
  'Book Chapter': { bg: 'rgba(212, 163, 115, 0.12)', color: '#9A7B5B' }
};

export default function Publications() {
  return (
    <section className={styles.publications} id="publications">
      <div className="container">
        <div className="section-header">
          <h2>Publications</h2>
          <p>Selected publications in peer-reviewed journals, conferences, and books</p>
        </div>

        <div className={styles.timeline}>
          {professorData.publications.map((group) => (
            <div key={group.year} className={styles.yearGroup}>
              <div className={styles.yearLabel}>
                <span>{group.year}</span>
              </div>

              <div className={styles.items}>
                {group.items.map((pub, i) => (
                  <motion.div
                    key={i}
                    className={styles.pubItem}
                    variants={fadeIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                  >
                    <div className={styles.pubContent}>
                      <div className={styles.pubMeta}>
                        <span
                          className={styles.typeBadge}
                          style={{
                            background: typeColors[pub.type]?.bg,
                            color: typeColors[pub.type]?.color
                          }}
                        >
                          {pub.type}
                        </span>
                      </div>

                      <h4 className={styles.pubTitle}>{pub.title}</h4>
                      <p className={styles.pubAuthors}>{pub.authors}</p>
                      <p className={styles.pubJournal}>{pub.journal}</p>
                    </div>

                    <a
                      href={`https://doi.org/${pub.doi}`}
                      className={styles.doiLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View DOI for ${pub.title}`}
                    >
                      <FiExternalLink />
                      <span>DOI</span>
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
