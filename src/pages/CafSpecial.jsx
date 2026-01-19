import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const matchData = {
  nextMatch: {
    team1: 'Maroc',
    team2: 'Sénégal',
    date: '25 Janvier 2025',
    time: '20:00',
    stadium: 'Stade de Marrakech'
  },
  standings: [
    { position: 1, team: 'Maroc', played: 2, won: 2, drawn: 0, lost: 0, points: 6 },
    { position: 2, team: 'Sénégal', played: 2, won: 1, drawn: 1, lost: 0, points: 4 },
    { position: 3, team: 'Égypte', played: 2, won: 0, drawn: 1, lost: 1, points: 1 },
    { position: 4, team: 'Ghana', played: 2, won: 0, drawn: 0, lost: 2, points: 0 }
  ]
};

const cafSpecialMenu = [
  {
    id: 1,
    name: 'Victoire Tagine',
    description: 'Tagine spécial célébrant les victoires de l\'équipe nationale',
    price: '320 MAD',
    image: '🏆',
    special: true
  },
  {
    id: 2,
    name: 'Couscous Champion',
    description: 'Couscous royal aux couleurs du drapeau marocain',
    price: '350 MAD',
    image: '🇲🇦',
    special: true
  },
  {
    id: 3,
    name: 'Pastilla des Étoiles',
    description: 'Pastilla garnie d\'ingrédients prestigieux comme nos joueurs',
    price: '380 MAD',
    image: '⭐',
    special: true
  },
  {
    id: 4,
    name: 'Harira du Supporter',
    description: 'Soupe réconfortante pour les soirées de match',
    price: '75 MAD',
    image: '🍲',
    special: false
  },
  {
    id: 5,
    name: 'Thé des Lions',
    description: 'Thé à la menthe servi dans des verres aux couleurs du Maroc',
    price: '35 MAD',
    image: '🦁',
    special: false
  },
  {
    id: 6,
    name: 'Cocktail CAF 2025',
    description: 'Boisson rafraîchissante aux couleurs du tournoi',
    price: '85 MAD',
    image: '🥤',
    special: false
  }
];

const CafSpecial = () => {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calculateTimeLeft = () => {
      const matchDate = new Date('2025-01-25T20:00:00');
      const now = new Date();
      const difference = matchDate - now;

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    setTimeLeft(calculateTimeLeft());
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-morocco-green via-gray-900 to-morocco-red py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-moroccan text-5xl md:text-6xl font-bold mb-4 text-white">
            CAF Spécial 2025
          </h1>
          <p className="text-africa-gold text-lg max-w-2xl mx-auto">
            Célébrez la Coupe d'Afrique des Nations avec notre menu spécial et l'ambiance des matchs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-africa-gold/30"
          >
            <h2 className="font-moroccan text-2xl font-bold text-africa-gold mb-4">
              Prochain Match
            </h2>
            <div className="text-center">
              <div className="flex justify-center items-center space-x-4 mb-4">
                <div className="text-center">
                  <div className="text-3xl mb-2">🇲🇦</div>
                  <p className="font-bold">Maroc</p>
                </div>
                <div className="text-2xl font-bold text-africa-gold">VS</div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🇸🇳</div>
                  <p className="font-bold">Sénégal</p>
                </div>
              </div>
              <p className="text-gray-300">{matchData.nextMatch.date}</p>
              <p className="text-africa-gold font-semibold">{matchData.nextMatch.time}</p>
              <p className="text-gray-400 text-sm">{matchData.nextMatch.stadium}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-africa-gold/30"
          >
            <h2 className="font-moroccan text-2xl font-bold text-africa-gold mb-4 text-center">
              Compte à Rebours
            </h2>
            <div className="grid grid-cols-4 gap-2 text-center">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <motion.div
                  key={unit}
                  whileHover={{ scale: 1.1 }}
                  className="bg-morocco-red/20 rounded-lg p-2"
                >
                  <div className="text-2xl font-bold text-africa-gold">
                    {value.toString().padStart(2, '0')}
                  </div>
                  <div className="text-xs text-gray-400">
                    {unit === 'days' ? 'Jours' : unit === 'hours' ? 'Heures' : unit === 'minutes' ? 'Min' : 'Sec'}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-africa-gold/30"
          >
            <h2 className="font-moroccan text-2xl font-bold text-africa-gold mb-4">
              Classement Groupe A
            </h2>
            <div className="space-y-2">
              {matchData.standings.map((team) => (
                <motion.div
                  key={team.team}
                  whileHover={{ scale: 1.02 }}
                  className={`flex items-center justify-between p-2 rounded ${
                    team.team === 'Maroc' ? 'bg-morocco-red/20' : 'bg-gray-700/30'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-africa-gold">{team.position}.</span>
                    <span className={team.team === 'Maroc' ? 'font-bold' : ''}>
                      {team.team}
                    </span>
                  </div>
                  <span className="text-africa-gold font-bold">{team.points} pts</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="font-moroccan text-3xl font-bold text-center text-white mb-8">
            Menu Spécial CAF
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cafSpecialMenu.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  y: -10, 
                  boxShadow: '0 20px 40px rgba(244, 196, 48, 0.3)' 
                }}
                className="relative bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-africa-gold/50 transition-all duration-300"
              >
                {item.special && (
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    className="absolute top-4 right-4 z-10"
                  >
                    <span className="px-3 py-1 bg-africa-gold text-black text-xs font-bold rounded-full">
                      SPÉCIAL
                    </span>
                  </motion.div>
                )}
                
                <div className="p-6">
                  <div className="text-center mb-4">
                    <span className="text-5xl">{item.image}</span>
                  </div>
                  
                  <h3 className="font-moroccan text-xl font-bold text-africa-gold mb-2 text-center">
                    {item.name}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-4 text-center">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-white">
                      {item.price}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-morocco-red text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors duration-300"
                    >
                      Commander
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center"
        >
          <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-8 border border-africa-gold/30">
            <h3 className="font-moroccan text-2xl font-bold text-africa-gold mb-4">
              Ambiance de Match
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Profitez de tous les matchs de la CAF 2025 sur nos grands écrans avec une atmosphère exceptionnelle
            </p>
            <div className="flex justify-center space-x-8 text-4xl">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                📺
              </motion.span>
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
              >
                🎉
              </motion.span>
              <motion.span
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ⚽
              </motion.span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CafSpecial;
