import { motion } from 'framer-motion';

const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-off-navy/90 backdrop-blur-sm">
      <motion.div
        className="relative"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        <div className="w-16 h-16 border-4 border-rough-dark-20 border-t-gold rounded-full"></div>
        <div className="absolute inset-2 w-12 h-12 border-4 border-rough-dark-20 border-b-gold rounded-full"></div>
        <div className="absolute inset-4 w-8 h-8 border-4 border-rough-dark-20 border-l-gold rounded-full"></div>
      </motion.div>
      <motion.p
        className="absolute bottom-1/4 text-gold font-moroccan text-xl"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Resto Maroua
      </motion.p>
    </div>
  );
};

export default LoadingSpinner;
