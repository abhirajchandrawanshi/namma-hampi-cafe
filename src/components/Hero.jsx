import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef, useEffect } from 'react';

const HERO_VIDEO_SRC =
  'https://videos.pexels.com/video-files/2836752/2836752-hd_1920_1080_30fps.mp4';

const HERO_FALLBACK_IMG =
  'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80';

const Hero = () => {
  const videoRef = useRef(null);

  /* Ensure autoplay on mount (some browsers block until muted+playsinline) */
  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
  }, []);

  return (
    <section
      id="home"
      className="hero-section"
    >
      {/* ── Video background ─────────────────────────────── */}
      <div className="hero-bg">
        <video
          ref={videoRef}
          className="hero-video"
          src={HERO_VIDEO_SRC}
          poster={HERO_FALLBACK_IMG}
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
        />
        {/* Dark overlay */}
        <div className="hero-overlay" />
      </div>

      {/* ── UI layer ─────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-3xl shadow-2xl max-w-3xl mx-auto"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="uppercase tracking-[0.2em] text-cafe-100 text-sm font-semibold mb-6 block"
          >
            Welcome to Hampi
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg"
          >
            Namma Hampi Cafe,<br />
            <span className="text-cafe-300 italic font-medium">Authentic.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-lg md:text-xl text-cafe-100 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Experience perfect moments in every cup. Sustainably sourced, meticulously roasted, and crafted with passion.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href="#menu" 
              className="w-full sm:w-auto px-8 py-4 bg-cafe-500 hover:bg-cafe-600 text-white rounded-xl font-medium transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2 group"
            >
              View Menu
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#about" 
              className="w-full sm:w-auto px-8 py-4 bg-white/20 hover:bg-white/30 text-white rounded-xl font-medium transition-all backdrop-blur-md border border-white/30"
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
