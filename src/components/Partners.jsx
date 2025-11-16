import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Partners = () => {
  const partnersRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const partnerCards = partnersRef.current?.querySelectorAll('.scroll-reveal');
    partnerCards?.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const partners = [
    { year: "1990", name: "Kwality" },
    { year: "1990", name: "Embassy" },
    { year: "1992", name: "Sagar Ratna, Defence Colony" },
    { year: "1994", name: "Marina Hotel" },
    { year: "2001", name: "Evergreen, Green Park" },
    { year: "2003", name: "Nathu Sweets" },
    { year: "2007", name: "India Habitat Centre, Lodhi Road" },
    { year: "2010", name: "Season Catering" },
    { year: "2021", name: "Four Points by Sheraton" },
    { year: "2024", name: "Zorba Entertainment Pvt. Ltd." }
  ];

  return (
    <section className="section" style={{ background: 'var(--light)' }}>
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Our Esteemed Partners
      </motion.h2>
      <div className="partners-grid" ref={partnersRef}>
        {partners.map((partner, index) => (
          <motion.div
            key={index}
            className="partner-card scroll-reveal"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="partner-year">{partner.year}</div>
            <h3>{partner.name}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Partners;