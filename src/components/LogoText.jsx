import { motion } from 'framer-motion';

const LogoText = ({ size = "text-2xl", className = "" }) => {
  return (
    <motion.div className={`font-serif font-bold ${size} ${className}`}>
      <span className="text-[#8B4513]">Agri</span>
      <span className="gold-gradient bg-clip-text text-transparent">Guardian</span>
    </motion.div>
  );
};

export default LogoText;


