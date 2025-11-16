import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function Hero() {
  const heroRef = useRef(null);
  const [currentImage, setCurrentImage] = useState(0);

  const heroImages = [
    "🍦", "🥔", "🔺", "🥣", "🍡", "🍃"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const floatingAnimation = {
    initial: { y: 0 },
    animate: { 
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const fadeInUp = {
    initial: { y: 60, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const scaleIn = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    }
  };

  return (
    <div 
      ref={heroRef}
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d1b0e 50%, #1a1a1a 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Playfair Display', serif"
      }}
    >
      {/* Animated Background Elements */}
      <motion.div
        style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '100px',
          height: '100px',
          background: 'radial-gradient(circle, #d4af37 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(20px)',
          opacity: 0.3
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        style={{
          position: 'absolute',
          bottom: '30%',
          right: '15%',
          width: '150px',
          height: '150px',
          background: 'radial-gradient(circle, #ff6b35 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(25px)',
          opacity: 0.2
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating Food Icons */}
      {heroImages.map((emoji, index) => (
        <motion.div
          key={index}
          style={{
            position: 'absolute',
            fontSize: '2rem',
            opacity: index === currentImage ? 1 : 0.1,
            filter: index === currentImage ? 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.5))' : 'none',
            transition: 'all 0.5s ease'
          }}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ 
            scale: index === currentImage ? 1 : 0.5,
            rotate: 0,
            y: [0, -20, 0],
            x: Math.sin(index) * 100
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: index * 0.5
          }}
        >
          {emoji}
        </motion.div>
      ))}

      {/* Main Content */}
      <motion.div
        style={{
          textAlign: 'center',
          color: 'white',
          position: 'relative',
          zIndex: 2,
          maxWidth: '1200px',
          padding: '2rem'
        }}
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Established Badge */}
        <motion.div
          style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
            padding: '0.5rem 1.5rem',
            borderRadius: '25px',
            marginBottom: '2rem'
          }}
          variants={scaleIn}
        >
          <span style={{ 
            color: 'white', 
            fontWeight: '600', 
            fontSize: '0.9rem',
            letterSpacing: '2px'
          }}>
            EST. 1975
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: '700',
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #d4af37 0%, #ff6b35 50%, #ffffff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: '1.1'
          }}
          variants={fadeInUp}
        >
          Suresh Chaat
          <br />
          <span style={{ fontSize: '0.7em' }}>& Kulfi Waale</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          style={{
            fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
            color: '#d4af37',
            marginBottom: '1rem',
            fontWeight: '300',
            letterSpacing: '1px'
          }}
          variants={fadeInUp}
        >
          A Legacy of Authentic Indian Flavors Since 1975
        </motion.p>

        {/* Description */}
        <motion.p
          style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.8)',
            maxWidth: '600px',
            margin: '0 auto 3rem',
            lineHeight: '1.6',
            fontWeight: '300'
          }}
          variants={fadeInUp}
        >
          From a humble stall in Old Delhi to becoming Delhi's most loved chaat destination, 
          we've been serving generations with recipes passed down through time.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '4rem'
          }}
          variants={fadeInUp}
        >
          <motion.a
            href="#menu"
            style={{
              background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
              color: 'white',
              padding: '1rem 2.5rem',
              borderRadius: '50px',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '1.1rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(212, 175, 55, 0.3)',
              display: 'inline-block'
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 15px 40px rgba(212, 175, 55, 0.5)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Our Menu
          </motion.a>
          
          <motion.a
            href="#story"
            style={{
              background: 'transparent',
              color: '#d4af37',
              padding: '1rem 2.5rem',
              borderRadius: '50px',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '1.1rem',
              border: '2px solid #d4af37',
              cursor: 'pointer',
              display: 'inline-block'
            }}
            whileHover={{ 
              scale: 1.05,
              background: 'rgba(212, 175, 55, 0.1)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Our Story
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '3rem',
            flexWrap: 'wrap'
          }}
          variants={staggerContainer}
        >
          {[
            { number: '48+', label: 'Years of Excellence' },
            { number: '100K+', label: 'Happy Customers' },
            { number: '25+', label: 'Signature Dishes' },
            { number: '50+', label: 'Awards & Recognition' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              style={{
                textAlign: 'center'
              }}
              variants={fadeInUp}
              whileHover={{ scale: 1.1 }}
            >
              <motion.h3
                style={{
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '0.5rem'
                }}
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.5
                }}
              >
                {stat.number}
              </motion.h3>
              <p style={{ 
                color: 'rgba(255,255,255,0.7)',
                fontSize: '0.9rem',
                fontWeight: '300'
              }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Decorative Elements */}
      <motion.div
        style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          fontSize: '4rem',
          opacity: 0.1
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        🍦
      </motion.div>
      
      <motion.div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          fontSize: '3rem',
          opacity: 0.1
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        🥔
      </motion.div>
    </div>
  );
}

export default Hero;