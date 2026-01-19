import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-off-navy/95 via-rough-dark/90 to-off-navy/95 relative overflow-hidden">
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-transparent to-gold/10"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-4 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h1
            className="font-moroccan text-4xl md:text-5xl font-bold mb-8 text-gold"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            Notre Histoire
          </motion.h1>
          
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="card p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-gold to-rough-dark rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-pale-beige">R</span>
                </div>
                <h3 className="font-moroccan text-2xl font-semibold text-gold mb-4">Tradition</h3>
                <p className="text-pale-beige leading-relaxed">
                  Depuis plus de trois générations, notre famille perpétue l'art de la cuisine marocaine authentique. 
                  Chaque plat est une célébration des saveurs et des traditions qui nous ont été transmises avec passion et respect.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <div className="card p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-rough-dark to-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-pale-beige">M</span>
                </div>
                <h3 className="font-moroccan text-2xl font-semibold text-gold mb-4">Authenticité</h3>
                <p className="text-pale-beige leading-relaxed">
                  Nous sélectionnons uniquement des ingrédients frais et locaux, respectant les recettes traditionnelles 
                  et les techniques de préparation qui font la renommée de la cuisine marocaine.
                </p>
              </div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-16"
          >
            <div className="card p-8 text-center">
              <h3 className="font-moroccan text-2xl font-semibold text-gold mb-6">Notre Philosophie</h3>
              <p className="text-pale-beige text-lg leading-relaxed mb-8">
                "La cuisine est l'art de transformer des ingrédients simples en expériences mémorables"
              </p>
              <div className="flex justify-center space-x-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gold-20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">🍽</span>
                  </div>
                  <p className="text-sm text-gold font-semibold">Qualité</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gold-20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">🌿</span>
                  </div>
                  <p className="text-sm text-gold font-semibold">Culture</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gold-20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">⭐</span>
                  </div>
                  <p className="text-sm text-gold font-semibold">Excellence</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
