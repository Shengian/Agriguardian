import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Logo from './Logo';
import LogoText from './LogoText';

const Navbar = ({ logoReady }) => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (logoReady) {
      // Show logo in navbar after splash animation completes
      const timer = setTimeout(() => setShowLogo(true), 2700);
      return () => clearTimeout(timer);
    }
  }, [logoReady]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/live-stream', label: 'Live Surveillance' },
    { path: '/weather', label: 'Weather' },
    { path: '/detection', label: 'Detection' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 2.2 }}
      className={`fixed top-0 left-0 right-0 z-40 glass-effect ${
        isScrolled ? 'shadow-lg' : ''
      } transition-all duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ 
              scale: logoReady ? 0.25 : 1,
              opacity: logoReady ? 0 : 1,
              x: logoReady && typeof window !== 'undefined' ? window.innerWidth / 2 - 100 : 0,
              y: logoReady && typeof window !== 'undefined' ? window.innerHeight / 2 - 40 : 0,
            }}
            animate={{ 
              scale: showLogo ? 1 : (logoReady ? 0.25 : 1),
              opacity: showLogo ? 1 : (logoReady ? 0 : 1),
              x: 0,
              y: 0,
            }}
            transition={{ 
              duration: logoReady ? 0.7 : 0,
              delay: logoReady ? 0 : 0,
              ease: "easeInOut"
            }}
            className="flex-shrink-0 flex items-center space-x-3"
          >
            <Link to="/" className="flex items-center space-x-3">
              {showLogo && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
                >
                  <Logo className="w-12 h-12" />
                </motion.div>
              )}
              <LogoText size="text-xl md:text-2xl" />
            </Link>
          </motion.div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative"
              >
                <motion.span
                  className={`text-gray-700 font-medium hover:text-gold-700 transition-colors ${
                    location.pathname === link.path ? 'text-gold-700' : ''
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.label}
                </motion.span>
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 gold-gradient rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-gold-700"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-gold-200"
            >
              <div className="px-4 py-4 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2 rounded-lg transition-colors ${
                      location.pathname === link.path
                        ? 'bg-gold-100 text-gold-700 font-semibold'
                        : 'text-gray-700 hover:bg-gold-50 hover:text-gold-700'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;




