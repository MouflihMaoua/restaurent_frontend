import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroArches from '../components/HeroArches';

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Home Page Background */}
      <div className="home-page-bg"></div>
      
      {/* Moroccan Arches */}
      <HeroArches />
      
      {/* Main Content with Buttons */}
      <div className="relative z-10 min-h-screen flex items-center justify-center pt-16">
        <div className="w-full max-w-4xl mx-auto px-4">
          {/* Call-to-Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1, ease: 'easeOut' }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <Link
                to="/menu"
                className="px-8 py-4 bg-gold text-off-navy rounded-full font-bold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-gold/40"
              >
                VIEW MENU
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <Link
                to="/reservation"
                className="px-8 py-4 bg-off-navy text-gold border-2 border-gold rounded-full font-bold text-lg transition-all duration-300 hover:bg-gold hover:text-off-navy"
              >
                BOOK A TABLE
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-moroccan-pattern opacity-5"></div>
    </div>
  );
};

export default Home;
