import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const galleryImages = [
  {
    id: 1,
    category: 'food',
    title: 'Tagine Royal',
    image: '🍖',
    description: 'Notre tagine signature aux fruits secs'
  },
  {
    id: 2,
    category: 'food',
    title: 'Couscous aux Légumes',
    image: '🥘',
    description: 'Couscous traditionnel marocain'
  },
  {
    id: 3,
    category: 'food',
    title: 'Pastilla au Poulet',
    image: '🥧',
    description: 'Feuilleté délicat et parfumé'
  },
  {
    id: 4,
    category: 'food',
    title: 'Thé à la Menthe',
    image: '🍵',
    description: 'Cérémonie du thé marocaine'
  },
  {
    id: 5,
    category: 'restaurant',
    title: 'Salle Principale',
    image: '🏛️',
    description: 'Ambiance luxueuse et traditionnelle'
  },
  {
    id: 6,
    category: 'restaurant',
    title: 'Terrasse Panoramique',
    image: '🌅',
    description: 'Vue sur les jardins et la médina'
  },
  {
    id: 7,
    category: 'restaurant',
    title: 'Salon Privé',
    image: '🛋️',
    description: 'Espace intime pour événements'
  },
  {
    id: 8,
    category: 'restaurant',
    title: 'Bar Marocain',
    image: '🍸',
    description: 'Cocktails aux épices marocaines'
  },
  {
    id: 9,
    category: 'culture',
    title: 'Musiciens Traditionnels',
    image: '🎵',
    description: 'Musique live chaque soir'
  },
  {
    id: 10,
    category: 'culture',
    title: 'Décoration Zellige',
    image: '🎨',
    description: 'Artisanat marocain authentique'
  },
  {
    id: 11,
    category: 'culture',
    title: 'Fontaine Marocaine',
    image: '⛲',
    description: 'Fontaine traditionnelle en mosaïque'
  },
  {
    id: 12,
    category: 'culture',
    title: 'Éclairage Ambiant',
    image: '🪔',
    description: 'Lanternes en cuivre et verre coloré'
  }
];

const categories = [
  { id: 'all', name: 'Tout', icon: '🖼️' },
  { id: 'food', name: 'Cuisine', icon: '🍽️' },
  { id: 'restaurant', name: 'Restaurant', icon: '🏛️' },
  { id: 'culture', name: 'Culture', icon: '🎭' }
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-moroccan text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-morocco-red via-africa-gold to-morocco-green bg-clip-text text-transparent">
            Galerie
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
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
                  ? 'bg-africa-gold text-black shadow-lg shadow-africa-gold/50'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  y: -10, 
                  boxShadow: '0 20px 40px rgba(244, 196, 48, 0.3)' 
                }}
                onClick={() => setSelectedImage(image)}
                className="relative group cursor-pointer bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-africa-gold/50 transition-all duration-300"
              >
                <div className="aspect-square flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800">
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {image.image}
                  </span>
                </div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-4"
                >
                  <h3 className="font-moroccan text-lg font-bold text-africa-gold mb-1">
                    {image.title}
                  </h3>
                  <p className="text-gray-300 text-sm line-clamp-2">
                    {image.description}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute top-4 right-4 bg-morocco-red/80 backdrop-blur-sm rounded-full p-2"
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </motion.div>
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
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800">
                    <span className="text-8xl">{selectedImage.image}</span>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full p-2 text-white hover:bg-black/70 transition-colors duration-300"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </motion.button>
                </div>
                
                <div className="p-6">
                  <h2 className="font-moroccan text-2xl font-bold text-africa-gold mb-2">
                    {selectedImage.title}
                  </h2>
                  <p className="text-gray-300 mb-4">
                    {selectedImage.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-morocco-red/20 rounded-full text-morocco-red text-sm font-semibold">
                      {categories.find(cat => cat.id === selectedImage.category)?.name}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-2 bg-africa-gold text-black rounded-full font-semibold hover:bg-yellow-400 transition-colors duration-300"
                    >
                      Réserver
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
            <p className="text-gray-400 text-lg">Aucune image trouvée dans cette catégorie</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
