import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const locations = [
    { name: 'Connaught Place', address: 'Shop 15, Inner Circle, CP, New Delhi - 110001', phone: '+91 98765 43210' },
    { name: 'Chandni Chowk', address: 'Khari Baoli Road, Old Delhi - 110006', phone: '+91 98765 43211' },
    { name: 'Karol Bagh', address: 'Ajmal Khan Road, Karol Bagh - 110005', phone: '+91 98765 43212' }
  ];

  const quickLinks = [
    { name: 'Our Menu', href: '#menu' },
    { name: 'Our Story', href: '#story' },
    { name: 'Locations', href: '#locations' },
    { name: 'Catering Services', href: '#catering' },
    { name: 'Franchise Opportunities', href: '#franchise' }
  ];

  const socialLinks = [
    { name: 'Instagram', icon: '📷', href: 'https://instagram.com' },
    { name: 'Facebook', icon: '👥', href: 'https://facebook.com' },
    { name: 'YouTube', icon: '▶️', href: 'https://youtube.com' },
    { name: 'Twitter', icon: '🐦', href: 'https://twitter.com' }
  ];

  const deliveryPartners = [
    { name: 'Zomato', rating: '4.5★' },
    { name: 'Swiggy', rating: '4.6★' },
    { name: 'Dineout', rating: '4.4★' },
    { name: 'Google', rating: '4.7★' }
  ];

  return (
    <footer style={styles.footer}>
      {/* Newsletter Section */}
      <motion.div 
        style={styles.newsletterSection}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div style={styles.newsletterContent}>
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 style={styles.newsletterTitle}>
              🍦 Stay Connected with Our Sweet Updates
            </h3>
            <p style={styles.newsletterSubtext}>
              Get exclusive offers, new menu items, and special event invitations
            </p>
          </motion.div>
          
          <motion.form 
            style={styles.newsletterForm}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              style={styles.emailInput}
            />
            <motion.button
              type="submit"
              style={styles.subscribeButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Subscribe
            </motion.button>
          </motion.form>
        </div>
      </motion.div>

      {/* Main Footer Content */}
      <motion.div
        style={styles.footerMain}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div style={styles.footerGrid}>
          {/* Company Info */}
          <motion.div style={styles.footerColumn} variants={itemVariants}>
            <div style={styles.brandSection}>
              <h2 style={styles.brandName}>
                Suresh Chaat & Kulfi Waale
              </h2>
              <div style={styles.badge}>EST. 1975</div>
            </div>
            
            <p style={styles.brandDescription}>
              A legacy of authentic Delhi street food, crafted with love and tradition for nearly five decades. 
              Every dish tells a story of passion, heritage, and unwavering commitment to quality.
            </p>

            <div style={styles.socialLinks}>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  style={styles.socialIcon}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span style={{ fontSize: '1.8rem' }}>{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div style={styles.footerColumn} variants={itemVariants}>
            <h3 style={styles.columnTitle}>Quick Links</h3>
            <ul style={styles.linkList}>
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a href={link.href} style={styles.link}>
                    <span style={styles.linkArrow}>→</span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Locations */}
          <motion.div style={styles.footerColumn} variants={itemVariants}>
            <h3 style={styles.columnTitle}>Our Locations</h3>
            {locations.map((location, index) => (
              <div key={index} style={styles.locationCard}>
                <h4 style={styles.locationName}>📍 {location.name}</h4>
                <p style={styles.locationAddress}>{location.address}</p>
                <a href={`tel:${location.phone}`} style={styles.locationPhone}>
                  📞 {location.phone}
                </a>
              </div>
            ))}
          </motion.div>

          {/* Timings & Delivery */}
          <motion.div style={styles.footerColumn} variants={itemVariants}>
            <h3 style={styles.columnTitle}>Business Hours</h3>
            <div style={styles.timingCard}>
              <p style={styles.timingRow}>
                <span>Monday - Friday</span>
                <span style={styles.timingValue}>11:00 AM - 11:00 PM</span>
              </p>
              <p style={styles.timingRow}>
                <span>Saturday - Sunday</span>
                <span style={styles.timingValue}>10:00 AM - 12:00 AM</span>
              </p>
            </div>

            <h3 style={styles.columnTitle}>Order Online</h3>
            <div style={styles.deliveryPartners}>
              {deliveryPartners.map((partner, index) => (
                <motion.div
                  key={index}
                  style={styles.partnerBadge}
                  whileHover={{ scale: 1.05 }}
                >
                  <span style={styles.partnerName}>{partner.name}</span>
                  <span style={styles.partnerRating}>{partner.rating}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="tel:+919876543210"
              style={styles.callButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              📞 Call to Order Now
            </motion.a>
          </motion.div>
        </div>

        {/* Legacy Quote */}
        <motion.div
          style={styles.legacySection}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div style={styles.quoteIcon}>"</div>
          <p style={styles.legacyQuote}>
            What began as one man's effort under the hot Delhi sun has blossomed into a respected institution 
            of taste and trust. The journey reflects how passion, resilience, and values can transform even 
            the simplest beginnings into an inspiring legacy.
          </p>
          <cite style={styles.quoteCite}>— The Suresh Family Legacy</cite>
        </motion.div>

        {/* Awards Section */}
        <motion.div
          style={styles.awardsSection}
          variants={itemVariants}
        >
          <h3 style={styles.awardsTitle}>🏆 Awards & Recognition</h3>
          <div style={styles.awardsList}>
            <span style={styles.awardBadge}>Best Traditional Kulfi 2023</span>
            <span style={styles.awardBadge}>Heritage Food Icon 2022</span>
            <span style={styles.awardBadge}>Customer Choice Award 2020</span>
            <span style={styles.awardBadge}>Times Food Award 2019</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Bar */}
      <motion.div
        style={styles.footerBottom}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
      >
        <div style={styles.bottomContent}>
          <p style={styles.copyright}>
            © {currentYear} Suresh Chaat & Kulfi Waale. All rights reserved.
          </p>
          <div style={styles.legalLinks}>
            <a href="#privacy" style={styles.legalLink}>Privacy Policy</a>
            <span style={styles.separator}>|</span>
            <a href="#terms" style={styles.legalLink}>Terms of Service</a>
            <span style={styles.separator}>|</span>
            <a href="#refund" style={styles.legalLink}>Refund Policy</a>
          </div>
          <p style={styles.developedBy}>
            Made with ❤️ in Delhi | Continuing the vision since 1975
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

const styles = {
  footer: {
    background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1209 50%, #0f0f0f 100%)',
    color: '#ffffff',
    fontFamily: "'Georgia', serif",
    position: 'relative',
    overflow: 'hidden'
  },
  newsletterSection: {
    background: 'linear-gradient(135deg, #d4af37 0%, #ff6b35 100%)',
    padding: '4rem 2rem',
    textAlign: 'center'
  },
  newsletterContent: {
    maxWidth: '800px',
    margin: '0 auto'
  },
  newsletterTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '1rem'
  },
  newsletterSubtext: {
    fontSize: '1.1rem',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: '2rem'
  },
  newsletterForm: {
    display: 'flex',
    gap: '1rem',
    maxWidth: '600px',
    margin: '0 auto',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  emailInput: {
    flex: '1',
    minWidth: '250px',
    padding: '1rem 1.5rem',
    borderRadius: '50px',
    border: 'none',
    fontSize: '1rem',
    outline: 'none'
  },
  subscribeButton: {
    padding: '1rem 2.5rem',
    background: '#0f0f0f',
    color: '#fff',
    border: 'none',
    borderRadius: '50px',
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  footerMain: {
    padding: '4rem 2rem',
    maxWidth: '1400px',
    margin: '0 auto'
  },
  footerGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '3rem',
    marginBottom: '4rem'
  },
  footerColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  },
  brandSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem'
  },
  brandName: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.8rem',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    margin: 0
  },
  badge: {
    display: 'inline-block',
    background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(255, 107, 53, 0.2))',
    border: '2px solid rgba(212, 175, 55, 0.3)',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: '700',
    color: '#d4af37',
    letterSpacing: '2px',
    width: 'fit-content'
  },
  brandDescription: {
    fontSize: '0.95rem',
    lineHeight: '1.7',
    color: 'rgba(255, 255, 255, 0.7)',
    margin: 0
  },
  socialLinks: {
    display: 'flex',
    gap: '1rem',
    marginTop: '0.5rem'
  },
  socialIcon: {
    width: '50px',
    height: '50px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(212, 175, 55, 0.1)',
    borderRadius: '50%',
    border: '2px solid rgba(212, 175, 55, 0.3)',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  columnTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#d4af37',
    marginBottom: '0.5rem'
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem'
  },
  link: {
    color: 'rgba(255, 255, 255, 0.8)',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: 'color 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  linkArrow: {
    color: '#d4af37',
    transition: 'transform 0.3s ease'
  },
  locationCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '1rem',
    borderRadius: '10px',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    marginBottom: '1rem'
  },
  locationName: {
    fontSize: '1.1rem',
    color: '#d4af37',
    marginBottom: '0.5rem',
    fontWeight: '600'
  },
  locationAddress: {
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: '1.5',
    marginBottom: '0.5rem'
  },
  locationPhone: {
    fontSize: '0.95rem',
    color: '#ff6b35',
    textDecoration: 'none',
    fontWeight: '600'
  },
  timingCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '1rem',
    borderRadius: '10px',
    border: '1px solid rgba(212, 175, 55, 0.2)'
  },
  timingRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.95rem',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: '0.8rem'
  },
  timingValue: {
    color: '#d4af37',
    fontWeight: '600'
  },
  deliveryPartners: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '0.8rem',
    marginBottom: '1.5rem'
  },
  partnerBadge: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '0.8rem',
    borderRadius: '8px',
    textAlign: 'center',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    cursor: 'pointer'
  },
  partnerName: {
    display: 'block',
    fontSize: '0.9rem',
    color: '#fff',
    fontWeight: '600',
    marginBottom: '0.3rem'
  },
  partnerRating: {
    fontSize: '0.85rem',
    color: '#d4af37'
  },
  callButton: {
    display: 'block',
    textAlign: 'center',
    padding: '1rem',
    background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
    color: '#fff',
    borderRadius: '10px',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: '1rem'
  },
  legacySection: {
    background: 'rgba(212, 175, 55, 0.05)',
    border: '2px solid rgba(212, 175, 55, 0.2)',
    borderRadius: '20px',
    padding: '3rem',
    margin: '3rem 0',
    position: 'relative',
    textAlign: 'center'
  },
  quoteIcon: {
    fontSize: '5rem',
    color: 'rgba(212, 175, 55, 0.2)',
    position: 'absolute',
    top: '10px',
    left: '30px',
    fontFamily: "'Playfair Display', serif"
  },
  legacyQuote: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
    fontStyle: 'italic',
    lineHeight: '1.8',
    color: 'rgba(255, 255, 255, 0.9)',
    maxWidth: '900px',
    margin: '0 auto 1.5rem',
    position: 'relative',
    zIndex: 1
  },
  quoteCite: {
    fontSize: '1rem',
    color: '#d4af37',
    fontWeight: '600'
  },
  awardsSection: {
    textAlign: 'center',
    paddingTop: '2rem',
    borderTop: '1px solid rgba(212, 175, 55, 0.2)'
  },
  awardsTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.8rem',
    color: '#d4af37',
    marginBottom: '1.5rem'
  },
  awardsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    justifyContent: 'center'
  },
  awardBadge: {
    background: 'rgba(212, 175, 55, 0.1)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    padding: '0.8rem 1.5rem',
    borderRadius: '25px',
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600'
  },
  footerBottom: {
    borderTop: '1px solid rgba(212, 175, 55, 0.2)',
    padding: '2rem',
    background: 'rgba(0, 0, 0, 0.3)'
  },
  bottomContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    textAlign: 'center'
  },
  copyright: {
    fontSize: '0.95rem',
    color: 'rgba(255, 255, 255, 0.7)',
    margin: 0
  },
  legalLinks: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center'
  },
  legalLink: {
    color: 'rgba(255, 255, 255, 0.6)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.3s ease'
  },
  separator: {
    color: 'rgba(255, 255, 255, 0.3)'
  },
  developedBy: {
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.5)',
    margin: 0
  }
};

export default Footer;
