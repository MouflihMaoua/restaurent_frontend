import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'HOME', path: '/' },
    { name: 'MENU', path: '/menu' },
    { name: 'CAF SPECIAL', path: '/caf-special' },
    { name: 'ABOUT', path: '/about' },
    { name: 'RESERVATION', path: '/reservation' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 bg-off-navy/90 backdrop-blur-xl border-b border-gold/20 shadow-lg"
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-4"
            >
              <div className="relative">
                <img 
                  src={logo} 
                  alt="EL FASSI Restaurant" 
                  className="w-12 h-12 rounded-full shadow-lg shadow-gold/30 object-cover"
                />
                <div className="absolute -inset-1 bg-gold/20 rounded-full blur-md"></div>
              </div>
              <div>
                <span className="font-moroccan text-2xl text-gold font-bold tracking-wide">EL FASSI</span>
                <div className="text-xs text-pale-beige/70 tracking-widest">RESTAURANT</div>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="relative"
                >
                  <Link
                    to={item.path}
                    className={`relative px-6 py-3 text-sm font-medium transition-all duration-300 rounded-full ${
                      location.pathname === item.path
                        ? 'text-gold bg-gold/10 border border-gold/30'
                        : 'text-pale-beige/80 hover:text-gold hover:bg-gold/5'
                    }`}
                  >
                    <span className="relative z-10">{item.name}</span>
                    {location.pathname === item.path && (
                      <motion.div
                        layoutId="navUnderline"
                        className="absolute inset-0 bg-gold/10 rounded-full border border-gold/30"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* CTA Button Desktop */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden lg:block"
            >
              <Link
                to="/reservation"
                className="px-6 py-3 bg-gradient-to-r from-gold to-rough-dark text-pale-beige rounded-full font-semibold text-sm shadow-lg hover:shadow-gold/40 transition-all duration-300 hover:scale-105"
              >
                RESERVE NOW
              </Link>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="lg:hidden text-pale-beige hover:text-gold transition-colors duration-300 p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden fixed top-20 left-0 right-0 z-40 bg-off-navy/95 backdrop-blur-xl border-b border-gold/20 shadow-2xl"
        >
          <div className="container mx-auto px-4 py-6 space-y-2">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
              >
                <Link
                  to={item.path}
                  className={`block px-4 py-3 text-lg font-medium transition-all duration-300 rounded-lg ${
                    location.pathname === item.path
                      ? 'text-gold bg-gold/10 border-l-4 border-gold'
                      : 'text-pale-beige/80 hover:text-gold hover:bg-gold/5'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.3 }}
              className="pt-4 mt-4 border-t border-gold/20"
            >
              <Link
                to="/reservation"
                className="block w-full px-4 py-3 bg-gradient-to-r from-gold to-rough-dark text-pale-beige rounded-lg font-semibold text-center shadow-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                RESERVE NOW
              </Link>
            </motion.div>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Navbar;
