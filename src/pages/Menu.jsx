import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OrderModal from '../components/OrderModal';
import ProgressIndicator from '../components/ProgressIndicator';

const menuData = {
  plats: [
    {
      id: 1,
      name: 'Tagine d\'Agneau',
      description: 'Agneau tendre mijoté avec pruneaux, amandes et épices marocaines',
      price: '280 MAD',
      category: 'plats'
    },
    {
      id: 2,
      name: 'Couscous Royal',
      description: 'Semoule fine avec agneau, poulet, légumes et bouillon parfumé',
      price: '250 MAD',
      category: 'plats'
    },
    {
      id: 3,
      name: 'Pastilla au Poulet',
      description: 'Feuilleté délicat avec poulet, amandes et cannelle',
      price: '220 MAD',
      category: 'plats'
    },
    {
      id: 4,
      name: 'Harira',
      description: 'Soupe traditionnelle aux lentilles, pois chiches et épices',
      price: '65 MAD',
      category: 'plats'
    }
  ],
  desserts: [
    {
      id: 5,
      name: 'Cornes de Gazelle',
      description: 'Pâtisserie fine aux amandes et fleur d\'oranger',
      price: '45 MAD',
      category: 'desserts'
    },
    {
      id: 6,
      name: 'Gâteau aux Dattes',
      description: 'Moelleux aux dattes et noix avec sirop de miel',
      price: '55 MAD',
      category: 'desserts'
    }
  ],
  boissons: [
    {
      id: 7,
      name: 'Thé à la Menthe',
      description: 'Thé vert sucré à la menthe fraîche, servi traditionnellement',
      price: '25 MAD',
      category: 'boissons'
    },
    {
      id: 8,
      name: 'Jus d\'Orange Frais',
      description: 'Jus pressé maison avec oranges marocaines',
      price: '30 MAD',
      category: 'boissons'
    }
  ]
};

const categories = [
  { id: 'all', name: 'Tout' },
  { id: 'plats', name: 'Plats Principaux' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'boissons', name: 'Boissons' }
];

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderModal, setOrderModal] = useState({ isOpen: false, item: null });

  const openOrderModal = (item) => {
    setOrderModal({ isOpen: true, item });
  };

  const closeOrderModal = () => {
    setOrderModal({ isOpen: false, item: null });
  };

  const addToCart = (itemWithQuantity) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(cartItem => cartItem.id === itemWithQuantity.id);
      if (existingItem) {
        return prevItems.map(cartItem =>
          cartItem.id === itemWithQuantity.id
            ? { ...cartItem, quantity: cartItem.quantity + itemWithQuantity.quantity }
            : cartItem
        );
      }
      return [...prevItems, itemWithQuantity];
    });
  };

  const removeFromCart = (index) => {
    setCartItems(prevItems => {
      const newItems = [...prevItems];
      if (newItems[index].quantity > 1) {
        newItems[index].quantity -= 1;
      } else {
        newItems.splice(index, 1);
      }
      return newItems;
    });
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const filteredItems = selectedCategory === 'all' 
    ? [...menuData.plats, ...menuData.desserts, ...menuData.boissons]
    : menuData[selectedCategory] || [];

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
                                    onClick={() => {
                                      setCartItems(prevItems => {
                                        const newItems = [...prevItems];
                                        newItems[index].quantity += 1;
                                        return newItems;
                                      });
                                    }}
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
                      <span className="text-2xl font-bold text-gold">
                        {cartItems.reduce((total, item) => {
                          const price = parseInt(item.price.replace(' MAD', ''));
                          return total + (price * item.quantity);
                        }, 0)} MAD
                      </span>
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
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <h1 className="font-moroccan text-4xl md:text-5xl font-bold text-gold">
            Notre Menu
          </h1>
          <p className="text-pale-beige text-lg max-w-2xl mx-auto">
            Une expérience culinaire authentique célébrant les saveurs du Maroc
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gold text-off-navy'
                  : 'bg-rough-dark/20 text-pale-beige hover:bg-gold hover:text-off-navy'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  y: -8, 
                  boxShadow: '0 20px 25px -5px rgba(212, 175, 55, 0.15), 0 10px 10px -5px rgba(212, 175, 55, 0.1)' 
                }}
                className="card p-6 text-center"
              >
                <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mb-4">
                  <div className="w-8 h-8 bg-gold rounded-full"></div>
                </div>
                <h3 className="font-moroccan text-xl font-semibold text-gold mb-3">
                  {item.name}
                </h3>
                <p className="text-pale-beige text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gold">
                    {item.price}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => openOrderModal(item)}
                    className="px-4 py-2 bg-gold text-off-navy rounded-lg text-sm font-semibold transition-all duration-300"
                  >
                    Commander
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-pale-beige text-lg">
              Aucun plat trouvé dans cette catégorie
            </p>
          </motion.div>
        )}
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

export default Menu;
