import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

const OrderSummary = () => {
  const { cartItems, getTotalPrice } = useCart();
  const [reservationData, setReservationData] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    // Get reservation data from localStorage or URL params
    const storedData = localStorage.getItem('reservationData');
    if (storedData) {
      setReservationData(JSON.parse(storedData));
    }
  }, []);

  const downloadPDF = () => {
    setIsDownloading(true);
    
    // Create a simple text-based receipt for now
    const receiptContent = `
========================================
EL FASSI RESTAURANT - RÉCAPITULATIF
========================================

INFORMATIONS CLIENT
------------------
Nom: ${reservationData?.name || 'N/A'}
Email: ${reservationData?.email || 'N/A'}
Téléphone: ${reservationData?.phone || 'N/A'}

DÉTAILS RÉSERVATION
-------------------
Date: ${reservationData?.date || 'N/A'}
Heure: ${reservationData?.time || 'N/A'}
Nombre de personnes: ${reservationData?.guests || 'N/A'}
Demandes spéciales: ${reservationData?.requests || 'Aucune'}

COMMANDE
---------
${cartItems.map(item => 
  `${item.quantity}x ${item.name} - ${item.price} = ${parseInt(item.price.replace(' MAD', '')) * item.quantity} MAD`
).join('\n')}

TOTAL: ${getTotalPrice()} MAD

========================================
Merci pour votre réservation!
Email: contact@elfassi.ma
Téléphone: +212 5XX XXX XXX
========================================
    `;

    // Create blob and download
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reservation-elfassi-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    setTimeout(() => setIsDownloading(false), 1000);
  };

  const printSummary = () => {
    window.print();
  };

  if (!reservationData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-off-navy/95 via-rough-dark/90 to-off-navy/95 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mb-4 mx-auto">
            <div className="w-10 h-10 bg-gold rounded-full"></div>
          </div>
          <h2 className="text-2xl font-bold text-gold mb-2">Aucune réservation trouvée</h2>
          <p className="text-pale-beige mb-6">Veuillez d'abord effectuer une réservation</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/reservation'}
            className="px-6 py-3 bg-gold text-off-navy rounded-lg font-semibold"
          >
            Faire une réservation
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-off-navy/95 via-rough-dark/90 to-off-navy/95">
      <div className="container mx-auto px-4 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <h1 className="font-moroccan text-4xl md:text-5xl font-bold text-gold mb-4">
            Récapitulatif de Réservation
          </h1>
          <p className="text-pale-beige text-lg">
            Merci pour votre réservation! Voici le récapitulatif de votre commande.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Client Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-off-navy/50 backdrop-blur-sm rounded-2xl p-8 border border-gold/20"
          >
            <h2 className="font-moroccan text-2xl font-bold text-gold mb-6 flex items-center">
              <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center mr-3">
                <div className="w-4 h-4 bg-gold rounded-full"></div>
              </div>
              Informations Client
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-gold/10">
                <span className="text-pale-beige">Nom complet</span>
                <span className="text-gold font-semibold">{reservationData.name}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gold/10">
                <span className="text-pale-beige">Email</span>
                <span className="text-gold font-semibold">{reservationData.email}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gold/10">
                <span className="text-pale-beige">Téléphone</span>
                <span className="text-gold font-semibold">{reservationData.phone}</span>
              </div>
            </div>
          </motion.div>

          {/* Reservation Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-off-navy/50 backdrop-blur-sm rounded-2xl p-8 border border-gold/20"
          >
            <h2 className="font-moroccan text-2xl font-bold text-gold mb-6 flex items-center">
              <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center mr-3">
                <div className="w-4 h-4 bg-gold rounded-full"></div>
              </div>
              Détails Réservation
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-gold/10">
                <span className="text-pale-beige">Date</span>
                <span className="text-gold font-semibold">{reservationData.date}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gold/10">
                <span className="text-pale-beige">Heure</span>
                <span className="text-gold font-semibold">{reservationData.time}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gold/10">
                <span className="text-pale-beige">Nombre de personnes</span>
                <span className="text-gold font-semibold">{reservationData.guests}</span>
              </div>
              {reservationData.requests && (
                <div className="py-3">
                  <span className="text-pale-beige block mb-2">Demandes spéciales</span>
                  <p className="text-gold">{reservationData.requests}</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Order Summary */}
        {cartItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="max-w-4xl mx-auto mt-8 bg-off-navy/50 backdrop-blur-sm rounded-2xl p-8 border border-gold/20"
          >
            <h2 className="font-moroccan text-2xl font-bold text-gold mb-6 flex items-center">
              <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center mr-3">
                <div className="w-4 h-4 bg-gold rounded-full"></div>
              </div>
              Commande
            </h2>
            
            <div className="space-y-3 mb-6">
              {cartItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                  className="flex justify-between items-center py-3 px-4 bg-rough-dark/20 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-gold font-bold">{item.quantity}x</span>
                    <span className="text-pale-beige">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-gold font-bold">
                      {parseInt(item.price.replace(' MAD', '')) * item.quantity} MAD
                    </span>
                    <div className="text-xs text-pale-beige/70">{item.price} chacun</div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="border-t border-gold/20 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-gold">Total</span>
                <span className="text-3xl font-bold text-gold">{getTotalPrice()} MAD</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="max-w-4xl mx-auto mt-8 flex flex-col sm:flex-row gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={printSummary}
            className="flex-1 px-6 py-4 bg-rough-dark/50 text-gold rounded-lg font-semibold border border-gold/30 transition-all duration-300"
          >
            <div className="flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm6-4V7a2 2 0 012-2h4a2 2 0 012 2v4" />
              </svg>
              <span>Imprimer</span>
            </div>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={downloadPDF}
            disabled={isDownloading}
            className="flex-1 px-6 py-4 bg-gold text-off-navy rounded-lg font-semibold transition-all duration-300 disabled:opacity-50"
          >
            <div className="flex items-center justify-center space-x-2">
              {isDownloading ? (
                <>
                  <div className="w-5 h-5 border-2 border-off-navy border-t-transparent rounded-full animate-spin"></div>
                  <span>Téléchargement...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Télécharger PDF</span>
                </>
              )}
            </div>
          </motion.button>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="max-w-4xl mx-auto mt-12 text-center"
        >
          <div className="bg-rough-dark/30 rounded-2xl p-6 border border-gold/20">
            <h3 className="text-gold font-semibold mb-3">Besoin d'aide?</h3>
            <p className="text-pale-beige mb-4">
              Contactez-nous pour toute modification ou question concernant votre réservation
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm">
              <span className="text-gold">📧 contact@elfassi.ma</span>
              <span className="text-gold">📞 +212 5XX XXX XXX</span>
              <span className="text-gold">📍 Marrakech, Maroc</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderSummary;
