import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const OrderModal = ({ isOpen, onClose, item, onConfirm }) => {
  const [quantity, setQuantity] = useState(1);

  const handleConfirm = () => {
    onConfirm({ ...item, quantity });
    onClose();
    setQuantity(1);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 99) {
      setQuantity(newQuantity);
    }
  };

  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 400 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div 
              className="bg-off-navy rounded-2xl shadow-2xl border border-gold/20 max-w-md w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-gold text-off-navy p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-off-navy hover:text-rough-dark transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Price Display */}
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-gold mb-2">{item.price}</div>
                  <div className="text-pale-beige text-sm">Prix unitaire</div>
                </div>

                {/* Quantity Selector */}
                <div className="mb-6">
                  <label className="block text-gold font-semibold mb-3">Quantité</label>
                  <div className="flex items-center justify-center space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="w-12 h-12 bg-rough-dark/50 text-gold rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </motion.button>
                    
                    <div className="w-20 h-12 bg-rough-dark/30 rounded-lg flex items-center justify-center">
                      <span className="text-2xl font-bold text-gold">{quantity}</span>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= 99}
                      className="w-12 h-12 bg-rough-dark/50 text-gold rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </motion.button>
                  </div>
                </div>

                {/* Total Price */}
                <div className="bg-rough-dark/20 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-pale-beige">Total</span>
                    <span className="text-2xl font-bold text-gold">
                      {quantity} × {item.price} = {
                        (() => {
                          const price = parseInt(item.price.replace(' MAD', ''));
                          return (price * quantity) + ' MAD';
                        })()
                      }
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onClose}
                    className="flex-1 px-4 py-3 bg-rough-dark/50 text-pale-beige rounded-lg font-semibold transition-all duration-300"
                  >
                    Annuler
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleConfirm}
                    className="flex-1 px-4 py-3 bg-gold text-off-navy rounded-lg font-semibold transition-all duration-300"
                  >
                    Ajouter au panier
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default OrderModal;
