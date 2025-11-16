import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function StoryTimeline() {
  const timelineRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const milestones = [
    {
      year: '1972',
      title: 'The Humble Beginning',
      description: 'Young Suresh Kumar Gupta (born 1962) started selling kulfi and dahi vada at Nai Sarak in Old Delhi while pursuing his studies. His humble stall became a gathering spot for locals and travelers drawn to fresh ingredients and warm service.',
      icon: '🛒',
      image: '🌆',
      color: '#d4af37'
    },
    {
      year: '1972',
      title: 'Family Partnership & Expansion',
      description: 'Suresh\'s father, Late Mr. Lala Duli Chand, joined him to expand the venture. Menu grew to include crispy aloo tikki, golden samosas, flaky kachoris, and melt-in-your-mouth gulab jamuns - all prepared with passion and honesty.',
      icon: '👨‍👦',
      image: '🤝',
      color: '#ff6b35'
    },
    {
      year: '1973',
      title: 'First Challenge - Chai Shop Venture',
      description: 'Opened a chai shop at Chori Walan that struggled despite hard work and closed after 1.5 years. This setback strengthened Suresh\'s resolve - he believed failures are stepping stones to success.',
      icon: '💪',
      image: '🌧️',
      color: '#c41e3a'
    },
    {
      year: '1974',
      title: 'Journey to Madras & Resilience',
      description: 'Migrated to Madras, worked as a rickshaw puller to make ends meet, then found work in a local establishment where he refined skills preparing bread pakoras, kadi chawal, jalebi, samosa, and halwa.',
      icon: '🚗',
      image: '🌴',
      color: '#2e8b57'
    },
    {
      year: '1975',
      title: 'The Revival - Suresh Chaat & Kulfi Wale',
      description: 'Returned to Delhi with renewed expertise and confidence to establish Suresh Chaat and Kulfi Wale - a name that would become synonymous with quality, authenticity, and taste.',
      icon: '🏠',
      image: '🎯',
      color: '#9b59b6'
    },
    {
      year: '1990-2007',
      title: 'Building Prestigious Partnerships',
      description: 'Partnered with Kwality (1990), Embassy (1990), Sagar Ratna (1992), Marina Hotel (1994), Evergreen (2001), Nathu Sweets (2003), India Habitat Centre (2007) - building trust and expanding reach.',
      icon: '🤝',
      image: '🌟',
      color: '#e74c3c'
    },
    {
      year: '2010-2024',
      title: 'Modern Expansion & Innovation',
      description: 'Collaborated with Season Catering (2010), Four Points by Sheraton (2021), Zorba Entertainment (2024). Expanded catering operations while preserving traditional roots and embracing innovation.',
      icon: '🚀',
      image: '⚡',
      color: '#3498db'
    },
    {
      year: 'Present',
      title: 'Culinary Institution & Legacy',
      description: 'Today, we serve government institutions and private clients across Delhi with a team of 20+ skilled professionals. Our diverse menu features chaats, kachoris, tikkis, and signature kulfis while staying true to homemade Indian flavors.',
      icon: '👑',
      image: '🏛️',
      color: '#f39c12'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (timelineRef.current) {
      observer.observe(timelineRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      x: -100,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const rightItemVariants = {
    hidden: { 
      opacity: 0, 
      x: 100,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div 
      ref={timelineRef}
      style={{
        background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%)',
        minHeight: '100vh',
        padding: '4rem 2rem',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Animated Background Elements */}
      <motion.div
        style={{
          position: 'absolute',
          top: '20%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, #d4af37 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
          opacity: 0.1
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          bottom: '30%',
          right: '5%',
          width: '250px',
          height: '250px',
          background: 'radial-gradient(circle, #ff6b35 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          opacity: 0.1
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <motion.div
            style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
              padding: '0.5rem 2rem',
              borderRadius: '25px',
              marginBottom: '1.5rem'
            }}
            initial={{ scale: 0 }}
            animate={isVisible ? { scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span style={{ 
              color: 'white', 
              fontWeight: '600', 
              fontSize: '0.9rem',
              letterSpacing: '3px'
            }}>
              OUR JOURNEY SINCE 1972
            </span>
          </motion.div>

          <motion.h2
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #d4af37 0%, #ff6b35 50%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '1rem',
              fontFamily: "'Playfair Display', serif"
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Legacy of Taste Since 1972
          </motion.h2>

          <motion.p
            style={{
              fontSize: '1.2rem',
              color: 'rgba(255,255,255,0.7)',
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            From a humble stall in Old Delhi to becoming Delhi's most cherished culinary institution - 
            a story of passion, resilience, and unwavering commitment to authentic flavors
          </motion.p>
        </motion.div>

        {/* Opening Story */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(212, 175, 55, 0.1)',
            borderRadius: '20px',
            padding: '3rem',
            marginBottom: '4rem',
            backdropFilter: 'blur(10px)'
          }}
        >
          <motion.p
            style={{
              fontSize: '1.1rem',
              color: 'rgba(255,255,255,0.8)',
              lineHeight: '1.8',
              textAlign: 'center',
              margin: 0,
              fontStyle: 'italic'
            }}
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.7 }}
          >
            "In the summer of 1972, a young boy named Mr. Suresh Kumar Gupta took his first step into the world of business 
            with nothing more than determination, family support, and a burning dream. What began as one man's effort under 
            the hot Delhi sun has blossomed into a respected institution of taste and trust."
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative', padding: '2rem 0' }}>
          {/* Central Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isVisible ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.5 }}
            style={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '3px',
              height: '100%',
              background: 'linear-gradient(to bottom, #d4af37, #ff6b35, #d4af37)',
              borderRadius: '2px',
              zIndex: 1
            }}
          />

          {/* Milestones */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          >
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                variants={index % 2 === 0 ? itemVariants : rightItemVariants}
                style={{
                  display: 'flex',
                  justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end',
                  alignItems: 'center',
                  marginBottom: '4rem',
                  position: 'relative'
                }}
              >
                {/* Timeline Dot */}
                <motion.div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '20px',
                    height: '20px',
                    background: milestone.color,
                    borderRadius: '50%',
                    zIndex: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  whileHover={{ 
                    scale: 1.5,
                    boxShadow: `0 0 20px ${milestone.color}`
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    style={{
                      width: '8px',
                      height: '8px',
                      background: 'white',
                      borderRadius: '50%'
                    }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  />
                </motion.div>

                {/* Content Card */}
                <motion.div
                  style={{
                    width: '45%',
                    background: 'rgba(255,255,255,0.05)',
                    border: `1px solid ${milestone.color}20`,
                    borderRadius: '20px',
                    padding: '2rem',
                    backdropFilter: 'blur(10px)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    border: `1px solid ${milestone.color}40`,
                    boxShadow: `0 20px 40px ${milestone.color}20`
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Background Glow */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '100%',
                      background: `linear-gradient(135deg, ${milestone.color}10, transparent)`,
                      zIndex: -1
                    }}
                  />

                  {/* Year Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isVisible ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                    style={{
                      position: 'absolute',
                      top: '-10px',
                      [index % 2 === 0 ? 'right' : 'left']: '2rem',
                      background: milestone.color,
                      color: 'white',
                      padding: '0.5rem 1.5rem',
                      borderRadius: '25px',
                      fontSize: '0.9rem',
                      fontWeight: '700',
                      letterSpacing: '1px',
                      boxShadow: `0 5px 15px ${milestone.color}40`
                    }}
                  >
                    {milestone.year}
                  </motion.div>

                  {/* Icon and Image */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <motion.span
                      initial={{ scale: 0, rotate: -180 }}
                      animate={isVisible ? { scale: 1, rotate: 0 } : {}}
                      transition={{ duration: 0.6, delay: index * 0.2 + 0.6 }}
                      style={{
                        fontSize: '3rem',
                        filter: 'drop-shadow(0 5px 15px rgba(0,0,0,0.3))'
                      }}
                    >
                      {milestone.icon}
                    </motion.span>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={isVisible ? { scale: 1 } : {}}
                      transition={{ duration: 0.6, delay: index * 0.2 + 0.8 }}
                      style={{
                        fontSize: '2rem',
                        opacity: 0.7
                      }}
                    >
                      {milestone.image}
                    </motion.span>
                  </div>

                  {/* Content */}
                  <motion.h3
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.7 }}
                    style={{
                      color: 'white',
                      fontSize: '1.4rem',
                      fontWeight: '600',
                      marginBottom: '1rem',
                      fontFamily: "'Playfair Display', serif"
                    }}
                  >
                    {milestone.title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={isVisible ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.9 }}
                    style={{
                      color: 'rgba(255,255,255,0.7)',
                      lineHeight: '1.6',
                      fontSize: '0.95rem',
                      margin: 0
                    }}
                  >
                    {milestone.description}
                  </motion.p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          style={{ marginTop: '6rem' }}
        >
          <motion.h3
            style={{
              textAlign: 'center',
              fontSize: '2.5rem',
              fontWeight: '700',
              color: 'white',
              marginBottom: '3rem',
              fontFamily: "'Playfair Display', serif"
            }}
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            Our Esteemed Partners
          </motion.h3>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1.5rem',
            marginBottom: '4rem'
          }}>
            {[
              { name: 'Kwality', year: '1990' },
              { name: 'Embassy', year: '1990' },
              { name: 'Sagar Ratna', year: '1992' },
              { name: 'Marina Hotel', year: '1994' },
              { name: 'Evergreen', year: '2001' },
              { name: 'Nathu Sweets', year: '2003' },
              { name: 'India Habitat Centre', year: '2007' },
              { name: 'Season Catering', year: '2010' },
              { name: 'Four Points by Sheraton', year: '2021' },
              { name: 'Zorba Entertainment', year: '2024' }
            ].map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(212, 175, 55, 0.1)',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  textAlign: 'center',
                  backdropFilter: 'blur(10px)'
                }}
                whileHover={{
                  scale: 1.05,
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  boxShadow: '0 20px 40px rgba(212, 175, 55, 0.1)'
                }}
              >
                <div style={{ 
                  color: '#d4af37', 
                  fontSize: '0.9rem', 
                  fontWeight: '600',
                  marginBottom: '0.5rem'
                }}>
                  {partner.year}
                </div>
                <h4 style={{ 
                  color: 'white', 
                  fontSize: '1rem', 
                  fontWeight: '500', 
                  margin: 0,
                  lineHeight: '1.4'
                }}>
                  {partner.name}
                </h4>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Legacy Values */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          <motion.h3
            style={{
              textAlign: 'center',
              fontSize: '2.5rem',
              fontWeight: '700',
              color: 'white',
              marginBottom: '3rem',
              fontFamily: "'Playfair Display', serif"
            }}
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            Our Enduring Values
          </motion.h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { icon: '🌾', title: 'Authentic Ingredients', description: 'Only the finest traditional ingredients sourced with care' },
              { icon: '👨‍🍳', title: 'Family Recipes', description: 'Secret recipes preserved and perfected over 50+ years' },
              { icon: '❤️', title: 'Made with Love', description: 'Every dish prepared with passion and dedication' },
              { icon: '🏅', title: 'Quality Promise', description: 'Unwavering commitment to excellence in every serving' }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 2 + index * 0.2 }}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(212, 175, 55, 0.1)',
                  borderRadius: '15px',
                  padding: '2rem',
                  textAlign: 'center',
                  backdropFilter: 'blur(10px)'
                }}
                whileHover={{
                  scale: 1.05,
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  boxShadow: '0 20px 40px rgba(212, 175, 55, 0.1)'
                }}
              >
                <motion.div
                  style={{ fontSize: '3rem', marginBottom: '1rem' }}
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                >
                  {value.icon}
                </motion.div>
                <h4 style={{ color: 'white', fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                  {value.title}
                </h4>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 2.4 }}
          style={{
            textAlign: 'center',
            marginTop: '6rem',
            padding: '3rem',
            background: 'rgba(212, 175, 55, 0.05)',
            borderRadius: '20px',
            border: '1px solid rgba(212, 175, 55, 0.2)'
          }}
        >
          <motion.blockquote
            style={{
              fontSize: '1.3rem',
              color: 'rgba(255,255,255,0.9)',
              fontStyle: 'italic',
              lineHeight: '1.6',
              margin: '0 0 1rem 0'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 2.6 }}
          >
            "Suresh Kumar Gupta's story is not just the tale of a business—it is a testament to the spirit of entrepreneurship, 
            reminding generations that vision and perseverance can turn the humblest kulfi stall into a celebrated brand of Indian tradition."
          </motion.blockquote>
          <motion.cite
            style={{
              color: '#d4af37',
              fontSize: '1.1rem',
              fontWeight: '600',
              fontStyle: 'normal'
            }}
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 2.8 }}
          >
            — The Suresh Family Legacy
          </motion.cite>
        </motion.div>
      </div>
    </div>
  );
}

export default StoryTimeline;