import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/#menu' },
    { name: 'About', path: '/#about' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <motion.nav 
      initial={false}
      animate={{ 
        backgroundColor: isScrolled ? "rgba(253, 248, 246, 0.95)" : "rgba(253, 248, 246, 0)",
        backdropFilter: isScrolled ? "blur(16px)" : "blur(0px)",
        boxShadow: isScrolled ? "0 4px 24px rgba(0, 0, 0, 0.06)" : "0 0px 0px rgba(0, 0, 0, 0)",
        borderBottomColor: isScrolled ? "rgba(163, 124, 104, 0.15)" : "rgba(163, 124, 104, 0)" 
      }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed w-full z-50 border-b"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.img 
              whileHover={{ scale: 1.05 }} 
              transition={{ duration: 0.3 }}
              src="/images/logo/humpi cafe logo.jpeg" 
              alt="Namma Hampi Cafe Logo" 
              className="h-16 md:h-20 w-auto object-contain mix-blend-multiply drop-shadow-sm" 
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.path}
                className="text-cafe-800 hover:text-cafe-500 font-medium transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cafe-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 text-cafe-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg shadow-xl border-t border-cafe-100 py-4"
        >
          <div className="flex flex-col space-y-4 px-6">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg text-cafe-800 hover:text-cafe-600 font-medium border-b border-cafe-100 pb-2"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
