import React from 'react';
import { motion } from 'framer-motion';

const Partners = () => {
  const partners = [
    { year: "1990", name: "Kwality", icon: "🏪", category: "Restaurant" },
    { year: "1990", name: "Embassy", icon: "🏨", category: "Hotel" },
    { year: "1992", name: "Sagar Ratna, Defence Colony", icon: "🍽️", category: "Restaurant Chain" },
    { year: "1994", name: "Marina Hotel", icon: "🏨", category: "Hospitality" },
    { year: "2001", name: "Evergreen, Green Park", icon: "🌿", category: "Restaurant" },
    { year: "2003", name: "Nathu Sweets", icon: "🍬", category: "Confectionery" },
    { year: "2007", name: "India Habitat Centre, Lodhi Road", icon: "🏛️", category: "Institution" },
    { year: "2010", name: "Season Catering", icon: "🎪", category: "Catering Services" },
    { year: "2021", name: "Four Points by Sheraton", icon: "⭐", category: "Premium Hotel" },
    { year: "2024", name: "Zorba Entertainment Pvt. Ltd.", icon: "🎭", category: "Entertainment" }
  ];

  const achievements = [
    { icon: "🏆", number: "50+", label: "Awards Won" },
    { icon: "⭐", number: "4.7/5", label: "Google Rating" },
    { icon: "🤝", number: "10+", label: "Major Partners" },
    { icon: "📍", number: "3", label: "Locations" }
  ];

  const testimonials = [
    {
      text: "Suresh Chaat has been our trusted catering partner for over 15 years. Their consistency and quality are unmatched.",
      author: "India Habitat Centre",
      rating: 5
    },
    {
      text: "The authentic flavors and professional service make them our go-to choice for all events.",
      author: "Four Points by Sheraton",
      rating: 5
    },
    {
      text: "A legacy of taste that perfectly complements our hospitality standards.",
      author: "Season Catering",
      rating: 5
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section style={styles.section}>
      {/* Background Elements */}
      <div style={styles.bgGradient1} />
      <div style={styles.bgGradient2} />

      <div style={styles.container}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          style={styles.header}
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={styles.badge}
          >
            <span style={styles.badgeText}>TRUSTED BY THE BEST</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={styles.title}
          >
            Our Esteemed Partners
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={styles.subtitle}
          >
            Building lasting relationships with Delhi's finest establishments since 1990
          </motion.p>
        </motion.div>

        {/* Achievements Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={styles.achievementsGrid}
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              style={styles.achievementCard}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(212, 175, 55, 0.3)'
              }}
            >
              <span style={styles.achievementIcon}>{achievement.icon}</span>
              <h3 style={styles.achievementNumber}>{achievement.number}</h3>
              <p style={styles.achievementLabel}>{achievement.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Partners Timeline Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          style={styles.partnersGrid}
        >
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              style={styles.partnerCard}
              whileHover={{ 
                scale: 1.05,
                y: -10,
                boxShadow: '0 25px 50px rgba(212, 175, 55, 0.25)'
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Year Badge */}
              <div style={styles.yearBadge}>
                <span style={styles.yearText}>{partner.year}</span>
              </div>

              {/* Icon */}
              <motion.div
                style={styles.partnerIcon}
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  delay: index * 0.3 
                }}
              >
                {partner.icon}
              </motion.div>

              {/* Content */}
              <h3 style={styles.partnerName}>{partner.name}</h3>
              <span style={styles.partnerCategory}>{partner.category}</span>

              {/* Decorative Line */}
              <div style={styles.decorativeLine} />

              {/* Partnership Badge */}
              <div style={styles.partnershipBadge}>
                <span style={styles.badgeCheck}>✓</span>
                <span style={styles.badgeVerified}>Verified Partner</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          style={styles.testimonialsSection}
        >
          <h3 style={styles.testimonialsTitle}>What Our Partners Say</h3>

          <div style={styles.testimonialsGrid}>
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                style={styles.testimonialCard}
                whileHover={{ scale: 1.02 }}
              >
                <div style={styles.quoteIcon}>"</div>
                
                <div style={styles.stars}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} style={styles.star}>⭐</span>
                  ))}
                </div>

                <p style={styles.testimonialText}>{testimonial.text}</p>
                
                <div style={styles.testimonialAuthor}>
                  <div style={styles.authorIcon}>🏢</div>
                  <cite style={styles.authorName}>{testimonial.author}</cite>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={styles.ctaSection}
        >
          <h3 style={styles.ctaTitle}>Interested in Partnership?</h3>
          <p style={styles.ctaText}>
            Join our family of esteemed partners and experience the legacy of authentic flavors
          </p>
          <div style={styles.ctaButtons}>
            <motion.a
              href="tel:+919876543210"
              style={styles.primaryButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span style={styles.buttonIcon}>📞</span>
              Contact Us
            </motion.a>
            <motion.a
              href="#menu"
              style={styles.secondaryButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span style={styles.buttonIcon}>📋</span>
              View Menu
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    background: 'linear-gradient(135deg, #f8f5f0 0%, #ffffff 50%, #f8f5f0 100%)',
    padding: '6rem 2rem',
    position: 'relative',
    overflow: 'hidden'
  },
  bgGradient1: {
    position: 'absolute',
    top: '10%',
    left: '5%',
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%)',
    borderRadius: '50%',
    filter: 'blur(50px)'
  },
  bgGradient2: {
    position: 'absolute',
    bottom: '20%',
    right: '5%',
    width: '250px',
    height: '250px',
    background: 'radial-gradient(circle, rgba(255, 107, 53, 0.06) 0%, transparent 70%)',
    borderRadius: '50%',
    filter: 'blur(40px)'
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 2
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem'
  },
  badge: {
    display: 'inline-block',
    background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
    padding: '0.7rem 2.5rem',
    borderRadius: '30px',
    marginBottom: '1.5rem',
    boxShadow: '0 5px 20px rgba(212, 175, 55, 0.3)'
  },
  badgeText: {
    color: 'white',
    fontWeight: '700',
    fontSize: '0.9rem',
    letterSpacing: '3px'
  },
  title: {
    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #2c1810 0%, #d4af37 50%, #ff6b35 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '1.5rem',
    fontFamily: "'Playfair Display', serif"
  },
  subtitle: {
    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
    color: '#6b4423',
    maxWidth: '800px',
    margin: '0 auto',
    lineHeight: '1.7',
    fontFamily: "'Georgia', serif"
  },
  achievementsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
    marginBottom: '5rem'
  },
  achievementCard: {
    background: '#fff',
    padding: '2rem',
    borderRadius: '20px',
    textAlign: 'center',
    border: '2px solid #f0e6d6',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
    transition: 'all 0.3s ease'
  },
  achievementIcon: {
    fontSize: '3rem',
    display: 'block',
    marginBottom: '1rem'
  },
  achievementNumber: {
    fontSize: 'clamp(2rem, 4vw, 2.5rem)',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    margin: '0 0 0.5rem 0',
    fontFamily: "'Playfair Display', serif"
  },
  achievementLabel: {
    fontSize: '0.95rem',
    color: '#6b4423',
    margin: 0,
    fontWeight: '600'
  },
  partnersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
    marginBottom: '5rem'
  },
  partnerCard: {
    background: '#fff',
    padding: '2.5rem',
    borderRadius: '20px',
    border: '2px solid #f0e6d6',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  },
  yearBadge: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)'
  },
  yearText: {
    color: '#fff',
    fontSize: '0.85rem',
    fontWeight: '700',
    letterSpacing: '1px'
  },
  partnerIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
    display: 'block'
  },
  partnerName: {
    fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
    fontWeight: '700',
    color: '#2c1810',
    marginBottom: '0.5rem',
    fontFamily: "'Playfair Display', serif",
    lineHeight: '1.3'
  },
  partnerCategory: {
    fontSize: '0.9rem',
    color: '#d4af37',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },
  decorativeLine: {
    width: '60px',
    height: '3px',
    background: 'linear-gradient(90deg, #d4af37, #ff6b35)',
    margin: '1.5rem 0',
    borderRadius: '2px'
  },
  partnershipBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginTop: '1rem'
  },
  badgeCheck: {
    width: '20px',
    height: '20px',
    background: '#2e8b57',
    color: '#fff',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.7rem',
    fontWeight: '700'
  },
  badgeVerified: {
    fontSize: '0.85rem',
    color: '#2e8b57',
    fontWeight: '600'
  },
  testimonialsSection: {
    marginBottom: '5rem'
  },
  testimonialsTitle: {
    textAlign: 'center',
    fontSize: 'clamp(2rem, 4vw, 2.5rem)',
    fontWeight: '700',
    color: '#2c1810',
    marginBottom: '3rem',
    fontFamily: "'Playfair Display', serif"
  },
  testimonialsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem'
  },
  testimonialCard: {
    background: '#fff',
    padding: '2.5rem',
    borderRadius: '20px',
    border: '2px solid #f0e6d6',
    position: 'relative',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
    transition: 'all 0.3s ease'
  },
  quoteIcon: {
    fontSize: '4rem',
    color: 'rgba(212, 175, 55, 0.2)',
    position: 'absolute',
    top: '10px',
    left: '20px',
    fontFamily: "'Playfair Display', serif",
    lineHeight: '1'
  },
  stars: {
    marginBottom: '1rem',
    position: 'relative',
    zIndex: 1
  },
  star: {
    fontSize: '1.2rem',
    marginRight: '0.2rem'
  },
  testimonialText: {
    fontSize: '1rem',
    color: '#4a2c1d',
    lineHeight: '1.7',
    marginBottom: '1.5rem',
    fontStyle: 'italic',
    position: 'relative',
    zIndex: 1
  },
  testimonialAuthor: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    paddingTop: '1rem',
    borderTop: '1px solid #f0e6d6'
  },
  authorIcon: {
    fontSize: '1.5rem'
  },
  authorName: {
    fontSize: '1rem',
    color: '#d4af37',
    fontWeight: '700',
    fontStyle: 'normal'
  },
  ctaSection: {
    textAlign: 'center',
    background: 'linear-gradient(135deg, #2c1810, #4a2c1d)',
    padding: '4rem 2rem',
    borderRadius: '25px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
  },
  ctaTitle: {
    fontSize: 'clamp(2rem, 4vw, 2.8rem)',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '1rem',
    fontFamily: "'Playfair Display', serif"
  },
  ctaText: {
    fontSize: 'clamp(1rem, 2vw, 1.2rem)',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: '2.5rem',
    maxWidth: '700px',
    margin: '0 auto 2.5rem'
  },
  ctaButtons: {
    display: 'flex',
    gap: '1.5rem',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  primaryButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.8rem',
    background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
    color: '#fff',
    padding: '1.2rem 3rem',
    borderRadius: '50px',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: '1.1rem',
    boxShadow: '0 10px 30px rgba(212, 175, 55, 0.4)',
    transition: 'all 0.3s ease',
    fontFamily: "'Georgia', serif"
  },
  secondaryButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.8rem',
    background: 'transparent',
    color: '#d4af37',
    padding: '1.2rem 3rem',
    borderRadius: '50px',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: '1.1rem',
    border: '2px solid #d4af37',
    transition: 'all 0.3s ease',
    fontFamily: "'Georgia', serif"
  },
  buttonIcon: {
    fontSize: '1.3rem'
  }
};

export default Partners;
