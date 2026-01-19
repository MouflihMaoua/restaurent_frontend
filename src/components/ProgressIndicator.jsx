import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';

const ProgressIndicator = () => {
  const location = useLocation();
  
  const steps = [
    { path: '/menu', label: 'Menu', icon: '🍽️' },
    { path: '/caf-special', label: 'CAF Special', icon: '⭐' },
    { path: '/reservation', label: 'Réservation', icon: '📅' },
    { path: '/order-summary', label: 'Confirmation', icon: '✅' }
  ];

  const getCurrentStepIndex = () => {
    const currentPath = location.pathname;
    const index = steps.findIndex(step => step.path === currentPath);
    return index >= 0 ? index : -1;
  };

  const currentStepIndex = getCurrentStepIndex();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-24 left-1/2 transform -translate-x-1/2 z-40 bg-off-navy/90 backdrop-blur-xl rounded-full px-6 py-3 border border-gold/20 shadow-lg"
    >
      <div className="flex items-center space-x-4">
        {steps.map((step, index) => {
          const isActive = index === currentStepIndex;
          const isCompleted = index < currentStepIndex;
          const isUpcoming = index > currentStepIndex;
          
          return (
            <div key={step.path} className="flex items-center">
              {/* Step */}
              <Link to={step.path}>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
                    isActive 
                      ? 'bg-gold text-off-navy' 
                      : isCompleted 
                        ? 'bg-gold/30 text-gold border-2 border-gold/50' 
                        : 'bg-rough-dark/50 text-pale-beige/50'
                  }`}
                >
                  <span className="text-sm font-bold">{step.icon}</span>
                  
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeStep"
                      className="absolute inset-0 rounded-full bg-gold/20"
                      initial={false}
                      animate={true}
                      transition={{ type: 'spring', damping: 25, stiffness: 400 }}
                    />
                  )}
                </motion.div>
              </Link>
              
              {/* Connector */}
              {index < steps.length - 1 && (
                <div className="w-8 h-0.5 mx-2">
                  <motion.div
                    className={`h-full transition-all duration-500 ${
                      isCompleted ? 'bg-gold' : 'bg-gold/20'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: isCompleted ? '100%' : '0%' }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Current Step Label */}
      {currentStepIndex >= 0 && (
        <motion.div
          key={steps[currentStepIndex].label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gold text-off-navy px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap"
        >
          {steps[currentStepIndex].label}
        </motion.div>
      )}
    </motion.div>
  );
};

export default ProgressIndicator;
