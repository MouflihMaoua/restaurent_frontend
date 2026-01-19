import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QRGenerator from '../components/QRGenerator';
import { useCart } from '../contexts/CartContext';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    requests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const { cartItems, clearCart } = useCart();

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
    
    // Save reservation data to localStorage
    localStorage.setItem('reservationData', JSON.stringify(formData));
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      clearCart();
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        requests: ''
      });
      // Redirect to order summary
      window.location.href = '/order-summary';
    }, 3000);
  };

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
            Réservation
          </h1>
          <p className="text-pale-beige text-lg max-w-2xl mx-auto">
            Réservez votre table pour une expérience culinaire inoubliable
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                  >
                    <label className="block text-gold font-semibold mb-2">
                      Nom Complet
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="Votre nom"
                    />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    <label className="block text-gold font-semibold mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="votre@email.com"
                    />
                  </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    <label className="block text-gold font-semibold mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="+212 6XX XXX XXX"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    <label className="block text-gold font-semibold mb-2">
                      Nombre de Personnes
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="form-input"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'personne' : 'personnes'}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <label className="block text-gold font-semibold mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="form-input"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                  >
                    <label className="block text-gold font-semibold mb-2">
                      Heure
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="form-input"
                    >
                      <option value="">Sélectionner une heure</option>
                      {timeSlots.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="md:col-span-2"
                >
                  <label className="block text-gold font-semibold mb-2">
                    Demandes Spéciales (Optionnel)
                  </label>
                  <textarea
                    name="requests"
                    value={formData.requests}
                    onChange={handleChange}
                    rows={4}
                    className="form-input resize-none"
                    placeholder="Allergies, célébrations spéciales, préférences..."
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                  className="text-center"
                >
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="button-primary"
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
              className="max-w-md mx-auto"
            >
              <div className="card p-12 text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.6, repeat: 2 }}
                  className="w-20 h-20 bg-gradient-to-br from-gold to-rough-dark rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <span className="text-3xl">✓</span>
                </motion.div>
                <h2 className="font-moroccan text-2xl font-bold text-gold mb-4">
                  Réservation Confirmée!
                </h2>
                <p className="text-pale-beige mb-2">
                  Merci {formData.name}! Votre réservation pour {formData.guests} personne(s) le {formData.date} à {formData.time} a été confirmée.
                </p>
                <p className="text-sm text-pale-beige">
                  Un email de confirmation a été envoyé à {formData.email}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* QR Generator and Order Summary */}
        {isSubmitted && cartItems.length > 0 && (
          <QRGenerator reservationData={formData} cartItems={cartItems} />
        )}

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="card p-6 text-center"
          >
            <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mb-3 mx-auto">
              <div className="w-6 h-6 bg-gold rounded-full"></div>
            </div>
            <h3 className="font-semibold text-gold mb-2">Horaires</h3>
            <p className="text-pale-beige text-sm">
              Lun-Dim: 12:00 - 23:00
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="card p-6 text-center"
          >
            <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mb-3 mx-auto">
              <div className="w-6 h-6 bg-gold rounded-full"></div>
            </div>
            <h3 className="font-semibold text-gold mb-2">Téléphone</h3>
            <p className="text-pale-beige text-sm">
              +212 5XX XXX XXX
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="card p-6 text-center"
          >
            <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mb-3 mx-auto">
              <div className="w-6 h-6 bg-gold rounded-full"></div>
            </div>
            <h3 className="font-semibold text-gold mb-2">Adresse</h3>
            <p className="text-pale-beige text-sm">
              Médina, Marrakech
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Reservation;
