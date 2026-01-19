import { useState } from 'react';
import { motion } from 'framer-motion';

const QRGenerator = ({ reservationData, cartItems }) => {
  const [showQR, setShowQR] = useState(false);

  const generateQRData = () => {
    const data = {
      reservation: {
        name: reservationData.name,
        email: reservationData.email,
        phone: reservationData.phone,
        date: reservationData.date,
        time: reservationData.time,
        guests: reservationData.guests
      },
      orders: cartItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      timestamp: new Date().toISOString(),
      total: cartItems.reduce((total, item) => {
        const price = parseInt(item.price.replace(' MAD', ''));
        return total + (price * item.quantity);
      }, 0)
    };
    
    return btoa(JSON.stringify(data));
  };

  const sendEmailWithQR = () => {
    const qrData = generateQRData();
    const subject = `Confirmation Réservation - ${reservationData.name}`;
    const body = `
      Bonjour ${reservationData.name},
      
      Votre réservation a été confirmée!
      
      Détails de la réservation:
      - Date: ${reservationData.date}
      - Heure: ${reservationData.time}
      - Nombre de personnes: ${reservationData.guests}
      
      Commande: ${cartItems.map(item => `${item.quantity}x ${item.name}`).join(', ')}
      
      Total: ${cartItems.reduce((total, item) => {
        const price = parseInt(item.price.replace(' MAD', ''));
        return total + (price * item.quantity);
      }, 0)} MAD
      
      Code QR: ${qrData}
      
      Merci pour votre réservation!
    `;
    
    window.location.href = `mailto:${reservationData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6"
      >
        <h3 className="font-moroccan text-xl font-bold text-gold mb-4">
          Récapitulatif de votre commande
        </h3>
        
        {cartItems.length > 0 && (
          <div className="mb-6">
            <h4 className="text-gold font-semibold mb-3">Plats commandés:</h4>
            <div className="space-y-2">
              {cartItems.map((item, index) => (
                <div key={index} className="flex justify-between text-pale-beige">
                  <span>{item.quantity}x {item.name}</span>
                  <span className="text-gold font-semibold">{item.price}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gold/20 mt-3 pt-3">
              <div className="flex justify-between text-lg font-bold">
                <span className="text-gold">Total:</span>
                <span className="text-gold">
                  {cartItems.reduce((total, item) => {
                    const price = parseInt(item.price.replace(' MAD', ''));
                    return total + (price * item.quantity);
                  }, 0)} MAD
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowQR(!showQR)}
            className="flex-1 px-4 py-2 bg-gold text-off-navy rounded-lg font-semibold transition-all duration-300"
          >
            {showQR ? 'Masquer' : 'Afficher'} Code QR
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={sendEmailWithQR}
            className="flex-1 px-4 py-2 bg-rough-dark text-gold rounded-lg font-semibold transition-all duration-300"
          >
            Envoyer par Email
          </motion.button>
        </div>

        {showQR && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="mt-6 text-center"
          >
            <div className="w-48 h-48 bg-white p-4 rounded-lg mx-auto">
              <div className="w-full h-full bg-gold/10 rounded flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-black rounded mx-auto mb-2"></div>
                  <p className="text-xs text-gray-600">Code QR de réservation</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-pale-beige mt-4">
              Présentez ce code QR à votre arrivée au restaurant
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default QRGenerator;
