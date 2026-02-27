import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiClock, FiMapPin, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { professorData } from '../../data/professorData';
import styles from './Teaching.module.css';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 }
  })
};

export default function Teaching() {
  const { teaching } = professorData;
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const nextTestimonial = () =>
    setTestimonialIndex((prev) => (prev + 1) % teaching.testimonials.length);
  const prevTestimonial = () =>
    setTestimonialIndex((prev) => (prev - 1 + teaching.testimonials.length) % teaching.testimonials.length);

  return (
    <section className={styles.teaching} id="teaching">
      <div className="container">
        <div className="section-header">
          <h2>Teaching</h2>
          <p>Current modules and courses at Imperial College London</p>
        </div>

        <div className={styles.coursesGrid}>
          {teaching.courses.map((course, i) => (
            <motion.div
              key={course.code}
              className={styles.courseCard}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <div className={styles.courseHeader}>
                <span className={styles.courseCode}>{course.code}</span>
                <span className={styles.courseLevel}>{course.level}</span>
              </div>
              <h3 className={styles.courseTitle}>{course.title}</h3>
              <p className={styles.courseTerm}>{course.term}</p>
              <p className={styles.courseDesc}>{course.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.testimonialSection}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className={styles.testimonialHeading}>Student Feedback</h3>

          <div className={styles.testimonialCarousel}>
            <button className={styles.navBtn} onClick={prevTestimonial} aria-label="Previous testimonial">
              <FiChevronLeft />
            </button>

            <div className={styles.testimonialContent}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <blockquote className={styles.quote}>
                    &ldquo;{teaching.testimonials[testimonialIndex].text}&rdquo;
                  </blockquote>
                  <cite className={styles.author}>
                    &mdash; {teaching.testimonials[testimonialIndex].author}
                  </cite>
                </motion.div>
              </AnimatePresence>

              <div className={styles.dots}>
                {teaching.testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`${styles.dot} ${i === testimonialIndex ? styles.activeDot : ''}`}
                    onClick={() => setTestimonialIndex(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <button className={styles.navBtn} onClick={nextTestimonial} aria-label="Next testimonial">
              <FiChevronRight />
            </button>
          </div>
        </motion.div>

        <motion.div
          className={styles.officeHours}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.officeItem}>
            <FiClock className={styles.officeIcon} />
            <div>
              <span className={styles.officeLabel}>Office Hours</span>
              <span className={styles.officeValue}>{teaching.officeHours}</span>
            </div>
          </div>
          <div className={styles.officeDivider} />
          <div className={styles.officeItem}>
            <FiMapPin className={styles.officeIcon} />
            <div>
              <span className={styles.officeLabel}>Location</span>
              <span className={styles.officeValue}>{teaching.officeLocation}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
