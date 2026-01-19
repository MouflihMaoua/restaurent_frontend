import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-off-navy border-t border-gold-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gold to-rough-dark rounded-full flex items-center justify-center">
                <span className="font-bold text-pale-beige">RM</span>
              </div>
              <span className="font-moroccan text-xl text-gold">Resto Maroua</span>
            </div>
            <p className="text-pale-beige text-sm leading-relaxed">
              Découvrez l'authentique cuisine marocaine dans une atmosphère élégante et chaleureuse.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h3 className="font-moroccan text-lg font-semibold text-gold mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              {[
                { name: 'Accueil', path: '/' },
                { name: 'Menu', path: '/menu' },
                { name: 'À Propos', path: '/about' },
                { name: 'Réservation', path: '/reservation' },
                { name: 'Galerie', path: '/gallery' },
                { name: 'Contact', path: '/contact' }
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-pale-beige hover:text-gold transition-colors duration-300 text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h3 className="font-moroccan text-lg font-semibold text-gold mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="text-pale-beige">
                <span className="text-gold">📍</span> Rue Yacoub El Mansour, Marrakech
              </li>
              <li className="text-pale-beige">
                <span className="text-gold">📞</span> +212 524 XXX XXX
              </li>
              <li className="text-pale-beige">
                <span className="text-gold">✉️</span> info@restomaroua.ma
              </li>
              <li className="text-pale-beige">
                <span className="text-gold">🕐</span> Lun-Dim: 12:00 - 23:00
              </li>
            </ul>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h3 className="font-moroccan text-lg font-semibold text-gold mb-4">
              Suivez-nous
            </h3>
            <div className="flex space-x-3 mb-6">
              {[
                { name: 'Facebook', icon: '📘' },
                { name: 'Instagram', icon: '📷' },
                { name: 'Twitter', icon: '🐦' },
                { name: 'YouTube', icon: '📺' }
              ].map((social) => (
                <motion.button
                  key={social.name}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-rough-dark-20 rounded-full flex items-center justify-center text-lg hover:bg-gold transition-colors duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
            <p className="text-pale-beige text-sm mb-4">
              Abonnez-vous à notre newsletter pour recevoir nos actualités et offres spéciales.
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-3 py-2 bg-rough-dark-20 border border-rough-dark-40 rounded text-pale-beige text-sm focus:outline-none focus:border-gold"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gold text-off-navy rounded font-semibold text-sm transition-colors duration-300"
              >
                S'abonner
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-12 pt-8 border-t border-rough-dark-20 text-center"
        >
          <p className="text-pale-beige text-sm">
            © {currentYear} Resto Maroua. Tous droits réservés. | 
            <span className="text-gold"> Cuisine marocaine authentique</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
