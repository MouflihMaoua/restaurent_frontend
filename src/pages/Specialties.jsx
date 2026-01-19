import { motion } from 'framer-motion';
import FeatureCard from '../components/FeatureCard';
import HeroSection from '../components/HeroSection';

const Specialties = () => {
  const specialties = [
    {
      icon: '🍽️',
      title: 'Cuisine Authentique',
      description: 'Recettes traditionnelles transmises de génération en génération, utilisant des ingrédients locaux et des épices rares.'
    },
    {
      icon: '🌿',
      title: 'Ingrédients Frais',
      description: 'Sélection quotidienne des meilleurs produits du marché marocain pour garantir qualité et fraîcheur.'
    },
    {
      icon: '🎭',
      title: 'Ambiance Culturelle',
      description: 'Décoration inspirée de l\'artisanat marocain avec musique live et spectacles traditionnels.'
    },
    {
      icon: '⭐',
      title: 'Service Premium',
      description: 'Équipe professionnelle dédiée à offrir une expérience culinaire inoubliable dans un cadre raffiné.'
    },
    {
      icon: '🍷',
      title: 'Vins Sélectionnés',
      description: 'Carte de vins soigneusement choisie pour accompagner parfaitement nos plats marocains.'
    },
    {
      icon: '🏆',
      title: 'Excellence Reconnue',
      description: 'Multiples récompenses culinaires et reconnaissance internationale pour notre cuisine exceptionnelle.'
    }
  ];

  return (
    <div>
      <HeroSection
        title="Nos Spécialités"
        subtitle="Découvrez ce qui fait de Resto Maroua une destination culinaire unique"
      />
      
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="font-moroccan text-3xl md:text-4xl font-bold text-gold mb-6">
            L\'Art de la Cuisine Marocaine
          </h2>
          <p className="text-pale-beige text-lg max-w-3xl mx-auto">
            Chaque plat que nous servons est une célébration de la richesse culinaire marocaine, 
            préparé avec passion et respect des traditions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialties.map((specialty, index) => (
            <FeatureCard
              key={specialty.title}
              icon={specialty.icon}
              title={specialty.title}
              description={specialty.description}
              delay={index * 0.1}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-20"
        >
          <div className="card p-12 text-center">
            <h3 className="font-moroccan text-2xl font-bold text-gold mb-6">
              Notre Engagement Qualité
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">👨‍🍳</span>
                </div>
                <h4 className="font-semibold text-gold mb-2">Chefs Experts</h4>
                <p className="text-pale-beige text-sm">
                  Maîtres de la cuisine marocaine avec plus de 20 ans d'expérience
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌍</span>
                </div>
                <h4 className="font-semibold text-gold mb-2">Produits Locaux</h4>
                <p className="text-pale-beige text-sm">
                  Partenariat avec les meilleurs producteurs locaux du Maroc
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💎</span>
                </div>
                <h4 className="font-semibold text-gold mb-2">Qualité Premium</h4>
                <p className="text-pale-beige text-sm">
                  Standards d'excellence pour chaque plat servi
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Specialties;
