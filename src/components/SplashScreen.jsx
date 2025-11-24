import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Logo from './Logo';
import LogoText from './LogoText';

const SplashScreen = ({ onComplete, onLogoReady }) => {
  const [show, setShow] = useState(true);
  const [logoPosition, setLogoPosition] = useState('center');
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });

  useEffect(() => {
    // Get window dimensions safely
    if (typeof window !== 'undefined') {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    }
  }, []);

  useEffect(() => {
    // Show logo in center for 2 seconds
    const timer1 = setTimeout(() => {
      setLogoPosition('navbar');
      // Notify parent that logo should move to navbar
      if (onLogoReady) onLogoReady();
    }, 2000);

    // Fade out splash screen after animation
    const timer2 = setTimeout(() => {
      setShow(false);
      setTimeout(() => onComplete(), 300);
    }, 2700);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete, onLogoReady]);

  if (!show && logoPosition === 'navbar') return null;

  const calculateX = () => {
    if (logoPosition === 'navbar' && typeof window !== 'undefined') {
      return -window.innerWidth / 2 + 100;
    }
    return 0;
  };

  const calculateY = () => {
    if (logoPosition === 'navbar' && typeof window !== 'undefined') {
      return -window.innerHeight / 2 + 40;
    }
    return 0;
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gold-50 via-white to-beige-50"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ 
          scale: logoPosition === 'center' ? 1 : 0.25,
          opacity: logoPosition === 'center' ? 1 : 0,
          x: calculateX(),
          y: calculateY(),
        }}
        transition={{ 
          duration: logoPosition === 'navbar' ? 0.7 : 0.6,
          ease: logoPosition === 'navbar' ? "easeInOut" : "easeOut"
        }}
        className="text-center"
      >
        <div className="mb-6">
          <Logo className="w-48 h-48 md:w-64 md:h-64 mx-auto" animated={logoPosition === 'center'} />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: logoPosition === 'center' ? 1 : 0,
            y: logoPosition === 'center' ? 0 : -20
          }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <LogoText size="text-4xl md:text-6xl" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: logoPosition === 'center' ? 1 : 0,
            y: logoPosition === 'center' ? 0 : -20
          }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg md:text-xl text-gold-700 font-serif mt-4"
        >
          AI-Powered Crop Surveillance
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

export default SplashScreen;




