import { motion } from 'framer-motion';
import { Scissors } from 'lucide-react';

const AnimatedDivider = ({ className = "" }) => {
  return (
    <div className={`relative flex items-center justify-center my-12 overflow-hidden ${className}`}>
      {/* Background Line (Static or Faded) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full max-w-[200px] h-[1px] bg-primary-100" />
      </div>

      {/* Animated Path */}
      <svg
        width="200"
        height="20"
        viewBox="0 0 200 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        <motion.path
          d="M0 10 H200"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-primary-900"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </svg>

      {/* Central Icon */}
      <motion.div
        initial={{ scale: 0, opacity: 0, rotate: -45 }}
        whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 1, duration: 0.5, type: "spring" }}
        className="absolute z-20 bg-white px-3"
      >
        <Scissors size={18} className="text-primary-900 fill-primary-900/5" />
      </motion.div>
    </div>
  );
};

export default AnimatedDivider;
