import { motion } from 'framer-motion';

const HeroArches = () => {
  return (
    <>
      {/* Left Arch */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute left-0 top-0 w-1/3 h-full pointer-events-none"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 400 800"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="leftArchGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#3D2817', stopOpacity: 1 }} />
              <stop offset="70%" style={{ stopColor: '#3D2817', stopOpacity: 0.8 }} />
              <stop offset="100%" style={{ stopColor: '#3D2817', stopOpacity: 0 }} />
            </linearGradient>
            <pattern id="moroccanPattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="2" fill="#D4AF37" opacity="0.3" />
              <path d="M10,30 L30,10 L50,30 L30,50 Z" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.2" />
            </pattern>
          </defs>
          <path
            d="M0,0 Q200,100 400,0 L400,800 Q200,700 0,800 Z"
            fill="url(#leftArchGradient)"
          />
          <path
            d="M0,0 Q200,100 400,0 L400,800 Q200,700 0,800 Z"
            fill="url(#moroccanPattern)"
            opacity="0.4"
          />
        </svg>
      </motion.div>

      {/* Right Arch */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute right-0 top-0 w-1/3 h-full pointer-events-none"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 400 800"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="rightArchGradient" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#3D2817', stopOpacity: 1 }} />
              <stop offset="70%" style={{ stopColor: '#3D2817', stopOpacity: 0.8 }} />
              <stop offset="100%" style={{ stopColor: '#3D2817', stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path
            d="M400,0 Q200,100 0,0 L0,800 Q200,700 400,800 Z"
            fill="url(#rightArchGradient)"
          />
          <path
            d="M400,0 Q200,100 0,0 L0,800 Q200,700 400,800 Z"
            fill="url(#moroccanPattern)"
            opacity="0.4"
          />
        </svg>
      </motion.div>

      {/* Top Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.8, duration: 1.5, ease: 'easeOut' }}
        className="absolute top-32 left-1/2 transform -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-gold to-transparent"
      />

      {/* Bottom Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 1.5, ease: 'easeOut' }}
        className="absolute bottom-32 left-1/2 transform -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-gold to-transparent"
      />
    </>
  );
};

export default HeroArches;
