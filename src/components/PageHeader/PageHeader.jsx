import { motion } from 'framer-motion';
import styles from './PageHeader.module.css';

export default function PageHeader({ title, subtitle }) {
  return (
    <section className={styles.header}>
      <div className={styles.overlay} />
      <div className={`container ${styles.content}`}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
