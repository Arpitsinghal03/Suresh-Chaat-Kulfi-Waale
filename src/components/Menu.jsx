import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function Menu() {
  const [activeCategory, setActiveCategory] = useState('kulfi');
  const [isVisible, setIsVisible] = useState(false);
  const menuRef = useRef(null);

  const menuData = {
    kulfi: [
      { name: 'Classic Malai Kulfi', price: '₹60', description: 'Traditional creamy kulfi with cardamom', bestseller: true, emoji: '🍦' },
      { name: 'Pista Kulfi', price: '₹80', description: 'Rich pistachio flavor with real nuts', bestseller: true, emoji: '🍃' },
      { name: 'Mango Kulfi', price: '₹70', description: 'Seasonal Alphonso mango delight', emoji: '🥭' },
      { name: 'Kesar Kulfi', price: '₹90', description: 'Premium saffron-infused kulfi', emoji: '🟡' },
      { name: 'Kulfi Falooda', price: '₹100', description: 'Kulfi served with rose falooda and basil seeds', bestseller: true, emoji: '🍧' },
      { name: 'Chocolate Kulfi', price: '₹75', description: 'Fusion chocolate variant for modern taste', emoji: '🍫' }
    ],
    chaat: [
      { name: 'Aloo Tikki Chaat', price: '₹50', description: 'Crispy potato patties with tangy chutneys', bestseller: true, emoji: '🥔' },
      { name: 'Papdi Chaat', price: '₹55', description: 'Crispy wafers with yogurt and tamarind', emoji: '🥨' },
      { name: 'Dahi Bhalla', price: '₹60', description: 'Soft lentil dumplings in spiced yogurt', bestseller: true, emoji: '🥣' },
      { name: 'Pani Puri', price: '₹40', description: 'Classic street-style crispy puris with spicy water', emoji: '💧' },
      { name: 'Samosa Chaat', price: '₹65', description: 'Crushed samosas topped with chole and chutneys', emoji: '🔺' },
      { name: 'Raj Kachori', price: '₹80', description: 'Large puri filled with moong, potato, and chutneys', bestseller: true, emoji: '🥗' }
    ],
    beverages: [
      { name: 'Masala Chai', price: '₹30', description: 'Traditional spiced tea', emoji: '☕' },
      { name: 'Sweet Lassi', price: '₹50', description: 'Thick yogurt drink with rose flavor', emoji: '🥛' },
      { name: 'Mango Lassi', price: '₹60', description: 'Seasonal mango yogurt drink', bestseller: true, emoji: '🥭' },
      { name: 'Thandai', price: '₹70', description: 'Traditional almond milk drink', emoji: '🌰' },
      { name: 'Fresh Lime Soda', price: '₹40', description: 'Refreshing lime with salt or sweet', emoji: '🍋' },
      { name: 'Jal Jeera', price: '₹35', description: 'Digestive cumin-spiced water', emoji: '💧' }
    ]
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (menuRef.current) {
      observer.observe(menuRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const categoryVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div 
      ref={menuRef}
      style={{
        background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%)',
        minHeight: '100vh',
        padding: '4rem 2rem',
        fontFamily: "'Inter', sans-serif"
      }}
    >
      {/* Animated Background Elements */}
      <motion.div
        style={{
          position: 'absolute',
          top: '10%',
          right: '10%',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, #d4af37 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          opacity: 0.1
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '10%',
          width: '150px',
          height: '150px',
          background: 'radial-gradient(circle, #ff6b35 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(30px)',
          opacity: 0.1
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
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
              SIGNATURE MENU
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
            Culinary Excellence
          </motion.h2>

          <motion.p
            style={{
              fontSize: '1.2rem',
              color: 'rgba(255,255,255,0.7)',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Authentic recipes perfected over 48 years, crafted with the same passion since 1975
          </motion.p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '3rem',
            flexWrap: 'wrap'
          }}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {[
            { id: 'kulfi', label: '🍦 Kulfi Collection', emoji: '🍦' },
            { id: 'chaat', label: '🥘 Chaat Specials', emoji: '🥘' },
            { id: 'beverages', label: '🥤 Beverages', emoji: '🥤' }
          ].map((category) => (
            <motion.button
              key={category.id}
              variants={categoryVariants}
              onClick={() => setActiveCategory(category.id)}
              style={{
                background: activeCategory === category.id 
                  ? 'linear-gradient(135deg, #d4af37, #ff6b35)'
                  : 'rgba(255,255,255,0.05)',
                border: activeCategory === category.id ? 'none' : '1px solid rgba(212, 175, 55, 0.3)',
                color: activeCategory === category.id ? 'white' : 'rgba(255,255,255,0.8)',
                padding: '1rem 2rem',
                borderRadius: '50px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              whileHover={{
                scale: 1.05,
                background: activeCategory === category.id 
                  ? 'linear-gradient(135deg, #d4af37, #ff6b35)'
                  : 'rgba(212, 175, 55, 0.1)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span style={{ fontSize: '1.3rem' }}>{category.emoji}</span>
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '2rem',
              marginBottom: '3rem'
            }}
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            exit="hidden"
          >
            {menuData[activeCategory].map((item, index) => (
              <motion.div
                key={item.name}
                variants={itemVariants}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '20px',
                  padding: '2rem',
                  border: '1px solid rgba(212, 175, 55, 0.1)',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}
                whileHover={{
                  scale: 1.02,
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  boxShadow: '0 20px 40px rgba(212, 175, 55, 0.1)'
                }}
              >
                {/* Bestseller Badge */}
                {item.bestseller && (
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'linear-gradient(135deg, #ff6b35, #d4af37)',
                      color: 'white',
                      padding: '0.3rem 1rem',
                      borderRadius: '15px',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      letterSpacing: '1px'
                    }}
                  >
                    Bestseller
                  </motion.div>
                )}

                {/* Item Emoji */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  style={{
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    filter: 'drop-shadow(0 5px 15px rgba(212, 175, 55, 0.3))'
                  }}
                >
                  {item.emoji}
                </motion.div>

                {/* Item Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <motion.h3
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                    style={{
                      color: 'white',
                      fontSize: '1.4rem',
                      fontWeight: '600',
                      margin: 0,
                      fontFamily: "'Playfair Display', serif"
                    }}
                  >
                    {item.name}
                  </motion.h3>
                  <motion.span
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    style={{
                      color: '#d4af37',
                      fontSize: '1.3rem',
                      fontWeight: '700'
                    }}
                  >
                    {item.price}
                  </motion.span>
                </div>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
                  style={{
                    color: 'rgba(255,255,255,0.7)',
                    lineHeight: '1.6',
                    marginBottom: '1.5rem',
                    fontSize: '0.95rem'
                  }}
                >
                  {item.description}
                </motion.p>

                {/* Add to Order Button */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                  style={{
                    background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(255, 107, 53, 0.2))',
                    color: '#d4af37',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    padding: '0.8rem 1.5rem',
                    borderRadius: '25px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    width: '100%',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{
                    background: 'linear-gradient(135deg, #d4af37, #ff6b35)',
                    color: 'white',
                    boxShadow: '0 10px 25px rgba(212, 175, 55, 0.3)'
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Add to Order
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{
            textAlign: 'center',
            padding: '2rem',
            background: 'rgba(255,255,255,0.02)',
            borderRadius: '15px',
            border: '1px solid rgba(212, 175, 55, 0.1)'
          }}
        >
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
            📞 Call us at{' '}
            <a 
              href="tel:+919876543210" 
              style={{ 
                color: '#d4af37', 
                textDecoration: 'none',
                fontWeight: '600'
              }}
            >
              +91 98765 43210
            </a>{' '}
            for bulk orders and catering services
          </p>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
            Minimum order: ₹500 • Free delivery above ₹1000
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default Menu;