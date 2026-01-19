import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = [
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        specialRequests: ''
      });
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-moroccan text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-morocco-red via-africa-gold to-morocco-green bg-clip-text text-transparent">
            Réservation
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Réservez votre table pour une expérience culinaire marocaine inoubliable
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-africa-gold font-semibold mb-2">
                      Nom Complet
                    </label>
                    <motion.input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      whileFocus={{ scale: 1.02 }}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-africa-gold focus:outline-none transition-colors duration-300"
                      placeholder="Votre nom"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-africa-gold font-semibold mb-2">
                      Email
                    </label>
                    <motion.input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      whileFocus={{ scale: 1.02 }}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-africa-gold focus:outline-none transition-colors duration-300"
                      placeholder="votre@email.com"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-africa-gold font-semibold mb-2">
                      Téléphone
                    </label>
                    <motion.input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      whileFocus={{ scale: 1.02 }}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-africa-gold focus:outline-none transition-colors duration-300"
                      placeholder="+212 6XX XXX XXX"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-africa-gold font-semibold mb-2">
                      Nombre de Personnes
                    </label>
                    <motion.select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      whileFocus={{ scale: 1.02 }}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-africa-gold focus:outline-none transition-colors duration-300"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'personne' : 'personnes'}
                        </option>
                      ))}
                    </motion.select>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-africa-gold font-semibold mb-2">
                      Date
                    </label>
                    <motion.input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      whileFocus={{ scale: 1.02 }}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-africa-gold focus:outline-none transition-colors duration-300"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <label className="block text-africa-gold font-semibold mb-2">
                      Heure
                    </label>
                    <motion.select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      whileFocus={{ scale: 1.02 }}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-africa-gold focus:outline-none transition-colors duration-300"
                    >
                      <option value="">Sélectionner une heure</option>
                      {timeSlots.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </motion.select>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <label className="block text-africa-gold font-semibold mb-2">
                    Demandes Spéciales (Optionnel)
                  </label>
                  <motion.textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    rows={4}
                    whileFocus={{ scale: 1.02 }}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-africa-gold focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Allergies, célébrations spéciales, préférences..."
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="text-center"
                >
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-morocco-red to-morocco-green text-white rounded-full font-semibold hover:shadow-lg hover:shadow-africa-gold/50 transition-all duration-300"
                  >
                    Confirmer la Réservation
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-12 border border-africa-gold/30 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.6, repeat: 2 }}
                className="text-6xl mb-6"
              >
                ✅
              </motion.div>
              <h2 className="font-moroccan text-3xl font-bold text-africa-gold mb-4">
                Réservation Confirmée!
              </h2>
              <p className="text-gray-300 mb-6">
                Merci {formData.name}! Votre réservation pour {formData.guests} personne(s) le {formData.date} à {formData.time} a été confirmée.
              </p>
              <p className="text-gray-400 text-sm">
                Un email de confirmation a été envoyé à {formData.email}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700 text-center"
          >
            <div className="text-3xl mb-3">🕐</div>
            <h3 className="font-semibold text-africa-gold mb-2">Horaires</h3>
            <p className="text-gray-400 text-sm">
              Lun-Dim: 12:00 - 23:00
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700 text-center"
          >
            <div className="text-3xl mb-3">📞</div>
            <h3 className="font-semibold text-africa-gold mb-2">Contact</h3>
            <p className="text-gray-400 text-sm">
              +212 5XX XXX XXX
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700 text-center"
          >
            <div className="text-3xl mb-3">📍</div>
            <h3 className="font-semibold text-africa-gold mb-2">Adresse</h3>
            <p className="text-gray-400 text-sm">
              Marrakech, Maroc
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Reservation;
