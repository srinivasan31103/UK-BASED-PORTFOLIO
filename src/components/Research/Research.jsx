import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { professorData } from '../../data/professorData';
import styles from './Research.module.css';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 }
  })
};

export default function Research() {
  return (
    <section className={styles.research} id="research">
      <div className="container">
        <div className="section-header">
          <h2>Research</h2>
          <p>Current and completed research projects spanning computational neuroscience, AI, and brain-computer interfaces</p>
        </div>

        <div className={styles.grid}>
          {professorData.research.map((project, i) => (
            <motion.div
              key={project.id}
              className={styles.card}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <div className={styles.cardTop}>
                <span className={`${styles.status} ${project.status === 'Active' ? styles.active : styles.completed}`}>
                  {project.status}
                </span>
                <FiArrowUpRight className={styles.arrow} />
              </div>

              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardDesc}>{project.description}</p>

              <div className={styles.cardFooter}>
                <div className={styles.tags}>
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <span className={styles.funding}>{project.funding}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
