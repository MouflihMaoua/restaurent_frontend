import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QRScanner = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState(null);
  const [error, setError] = useState('');

  const startScanning = () => {
    setIsScanning(true);
    setError('');
    // Simulate QR code scanning
    setTimeout(() => {
      const mockData = {
        reservation: {
          name: 'Ahmed Benali',
          email: 'ahmed@example.com',
          phone: '+212 612345678',
          date: '2024-01-20',
          time: '20:00',
          guests: '4'
        },
        orders: [
          { name: 'Tagine d\'Agneau', quantity: 2, price: '280 MAD' },
          { name: 'Couscous Royal', quantity: 1, price: '250 MAD' },
          { name: 'Thé à la Menthe', quantity: 4, price: '25 MAD' }
        ],
        timestamp: new Date().toISOString(),
        total: 865
      };
      
      setScannedData(mockData);
      setIsScanning(false);
    }, 2000);
  };

  const resetScanner = () => {
    setScannedData(null);
    setError('');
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
            Scanner Code QR
          </h1>
          <p className="text-pale-beige text-lg max-w-2xl mx-auto">
            Scannez le code QR de réservation pour afficher les détails
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {!scannedData ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card p-8 text-center"
            >
              <div className="w-64 h-64 bg-gold/10 rounded-lg mx-auto mb-6 flex items-center justify-center">
                {isScanning ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-16 h-16 bg-gold rounded-full"
                  />
                ) : (
                  <div className="text-center">
                    <div className="w-32 h-32 bg-black/20 rounded mx-auto mb-2"></div>
                    <p className="text-pale-beige text-sm">Zone de scan</p>
                  </div>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startScanning}
                disabled={isScanning}
                className="px-8 py-3 bg-gold text-off-navy rounded-lg font-bold transition-all duration-300 disabled:opacity-50"
              >
                {isScanning ? 'Scan en cours...' : 'Scanner Code QR'}
              </motion.button>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-400 mt-4"
                >
                  {error}
                </motion.p>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Reservation Details */}
              <div className="card p-6">
                <h2 className="font-moroccan text-2xl font-bold text-gold mb-4">
                  Détails de Réservation
                </h2>
                <div className="grid md:grid-cols-2 gap-4 text-pale-beige">
                  <div>
                    <span className="text-gold font-semibold">Nom:</span> {scannedData.reservation.name}
                  </div>
                  <div>
                    <span className="text-gold font-semibold">Email:</span> {scannedData.reservation.email}
                  </div>
                  <div>
                    <span className="text-gold font-semibold">Téléphone:</span> {scannedData.reservation.phone}
                  </div>
                  <div>
                    <span className="text-gold font-semibold">Date:</span> {scannedData.reservation.date}
                  </div>
                  <div>
                    <span className="text-gold font-semibold">Heure:</span> {scannedData.reservation.time}
                  </div>
                  <div>
                    <span className="text-gold font-semibold">Personnes:</span> {scannedData.reservation.guests}
                  </div>
                </div>
              </div>

              {/* Ordered Items */}
              <div className="card p-6">
                <h3 className="font-moroccan text-xl font-bold text-gold mb-4">
                  Plats Commandés
                </h3>
                <div className="space-y-3">
                  {scannedData.orders.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex justify-between items-center p-3 bg-rough-dark/20 rounded-lg"
                    >
                      <div>
                        <span className="text-gold font-semibold">{item.quantity}x</span>
                        <span className="text-pale-beige ml-2">{item.name}</span>
                      </div>
                      <span className="text-gold font-bold">{item.price}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="border-t border-gold/20 mt-4 pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-gold">Total:</span>
                    <span className="text-gold">{scannedData.total} MAD</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetScanner}
                  className="px-8 py-3 bg-rough-dark text-gold rounded-lg font-semibold transition-all duration-300"
                >
                  Scanner un autre code
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QRScanner;
