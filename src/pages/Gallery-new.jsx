import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const galleryImages = [
  {
    id: 1,
    category: 'food',
    title: 'Tagine Royal',
    description: 'Notre tagine signature aux fruits secs',
  },
  {
    id: 2,
    category: 'food',
    title: 'Couscous aux Légumes',
    description: 'Couscous traditionnel marocain',
  },
  {
    id: 3,
    category: 'food',
    title: 'Pastilla au Poulet',
    description: 'Feuilleté délicat et parfumé',
  },
  {
    id: 4,
    category: 'food',
    title: 'Thé à la Menthe',
    description: 'Cérémonie du thé marocaine',
  },
  {
    id: 5,
    category: 'restaurant',
    title: 'Salle Principale',
    description: 'Ambiance luxueuse et traditionnelle',
  },
  {
    id: 6,
    category: 'restaurant',
    title: 'Terrasse Panoramique',
    description: 'Vue sur les jardins et la médina',
  },
  {
    id: 7,
    category: 'restaurant',
    title: 'Salon Privé',
    description: 'Espace intime pour événements',
  },
  {
    id: 8,
    category: 'culture',
    title: 'Musiciens Traditionnels',
    description: 'Musique live chaque soir',
  },
  {
    id: 9,
    category: 'culture',
    title: 'Décoration Zellige',
    description: 'Artisanat marocain authentique'
  }
];

const categories = [
  { id: 'all', name: 'Tout' },
  { id: 'food', name: 'Cuisine' },
  { id: 'restaurant', name: 'Restaurant' },
  { id: 'culture', name: 'Culture' }
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-off-navy/90 via-rough-dark/85 to-off-navy/90">
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <h1 className="font-moroccan text-4xl md:text-5xl font-bold text-gold mb-4">
            Galerie
          </h1>
          <p className="text-pale-beige text-lg max-w-2xl mx-auto">
            Découvrez l'ambiance luxueuse et les délices culinaires de Resto Maroua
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
                  : 'bg-rough-dark-20 text-pale-beige hover:bg-gold hover:text-off-navy'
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
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  y: -10, 
                  boxShadow: '0 20px 25px -5px rgba(212, 175, 55, 0.15), 0 10px 10px -5px rgba(212, 175, 55, 0.1)' 
                }}
                onClick={() => setSelectedImage(image)}
                className="card p-6 text-center cursor-pointer"
              >
                <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mb-4">
                  <div className="w-10 h-10 bg-gold rounded-full"></div>
                </div>
                <h3 className="font-moroccan text-xl font-semibold text-gold mb-3">
                  {image.title}
                </h3>
                <p className="text-pale-beige text-sm leading-relaxed">
                  {image.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-off-navy/90 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="card p-8 max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center">
                  <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center mb-6">
                    <div className="w-12 h-12 bg-gold rounded-full"></div>
                  </div>
                  <h2 className="font-moroccan text-2xl font-bold text-gold mb-4">
                    {selectedImage.title}
                  </h2>
                  <p className="text-pale-beige mb-6">
                    {selectedImage.description}
                  </p>
                  <div className="flex justify-center space-x-4">
                    <span className="px-3 py-1 bg-gold-20 rounded-full text-gold text-sm font-semibold">
                      {categories.find(cat => cat.id === selectedImage.category)?.name}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedImage(null)}
                      className="px-6 py-2 bg-gold text-off-navy rounded-full font-semibold transition-all duration-300"
                    >
                      Fermer
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {filteredImages.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-pale-beige text-lg">
              Aucune image trouvée dans cette catégorie
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
