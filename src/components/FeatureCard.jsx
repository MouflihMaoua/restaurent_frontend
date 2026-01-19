import { motion } from 'framer-motion';

const FeatureCard = ({ icon, title, description, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ 
        y: -8, 
        boxShadow: '0 20px 25px -5px rgba(212, 175, 55, 0.15), 0 10px 10px -5px rgba(212, 175, 55, 0.1)' 
      }}
      className="card p-8 text-center group"
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.3 }}
        className="w-20 h-20 bg-gradient-to-br from-gold to-rough-dark rounded-full flex items-center justify-center mx-auto mb-6"
      >
        <span className="text-4xl">{icon}</span>
      </motion.div>
      <h3 className="font-moroccan text-xl font-semibold text-gold mb-4">
        {title}
      </h3>
      <p className="text-pale-beige leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;
