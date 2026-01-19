# Resto Maroua - Restaurant Marocain Premium

Une application web moderne et élégante pour un restaurant marocain haut de gamme, construite avec React, Vite et des animations 2D fluides.

## 🌟 Caractéristiques

- **Design Premium**: Interface élégante avec palette de couleurs marocaines (gold, pale beige, rough dark, off-navy)
- **Animations 2D Fluides**: Utilisation de Framer Motion pour des transitions douces et professionnelles
- **Responsive Design**: Optimisé pour desktop, tablet et mobile
- **Architecture Moderne**: React + Vite avec composants réutilisables
- **Navigation Intuitive**: Multi-pages avec routing React Router
- **Expérience Utilisateur**: Formulaires interactifs, galeries modales, et feedback visuel

## 🎨 Palette de Couleurs

Le site utilise exclusivement 4 couleurs principales :
- **Gold**: `#D4AF37` - Doré élégant pour les accents premium
- **Pale Beige**: `#F5E6D3` - Beige doux pour le texte principal
- **Rough Dark**: `#8B7355` - Texture pierre/argile pour les éléments secondaires
- **Off Navy**: `#3D2817` - Bleu-gris foncé pour les fonds et contrastes

## 📱 Pages

1. **Accueil** (`/`) - Hero section avec animations et call-to-action
2. **Menu** (`/menu`) - Carte interactive avec catégories et filtres
3. **À Propos** (`/about`) - Histoire et philosophie du restaurant
4. **Spécialités** (`/specialties`) - Points forts et engagements qualité
5. **Réservation** (`/reservation`) - Formulaire de réservation avec validation
6. **Galerie** (`/gallery`) - Galerie d'images avec modal viewer
7. **Contact** (`/contact`) - Informations de contact et formulaire

## 🛠️ Stack Technique

- **Frontend**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Routing**: React Router DOM 7.12.0
- **Animations**: Framer Motion 12.26.1
- **Styling**: CSS pur avec variables CSS personnalisées
- **Icons**: Emoji et SVG intégrés
- **Responsive**: Media queries CSS

## 🚀 Installation et Démarrage

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev

# Construire pour la production
npm run build

# Prévisualiser la version de production
npm run preview
```

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── Navbar-new.jsx   # Barre de navigation
│   ├── Footer.jsx       # Pied de page
│   ├── ScrollToTop.jsx  # Bouton retour en haut
│   ├── HeroSection.jsx  # Section hero réutilisable
│   └── FeatureCard.jsx  # Carte de fonctionnalité
├── pages/               # Pages de l'application
│   ├── Home-new.jsx     # Page d'accueil
│   ├── Menu-new.jsx     # Page du menu
│   ├── About.jsx        # Page à propos
│   ├── Specialties.jsx  # Page des spécialités
│   ├── Reservation.jsx  # Page de réservation
│   ├── Gallery-new.jsx  # Page galerie
│   └── Contact-new.jsx  # Page contact
├── hooks/               # Hooks personnalisés
│   └── useScrollAnimation.jsx
├── App.jsx              # Composant principal
├── index.css            # Styles globaux
└── main.jsx             # Point d'entrée
```

## 🎯 Fonctionnalités Clés

### Animations et Transitions
- Fade-in et slide-in pour tous les éléments
- Hover effects fluides sur les boutons et cartes
- Animations de scroll avec délais progressifs
- Transitions de page fluides
- Loading spinner animé

### Composants Interactifs
- Navigation avec indicateurs de page active
- Menu avec filtres par catégorie
- Formulaire de réservation avec validation
- Galerie avec modal viewer
- Newsletter subscription
- Scroll-to-top button

### Design System
- Variables CSS pour la palette de couleurs
- Classes utilitaires CSS personnalisées
- Composants réutilisables
- Pattern marocain subtil en arrière-plan
- Typographie hiérarchisée (Playfair Display + Cairo)

## 🌐 Déploiement

Le site est optimisé pour le déploiement sur :
- **Netlify**: Build statique avec `npm run build`
- **Vercel**: Build statique avec `npm run build`
- **GitHub Pages**: Build statique avec `npm run build`
- **Serveurs traditionnels**: Build statique avec `npm run build`

## 📝 Notes de Développement

- **CSS Pur**: Pas d'utilisation de Tailwind CSS, CSS personnalisé uniquement
- **Animations 2D**: Pas de Three.js ou effets 3D
- **Performance**: Optimisé pour le chargement rapide
- **Accessibilité**: Structure sémantique HTML5
- **SEO**: Meta tags et structure optimisée

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche de fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Contact

Pour toute question ou suggestion concernant Resto Maroua :
- Email: info@restomaroua.ma
- Téléphone: +212 524 XXX XXX
- Adresse: Rue Yacoub El Mansour, Médina, Marrakech, Maroc

---

**Resto Maroua** - L'excellence de la cuisine marocaine dans un cadre moderne et élégant.
