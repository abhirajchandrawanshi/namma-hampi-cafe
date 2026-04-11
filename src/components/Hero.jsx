import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef, useEffect, useState, useCallback } from 'react';
import CafeScene3D from './CafeScene3D';
import heroBgImg from '../assets/home page pic.jpg';

const Hero = () => {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 1000], [0, 300]);
  const buttonOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  /* Automatically loads the fallback gracefully if local image missing */
  useEffect(() => {
    // optional logic can go here
  }, []);

  /* Track scroll progress through the hero section (0 → 1) */
  const handleScroll = useCallback(() => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const progress = Math.min(
      Math.max(-rect.top / rect.height, 0),
      1
    );
    setScrollProgress(progress);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-section"
    >
      {/* ── Image background ─────────────────────────────── */}
      <div className="hero-bg overflow-hidden">
        <motion.img
          className="hero-img absolute w-full object-cover"
          style={{ 
            y: bgY, 
            scale: 1.15, 
            height: '130%', 
            top: '-5%', 
            objectPosition: 'center 25%' 
          }}
          initial={{ filter: 'brightness(1)' }}
          whileHover={{ filter: 'brightness(1.1)', scale: 1.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          src={heroBgImg}
          alt="Namma Hampi Cafe background"
        />
        {/* Dark overlay */}
        <div className="hero-overlay" />
      </div>

      {/* ── 3D particle scene (layered above video, below text) ── */}
      <div className="hero-3d-layer">
        <CafeScene3D scrollProgress={scrollProgress} />
      </div>

      {/* ── UI layer ─────────────────────────────────────── */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center justify-center gap-4 uppercase tracking-[0.2em] text-cafe-200 text-sm font-medium mb-4"
          >
            <span className="text-cafe-400">✧</span>
            EST. 2019 <span className="text-cafe-400">·</span> HAMPI
            <span className="text-cafe-400">✧</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-6xl md:text-8xl font-serif font-bold text-white mb-2 leading-tight drop-shadow-xl tracking-tight"
          >
            Namma Hampi
          </motion.h1>
          
          <motion.h2
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.6, duration: 0.8 }}
             className="text-3xl md:text-4xl font-serif italic text-cafe-400 mb-8 drop-shadow-lg font-medium"
          >
             Café & Roastery
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-lg md:text-xl text-cafe-100 mb-12 max-w-xl mx-auto leading-relaxed drop-shadow-md"
          >
            Hand-roasted single-origin coffees crafted in the heart of heritage.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ opacity: buttonOpacity }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a 
              href="#menu" 
              className="w-full sm:w-auto px-10 py-3 bg-[#7a4c32] hover:bg-[#683f28] text-white rounded-full font-medium transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 block sm:inline-block border border-transparent"
            >
              View Menu
            </a>
            <a 
              href="#about" 
              className="w-full sm:w-auto px-10 py-3 bg-white/5 hover:bg-white/10 text-white rounded-full font-medium transition-all backdrop-blur-md border border-white/20 block sm:inline-block"
            >
              Our Story
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/60 text-xs uppercase tracking-widest">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-0.5 h-12 bg-gradient-to-b from-white/60 to-transparent"
        ></motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
