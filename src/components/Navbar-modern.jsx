import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import logo from '../assets/logo.png';

const NavbarModern = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navItems = [
    { name: 'Accueil', path: '/', icon: '🏠' },
    { name: 'Menu', path: '/menu', icon: '🍽️' },
    { name: 'Spécial CAF', path: '/caf-special', icon: '⭐' },
    { name: 'À Propos', path: '/about', icon: '📖' },
    { name: 'Réservation', path: '/reservation', icon: '📅' },
    { name: 'Contact', path: '/contact', icon: '📞' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-off-navy/95 via-rough-dark/95 to-off-navy/95 backdrop-blur-2xl border-b border-gold/30 shadow-2xl"
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section */}
            <Link to="/" className="group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-3"
              >
                <div className="relative">
                  <img 
                    src={logo} 
                    alt="EL FASSI Restaurant" 
                    className="w-10 h-10 rounded-full shadow-xl shadow-gold/40 object-cover transition-all duration-300 group-hover:shadow-gold/60"
                  />
                  <motion.div 
                    className="absolute -inset-1 bg-gradient-to-r from-gold/30 to-gold/10 rounded-full blur-md"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <div className="hidden sm:block">
                  <motion.span 
                    className="font-moroccan text-xl text-gold font-bold tracking-wider"
                    whileHover={{ color: "#fbbf24" }}
                  >
                    EL FASSI
                  </motion.span>
                  <div className="text-xs text-pale-beige/80 tracking-widest mt-0.5">RESTAURANT MAROCAIN</div>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Link
                    to={item.path}
                    className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      isActive(item.path)
                        ? 'bg-gold/20 text-gold shadow-lg shadow-gold/30'
                        : 'text-pale-beige/80 hover:text-gold hover:bg-gold/10'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{item.icon}</span>
                      <span>{item.name}</span>
                    </div>
                    {isActive(item.path) && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gold/20 rounded-lg"
                        initial={false}
                        transition={{ type: 'spring', damping: 25, stiffness: 400 }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/reservation'}
                className="px-6 py-2 bg-gradient-to-r from-gold to-gold/80 text-off-navy rounded-full font-bold shadow-lg hover:shadow-gold/40 transition-all duration-300"
              >
                Réserver
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 text-gold hover:bg-gold/10 rounded-lg transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gold hover:bg-gold/10 rounded-lg transition-all duration-300"
            >
              <div className="w-6 h-5 relative flex flex-col justify-center">
                <motion.span
                  animate={{ 
                    rotate: isMobileMenuOpen ? 45 : 0,
                    y: isMobileMenuOpen ? 8 : 0
                  }}
                  className="absolute w-full h-0.5 bg-gold origin-left transition-all duration-300"
                />
                <motion.span
                  animate={{ 
                    opacity: isMobileMenuOpen ? 0 : 1,
                    x: isMobileMenuOpen ? -20 : 0
                  }}
                  className="absolute w-full h-0.5 bg-gold transition-all duration-300"
                />
                <motion.span
                  animate={{ 
                    rotate: isMobileMenuOpen ? -45 : 0,
                    y: isMobileMenuOpen ? -8 : 0
                  }}
                  className="absolute w-full h-0.5 bg-gold origin-left transition-all duration-300"
                />
              </div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="lg:hidden bg-off-navy/95 backdrop-blur-xl border-t border-gold/20"
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                        isActive(item.path)
                          ? 'bg-gold/20 text-gold'
                          : 'text-pale-beige/80 hover:text-gold hover:bg-gold/10'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{item.icon}</span>
                        <span>{item.name}</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className="pt-4 border-t border-gold/20 space-y-3"
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      window.location.href = '/reservation';
                    }}
                    className="w-full px-6 py-3 bg-gradient-to-r from-gold to-gold/80 text-off-navy rounded-full font-bold shadow-lg"
                  >
                    Réserver maintenant
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16 lg:h-16"></div>
    </>
  );
};

export default NavbarModern;
