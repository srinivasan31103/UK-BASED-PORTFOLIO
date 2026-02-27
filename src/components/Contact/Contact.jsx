import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { SiGooglescholar, SiOrcid, SiResearchgate, SiLinkedin } from 'react-icons/si';
import { professorData } from '../../data/professorData';
import styles from './Contact.module.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const socialLinks = [
  { icon: SiGooglescholar, label: 'Google Scholar', url: professorData.contact.links.scholar },
  { icon: SiOrcid, label: 'ORCID', url: professorData.contact.links.orcid },
  { icon: SiResearchgate, label: 'ResearchGate', url: professorData.contact.links.researchgate },
  { icon: SiLinkedin, label: 'LinkedIn', url: professorData.contact.links.linkedin },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message. Professor Whitmore will respond shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className={styles.contact} id="contact">
      <div className="container">
        <div className="section-header">
          <h2>Contact</h2>
          <p>Get in touch for research collaborations, speaking engagements, or academic enquiries</p>
        </div>

        <div className={styles.grid}>
          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Dr. Jane Smith"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="j.smith@university.ac.uk"
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Research Collaboration Enquiry"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder="Please include details about your enquiry..."
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              <FiSend />
              <span>Send Message</span>
            </button>
          </motion.form>

          <motion.div
            className={styles.info}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className={styles.infoCard}>
              <h4>Contact Information</h4>

              <div className={styles.infoItems}>
                <div className={styles.infoItem}>
                  <FiMail className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>Email</span>
                    <a href={`mailto:${professorData.email}`} className={styles.infoValue}>
                      {professorData.email}
                    </a>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <FiPhone className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>Telephone</span>
                    <span className={styles.infoValue}>{professorData.phone}</span>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <FiMapPin className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>Address</span>
                    <span className={styles.infoValue}>{professorData.contact.address}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.socialCard}>
              <h4>Academic Profiles</h4>
              <div className={styles.socialLinks}>
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    className={styles.socialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                  >
                    <link.icon className={styles.socialIcon} />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
