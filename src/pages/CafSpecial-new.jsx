import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import OrderModal from '../components/OrderModal';
import ProgressIndicator from '../components/ProgressIndicator';
import { useCart } from '../contexts/CartContext';

const CafSpecial = () => {
  const { cartItems, addToCart, removeFromCart, getTotalItems, getTotalPrice } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderModal, setOrderModal] = useState({ isOpen: false, item: null });

  const openOrderModal = (item) => {
    setOrderModal({ isOpen: true, item });
  };

  const closeOrderModal = () => {
    setOrderModal({ isOpen: false, item: null });
  };
  const specials = [
    {
      id: 1,
      name: 'Petit-Déjeuner Marocain',
      description: 'Assortment complet avec msemen, baghrir, miel, beurre et thé à la menthe',
      price: '120 MAD',
      image: 'breakfast',
      includes: ['Msemen', 'Baghrir', 'Miel artisanal', 'Thé à la menthe', 'Beurre fermier'],
      popular: true
    },
    {
      id: 2,
      name: 'Déjeuner d\'Affaires',
      description: 'Menu complet pour professionnels avec entrée, plat principal, dessert et boisson',
      price: '280 MAD',
      image: 'business',
      includes: ['Salade marocaine', 'Tagine au choix', 'Dessert du jour', 'Boisson', 'Café'],
      popular: false
    },
    {
      id: 3,
      name: 'Formule Familiale',
      description: 'Menu généreux pour 4 personnes avec spécialités maison et service inclus',
      price: '850 MAD',
      image: 'family',
      includes: ['6 entrées variées', '3 plats principaux', '2 desserts', 'Thé service illimité', 'Pain maison'],
      popular: true
    },
    {
      id: 4,
      name: 'Menu Dégustation',
      description: 'Découverte complète de notre cuisine avec 7 services et explications du chef',
      price: '450 MAD',
      image: 'tasting',
      includes: ['7 services', 'Accords mets-vins', 'Explications du chef', 'Menu surprise'],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-off-navy/95 via-rough-dark/90 to-off-navy/95">
      {/* Progress Indicator */}
      <ProgressIndicator />
      
      {/* Floating Cart Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsCartOpen(true)}
        className="fixed top-24 right-8 z-40 bg-gold text-off-navy p-4 rounded-full shadow-lg hover:shadow-gold/40 transition-all duration-300"
      >
        <div className="relative">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {getTotalItems() > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-off-navy text-gold text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
            >
              {getTotalItems()}
            </motion.span>
          )}
        </div>
      </motion.button>

      {/* Cart Panel */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              onClick={() => setIsCartOpen(false)}
            />
            
            {/* Cart */}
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
                      onClick={() => setIsCartOpen(false)}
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

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  {cartItems.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                        <div className="w-8 h-8 bg-gold rounded-full"></div>
                      </div>
                      <p className="text-pale-beige/70">Votre panier est vide</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cartItems.map((item, index) => (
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
                                    onClick={() => removeFromCart(index)}
                                    className="w-6 h-6 bg-gold text-off-navy rounded-full flex items-center justify-center text-sm hover:bg-rough-dark transition-colors"
                                  >
                                    -
                                  </button>
                                  <span className="text-pale-beige font-medium">{item.quantity}</span>
                                  <button
                                    onClick={() => addToCart(item)}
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
                {cartItems.length > 0 && (
                  <div className="border-t border-gold/20 p-6 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-gold">Total:</span>
                      <span className="text-2xl font-bold text-gold">{getTotalPrice()} MAD</span>
                    </div>
                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setIsCartOpen(false);
                          window.location.href = '/reservation';
                        }}
                        className="flex-1 py-3 bg-rough-dark/50 text-gold rounded-lg font-bold border border-gold/30 transition-all duration-300"
                      >
                        Continuer
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          if (window.confirm('Avez-vous terminé votre commande ?')) {
                            setIsCartOpen(false);
                            window.location.href = '/reservation';
                          }
                        }}
                        className="flex-1 py-3 bg-gold text-off-navy rounded-lg font-bold hover:bg-rough-dark transition-colors"
                      >
                        Terminer la commande
                      </motion.button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <div className="container mx-auto px-4 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h1 className="font-moroccan text-4xl md:text-5xl font-bold text-gold mb-4">
            CAF Special
          </h1>
          <p className="text-pale-beige text-lg max-w-3xl mx-auto">
            Découvrez nos formules exclusives conçues pour chaque occasion. 
            Des menus spéciaux avec des ingrédients premium et un service d'exception.
          </p>
        </motion.div>

        {/* Specials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {specials.map((special, index) => (
            <motion.div
              key={special.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ 
                y: -10,
                boxShadow: '0 25px 50px -12px rgba(212, 175, 55, 0.25)'
              }}
              className="relative bg-off-navy/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gold/20"
            >
              {/* Popular Badge */}
              {special.popular && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  className="absolute top-4 right-4 z-10"
                >
                  <span className="bg-gold text-off-navy px-3 py-1 rounded-full text-xs font-bold">
                    POPULAIRE
                  </span>
                </motion.div>
              )}

              {/* Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center">
                <div className="w-20 h-20 bg-gold/30 rounded-full flex items-center justify-center">
                  <div className="w-10 h-10 bg-gold rounded-full"></div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-moroccan text-2xl font-bold text-gold mb-2">
                      {special.name}
                    </h3>
                    <p className="text-pale-beige leading-relaxed">
                      {special.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gold">
                      {special.price}
                    </div>
                  </div>
                </div>

                {/* Includes */}
                <div className="mb-6">
                  <h4 className="text-gold font-semibold mb-3">Ce menu inclut :</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {special.includes.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gold rounded-full"></div>
                        <span className="text-pale-beige text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openOrderModal(special)}
                    className="flex-1 px-6 py-3 bg-gold text-off-navy rounded-lg font-semibold transition-all duration-300"
                  >
                    Commander
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.location.href = '/reservation'}
                    className="px-6 py-3 bg-rough-dark/50 text-gold rounded-lg font-semibold border border-gold/30 transition-all duration-300"
                  >
                    Réserver
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <div className="bg-rough-dark/30 rounded-2xl p-8 border border-gold/20">
            <h3 className="font-moroccan text-2xl font-bold text-gold mb-4">
              Service Premium Inclus
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-4 h-4 bg-gold rounded-full"></div>
                </div>
                <div>
                  <h4 className="text-gold font-semibold mb-1">Service Prioritaire</h4>
                  <p className="text-pale-beige text-sm">Service dédié et temps d'attente minimal</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-4 h-4 bg-gold rounded-full"></div>
                </div>
                <div>
                  <h4 className="text-gold font-semibold mb-1">Chef Recommandé</h4>
                  <p className="text-pale-beige text-sm">Suggestions personnalisées du chef</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-4 h-4 bg-gold rounded-full"></div>
                </div>
                <div>
                  <h4 className="text-gold font-semibold mb-1">Ambiance VIP</h4>
                  <p className="text-pale-beige text-sm">Espace exclusif et décor spécial</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Order Modal */}
      <OrderModal
        isOpen={orderModal.isOpen}
        onClose={closeOrderModal}
        item={orderModal.item}
        onConfirm={addToCart}
      />
    </div>
  );
};

export default CafSpecial;
