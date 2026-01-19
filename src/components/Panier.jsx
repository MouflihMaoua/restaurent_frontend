import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const Panier = ({ isOpen, onClose, items, onRemove, onIncrease, onCheckout }) => {
  const getTotalPrice = () => {
    return items.reduce((total, item) => {
      const price = parseInt(item.price.replace(' MAD', ''));
      return total + (price * item.quantity);
    }, 0);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop flou */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          
          {/* Carte flottante */}
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-96 bg-off-navy shadow-2xl z-50 overflow-hidden"
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="bg-gold text-off-navy p-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Votre Panier</h2>
                  <button
                    onClick={onClose}
                    className="text-off-navy hover:text-rough-dark transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="mt-2 text-sm font-medium">
                  {getTotalItems()} article{getTotalItems() > 1 ? 's' : ''}
                </div>
              </div>

              {/* Contenu */}
              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <div className="w-8 h-8 bg-gold rounded-full"></div>
                    </div>
                    <p className="text-pale-beige/70">Votre panier est vide</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-rough-dark/20 rounded-lg p-4"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gold">{item.name}</h3>
                            <p className="text-sm text-pale-beige/70 mb-2">{item.description}</p>
                            <div className="flex items-center space-x-3">
                              <span className="text-gold font-bold">{item.price}</span>
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => onRemove(index)}
                                  className="w-6 h-6 bg-gold text-off-navy rounded-full flex items-center justify-center text-sm hover:bg-rough-dark transition-colors"
                                >
                                  -
                                </button>
                                <span className="text-pale-beige font-medium">{item.quantity}</span>
                                <button
                                  onClick={() => onIncrease(index)}
                                  className="w-6 h-6 bg-gold text-off-navy rounded-full flex items-center justify-center text-sm hover:bg-rough-dark transition-colors"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="ml-4 w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                            <div className="w-5 h-5 bg-gold rounded-full"></div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t border-gold/20 p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-bold text-gold">Total:</span>
                    <span className="text-2xl font-bold text-gold">{getTotalPrice()} MAD</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onCheckout}
                    className="w-full py-3 bg-gold text-off-navy rounded-lg font-bold hover:bg-rough-dark transition-colors"
                  >
                    Procéder à la réservation
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Panier;
