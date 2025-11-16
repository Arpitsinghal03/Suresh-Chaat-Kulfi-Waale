import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function StoryTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const milestones = [
    {
      year: '1972',
      title: 'The Humble Beginning',
      description: 'Young Suresh Kumar Gupta (born 1962) started selling kulfi and dahi vada at Nai Sarak in Old Delhi while pursuing his studies. His humble stall became a gathering spot for locals and travelers drawn to fresh ingredients and warm service.',
      icon: '🛒',
      color: '#d4af37'
    },
    {
      year: '1972',
      title: 'Family Partnership & Expansion',
      description: 'Suresh\'s father, Late Mr. Lala Duli Chand, joined him to expand the venture. Menu grew to include crispy aloo tikki, golden samosas, flaky kachoris, and melt-in-your-mouth gulab jamuns - all prepared with passion and honesty.',
      icon: '👨‍👦',
      color: '#ff6b35'
    },
    {
      year: '1973',
      title: 'First Challenge - Chai Shop Venture',
      description: 'Opened a chai shop at Chori Walan that struggled despite hard work and closed after 1.5 years. This setback strengthened Suresh\'s resolve - he believed failures are stepping stones to success.',
      icon: '💪',
      color: '#c41e3a'
    },
    {
      year: '1974',
      title: 'Journey to Madras & Resilience',
      description: 'Migrated to Madras, worked as a rickshaw puller to make ends meet, then found work in a local establishment where he refined skills preparing bread pakoras, kadi chawal, jalebi, samosa, and halwa.',
      icon: '🚗',
      color: '#2e8b57'
    },
    {
      year: '1975',
      title: 'The Revival - Suresh Chaat & Kulfi Wale',
      description: 'Returned to Delhi with renewed expertise and confidence to establish Suresh Chaat and Kulfi Wale - a name that would become synonymous with quality, authenticity, and taste.',
      icon: '🏠',
      color: '#9b59b6'
    },
    {
      year: '1990-2007',
      title: 'Building Prestigious Partnerships',
      description: 'Partnered with Kwality (1990), Embassy (1990), Sagar Ratna (1992), Marina Hotel (1994), Evergreen (2001), Nathu Sweets (2003), India Habitat Centre (2007) - building trust and expanding reach.',
      icon: '🤝',
      color: '#e74c3c'
    },
    {
      year: '2010-2024',
      title: 'Modern Expansion & Innovation',
      description: 'Collaborated with Season Catering (2010), Four Points by Sheraton (2021), Zorba Entertainment (2024). Expanded catering operations while preserving traditional roots and embracing innovation.',
      icon: '🚀',
      color: '#3498db'
    },
    {
      year: 'Present',
      title: 'Culinary Institution & Legacy',
      description: 'Today, we serve government institutions and private clients across Delhi with a team of 20+ skilled professionals. Our diverse menu features chaats, kachoris, tikkis, and signature kulfis while staying true to homemade Indian flavors.',
      icon: '👑',
      color: '#f39c12'
    }
  ];

  const partners = [
    'Kwality (1990)', 'Embassy (1990)', 'Sagar Ratna (1992)', 
    'Marina Hotel (1994)', 'Evergreen (2001)', 'Nathu Sweets (2003)',
    'India Habitat Centre (2007)', 'Season Catering (2010)', 
    'Four Points by Sheraton (2021)', 'Zorba Entertainment (2024)'
  ];

  return (
    <div ref={containerRef} style={styles.container}>
      {/* Background Elements */}
      <div style={styles.bgGradient1} />
      <div style={styles.bgGradient2} />

      <div style={styles.content}>
        {/* Header Section */}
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
            <span style={styles.badgeText}>OUR JOURNEY SINCE 1972</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={styles.title}
          >
            Legacy of Taste Since 1972
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={styles.subtitle}
          >
            From a humble stall in Old Delhi to becoming Delhi's most cherished culinary institution - 
            a story of passion, resilience, and unwavering commitment to authentic flavors
          </motion.p>
        </motion.div>

        {/* Opening Story */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={styles.storyCard}
        >
          <p style={styles.storyText}>
            "In the summer of 1972, a young boy named Mr. Suresh Kumar Gupta took his first step into the world of business 
            with nothing more than determination, family support, and a burning dream. What began as one man's effort under 
            the hot Delhi sun has blossomed into a respected institution of taste and trust."
          </p>
        </motion.div>

        {/* Timeline */}
        <div style={styles.timelineWrapper}>
          {/* Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            style={styles.timelineLine}
          />

          {/* Milestones */}
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ 
                opacity: 0, 
                x: index % 2 === 0 ? -100 : 100,
                scale: 0.8
              }}
              whileInView={{ 
                opacity: 1, 
                x: 0,
                scale: 1
              }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              style={{
                ...styles.milestoneRow,
                justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end'
              }}
            >
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                style={{
                  ...styles.timelineDot,
                  background: milestone.color
                }}
                whileHover={{ 
                  scale: 1.5,
                  boxShadow: `0 0 20px ${milestone.color}`
                }}
              >
                <motion.div
                  style={styles.dotInner}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: index * 0.5 
                  }}
                />
              </motion.div>

              {/* Content Card */}
              <motion.div
                style={{
                  ...styles.milestoneCard,
                  borderColor: `${milestone.color}40`
                }}
                whileHover={{ 
                  scale: 1.02,
                  borderColor: `${milestone.color}80`,
                  boxShadow: `0 20px 40px ${milestone.color}30`
                }}
              >
                {/* Background Glow */}
                <div
                  style={{
                    ...styles.cardGlow,
                    background: `linear-gradient(135deg, ${milestone.color}15, transparent)`
                  }}
                />

                {/* Year Badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                  style={{
                    ...styles.yearBadge,
                    background: milestone.color,
                    [index % 2 === 0 ? 'right' : 'left']: '2rem'
                  }}
                >
                  {milestone.year}
                </motion.div>

                {/* Icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.6 }}
                  style={styles.iconWrapper}
                >
                  <span style={styles.icon}>{milestone.icon}</span>
                </motion.div>

                {/* Content */}
                <h3 style={styles.milestoneTitle}>{milestone.title}</h3>
                <p style={styles.milestoneDescription}>{milestone.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          style={styles.partnersSection}
        >
          <h3 style={styles.sectionTitle}>Our Esteemed Partners</h3>

          <div style={styles.partnersGrid}>
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                style={styles.partnerCard}
                whileHover={{
                  scale: 1.05,
                  borderColor: 'rgba(212, 175, 55, 0.3)',
                  boxShadow: '0 10px 30px rgba(212, 175, 55, 0.2)'
                }}
              >
                <span style={styles.partnerName}>{partner}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          style={styles.valuesSection}
        >
          <h3 style={styles.sectionTitle}>Our Enduring Values</h3>

          <div style={styles.valuesGrid}>
            {[
              { icon: '🌾', title: 'Authentic Ingredients', description: 'Only the finest traditional ingredients sourced with care' },
              { icon: '👨‍🍳', title: 'Family Recipes', description: 'Secret recipes preserved and perfected over 50+ years' },
              { icon: '❤️', title: 'Made with Love', description: 'Every dish prepared with passion and dedication' },
              { icon: '🏅', title: 'Quality Promise', description: 'Unwavering commitment to excellence in every serving' }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={styles.valueCard}
                whileHover={{
                  scale: 1.05,
                  borderColor: 'rgba(212, 175, 55, 0.3)'
                }}
              >
                <motion.div
                  style={styles.valueIcon}
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    delay: index * 0.5 
                  }}
                >
                  {value.icon}
                </motion.div>
                <h4 style={styles.valueTitle}>{value.title}</h4>
                <p style={styles.valueDescription}>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          style={styles.quoteSection}
        >
          <div style={styles.quoteIcon}>"</div>
          <blockquote style={styles.quote}>
            "Suresh Kumar Gupta's story is not just the tale of a business—it is a testament to the spirit of entrepreneurship, 
            reminding generations that vision and perseverance can turn the humblest kulfi stall into a celebrated brand of Indian tradition."
          </blockquote>
          <cite style={styles.quoteCite}>— The Suresh Family Legacy</cite>
        </motion.div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1209 50%, #0f0f0f 100%)',
    minHeight: '100vh',
    padding: '6rem 2rem',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'Georgia', serif"
  },
  bgGradient1: {
    position: 'absolute',
    top: '20%',
    left: '5%',
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
    borderRadius: '50%',
    filter: 'blur(50px)',
    animation: 'pulse 8s ease-in-out infinite'
  },
  bgGradient2: {
    position: 'absolute',
    bottom: '30%',
    right: '5%',
    width: '250px',
    height: '250px',
    background: 'radial-gradient(circle, rgba(255, 107, 53, 0.12) 0%, transparent 70%)',
    borderRadius: '50%',
    filter: 'blur(40px)',
    animation: 'pulse 7s ease-in-out infinite reverse'
  },
  content: {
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
    fontSize: '0.95rem',
    letterSpacing: '3px'
  },
  title: {
    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #d4af37 0%, #ff6b35 50%, #ffffff 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '1.5rem',
    fontFamily: "'Playfair Display', serif",
    lineHeight: '1.2'
  },
  subtitle: {
    fontSize: 'clamp(1rem, 2vw, 1.3rem)',
    color: 'rgba(255,255,255,0.8)',
    maxWidth: '900px',
    margin: '0 auto',
    lineHeight: '1.7'
  },
  storyCard: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    borderRadius: '20px',
    padding: '3rem',
    marginBottom: '5rem',
    backdropFilter: 'blur(10px)'
  },
  storyText: {
    fontSize: 'clamp(1rem, 2vw, 1.2rem)',
    color: 'rgba(255,255,255,0.85)',
    lineHeight: '1.9',
    textAlign: 'center',
    margin: 0,
    fontStyle: 'italic'
  },
  timelineWrapper: {
    position: 'relative',
    padding: '3rem 0',
    marginBottom: '5rem'
  },
  timelineLine: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '3px',
    height: '100%',
    background: 'linear-gradient(to bottom, transparent, #d4af37, #ff6b35, #d4af37, transparent)',
    borderRadius: '2px',
    zIndex: 1,
    transformOrigin: 'top'
  },
  milestoneRow: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '5rem',
    position: 'relative'
  },
  timelineDot: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    zIndex: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  dotInner: {
    width: '10px',
    height: '10px',
    background: 'white',
    borderRadius: '50%'
  },
  milestoneCard: {
    width: '45%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid',
    borderRadius: '20px',
    padding: '2.5rem',
    backdropFilter: 'blur(10px)',
    position: 'relative',
    overflow: 'hidden',
    transition: 'all 0.3s ease'
  },
  cardGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
    zIndex: 0,
    pointerEvents: 'none'
  },
  yearBadge: {
    position: 'absolute',
    top: '-12px',
    color: 'white',
    padding: '0.6rem 1.8rem',
    borderRadius: '30px',
    fontSize: '0.95rem',
    fontWeight: '700',
    letterSpacing: '1px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.3)',
    zIndex: 1
  },
  iconWrapper: {
    marginBottom: '1.5rem',
    position: 'relative',
    zIndex: 1
  },
  icon: {
    fontSize: '3.5rem',
    filter: 'drop-shadow(0 5px 15px rgba(0,0,0,0.3))'
  },
  milestoneTitle: {
    color: 'white',
    fontSize: 'clamp(1.3rem, 2vw, 1.6rem)',
    fontWeight: '700',
    marginBottom: '1rem',
    fontFamily: "'Playfair Display', serif",
    position: 'relative',
    zIndex: 1
  },
  milestoneDescription: {
    color: 'rgba(255,255,255,0.75)',
    lineHeight: '1.7',
    fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)',
    margin: 0,
    position: 'relative',
    zIndex: 1
  },
  partnersSection: {
    marginBottom: '5rem'
  },
  sectionTitle: {
    textAlign: 'center',
    fontSize: 'clamp(2rem, 4vw, 3rem)',
    fontWeight: '700',
    color: 'white',
    marginBottom: '3rem',
    fontFamily: "'Playfair Display', serif"
  },
  partnersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem'
  },
  partnerCard: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    borderRadius: '15px',
    padding: '1.5rem',
    textAlign: 'center',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  },
  partnerName: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: '1rem',
    fontWeight: '600'
  },
  valuesSection: {
    marginBottom: '5rem'
  },
  valuesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem'
  },
  valueCard: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    borderRadius: '15px',
    padding: '2.5rem',
    textAlign: 'center',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  },
  valueIcon: {
    fontSize: '3.5rem',
    marginBottom: '1.5rem',
    display: 'block'
  },
  valueTitle: {
    color: 'white',
    fontSize: '1.3rem',
    fontWeight: '700',
    marginBottom: '1rem',
    fontFamily: "'Playfair Display', serif"
  },
  valueDescription: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    margin: 0
  },
  quoteSection: {
    textAlign: 'center',
    padding: '4rem 3rem',
    background: 'rgba(212, 175, 55, 0.08)',
    borderRadius: '20px',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    position: 'relative'
  },
  quoteIcon: {
    fontSize: '6rem',
    color: 'rgba(212, 175, 55, 0.2)',
    position: 'absolute',
    top: '20px',
    left: '40px',
    fontFamily: "'Playfair Display', serif",
    lineHeight: '1'
  },
  quote: {
    fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
    color: 'rgba(255,255,255,0.9)',
    fontStyle: 'italic',
    lineHeight: '1.8',
    margin: '0 0 2rem 0',
    maxWidth: '1000px',
    marginLeft: 'auto',
    marginRight: 'auto',
    position: 'relative',
    zIndex: 1,
    fontFamily: "'Playfair Display', serif"
  },
  quoteCite: {
    color: '#d4af37',
    fontSize: '1.1rem',
    fontWeight: '700',
    fontStyle: 'normal'
  }
};

// Mobile Responsive Styles
const mediaQuery = window.matchMedia('(max-width: 768px)');
if (mediaQuery.matches) {
  styles.timelineLine.left = '30px';
  styles.timelineDot.left = '30px';
  styles.milestoneRow.justifyContent = 'flex-start';
  styles.milestoneRow.paddingLeft = '70px';
  styles.milestoneCard.width = 'calc(100% - 70px)';
  styles.yearBadge.right = 'auto';
  styles.yearBadge.left = '1rem';
}

export default StoryTimeline;
