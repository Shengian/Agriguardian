import { motion } from 'framer-motion';

// Import logo image - place AGRIGUARDIAN.jpg in src/assets/ folder
// If using Vite, you can also place it in public/ folder and use '/AGRIGUARDIAN.jpg'
const Logo = ({ className = "w-64 h-64", animated = false }) => {
  // Try to use the image from assets, fallback to public folder
  const logoImage = '/AGRIGUARDIAN.jpg'; // Place image in public folder
  
  return (
    <motion.div
      className={className}
      animate={animated ? {
        scale: [1, 1.05, 1],
      } : {}}
      transition={animated ? {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      } : {}}
    >
      <motion.img
        src={logoImage}
        alt="AgriGuardian Logo"
        className="w-full h-full object-contain"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  );
};

export default Logo;
