# SimuBanque - Banque en Ligne Simulée

Une application web pédagogique simulant les fonctionnalités majeures d'une banque en ligne, développée en HTML5, CSS3 et JavaScript.

## 🎯 Objectifs du Projet

- Fournir une interface utilisateur réaliste et responsive pour les opérations bancaires courantes
- Démontrer les concepts de frontend web (HTML, CSS, JavaScript)
- Simuler les opérations bancaires côté client sans backend de production
- Être déployable statiquement (GitHub Pages, Vercel, etc.)
- Respecter les bonnes pratiques d'accessibilité et d'UX

## ✨ Fonctionnalités

### Authentification
- ✅ Inscription avec validation
- ✅ Connexion / Déconnexion
- ✅ Gestion de session (localStorage)
- ✅ Authentification à 2 facteurs simulée (OTP fictif)

### Gestion des Comptes
- ✅ Consultation du dashboard avec solde total
- ✅ Visualisation de plusieurs comptes
- ✅ Création de nouveaux comptes
- ✅ Affichage des statistiques par compte
- ✅ Gestion du statut des comptes (actif/inactif)

### Transactions
- ✅ Virements entre comptes
- ✅ Dépôts simulés
- ✅ Retraits simulés
- ✅ Paiements fictifs
- ✅ Historique détaillé des transactions
- ✅ Filtrage par type, date, montant
- ✅ Recherche dans les descriptions
- ✅ Export en CSV

### Cartes Bancaires
- ✅ Affichage des cartes associées aux comptes
- ✅ Blocage/Déblocage de cartes
- ✅ Gestion des limites quotidiennes et mensuelles
- ✅ Simulation de transactions par carte

### Paramètres et Profil
- ✅ Consultation du profil utilisateur
- ✅ Gestion des préférences (langue, notifications)
- ✅ Activation/Désactivation 2FA
- ✅ Déconnexion sécurisée

### Interface Utilisateur
- ✅ Design responsive (desktop, tablet, mobile)
- ✅ Notifications toast
- ✅ Navigation intuitive
- ✅ Accessibilité WCAG niveau AA
- ✅ Animations fluides

## 🚀 Démarrage Rapide

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Aucune installation serveur requise

### Installation

1. **Cloner le projet**
```bash
git clone https://github.com/yourusername/simubanque.git
cd simubanque
```

2. **Ouvrir l'application**
   - Double-cliquez sur `index.html`
   - Ou servez le dossier avec un serveur local :
   ```bash
   # Avec Python 3
   python -m http.server 8000
   
   # Avec Node.js
   npx http-server
   ```

3. **Se connecter**
   - Email: `demo@test.com`
   - Mot de passe: `password123`

## 📁 Structure du Projet

```
SimuBanque/
├── index.html                 # Page HTML principale
├── assets/
│   ├── css/
│   │   ├── styles.css        # Styles principaux
│   │   └── responsive.css    # Styles responsive
│   └── js/
│       ├── app.js            # Application principale
│       └── modules/
│           ├── storage.js    # Gestion du localStorage
│           ├── auth.js       # Authentification
│           ├── accounts.js   # Gestion des comptes
│           ├── transactions.js # Gestion des transactions
│           ├── cards.js      # Gestion des cartes
│           ├── notifications.js # Système de notifications
│           └── ui.js         # Gestion de l'interface
└── README.md                 # Ce fichier
```

## 🔧 Architecture

### Modules JavaScript

**storage.js**
- Gestion complète du localStorage
- CRUD pour utilisateurs, comptes, transactions, cartes
- Génération d'IDs uniques
- Hachage simple de mots de passe (démo uniquement)
- Données de démonstration pré-chargées

**auth.js**
- Inscription et validation
- Connexion/Déconnexion
- Gestion de la session utilisateur
- Génération et vérification d'OTP
- Gestion des paramètres utilisateur

**accounts.js**
- Consultation des comptes
- Opérations : dépôts, retraits, virements
- Gestion des statuts de compte
- Calcul des statistiques
- Formatage des devises

**transactions.js**
- Récupération avec filtrage avancé
- Recherche par description
- Pagination
- Statistiques par type et par mois
- Export CSV

**cards.js**
- Gestion des cartes bancaires
- Blocage/Déblocage
- Gestion des limites
- Simulation de transactions

**notifications.js**
- Système de toasts
- Types : succès, erreur, info, warning
- Confirmations modales
- Gestion automatique

**ui.js**
- Rendu des pages
- Gestion des événements utilisateur
- Navigation et routing
- Évasion HTML (sécurité)

**app.js**
- Point d'entrée principal
- Routage et navigation
- Gestion du cycle de vie de l'application

## 💾 Stockage de Données

Les données sont stockées dans `localStorage` du navigateur :
- `simubanque_users` : Liste des utilisateurs
- `simubanque_current_user` : Utilisateur connecté
- `simubanque_accounts_[userId]` : Comptes par utilisateur
- `simubanque_transactions_[accountId]` : Transactions par compte
- `simubanque_cards_[accountId]` : Cartes par compte

**Note** : Les données sont locales au navigateur et à l'appareil. Le changement de navigateur ou l'effacement du cache perdra les données.

## 👥 Comptes de Démonstration

### Compte par défaut
- **Email** : demo@test.com
- **Mot de passe** : password123
- **Nom** : Jean Dupont
- **Comptes** : Compte Courant (2 500 €), Compte Épargne (5 000 €)

### Créer votre compte
Utilisez le formulaire d'inscription pour créer de nouveaux comptes de test.

## 🎨 Thème et Personnalisation

### Couleurs (CSS variables)
- Primaire: `#007bff` (Bleu)
- Succès: `#28a745` (Vert)
- Danger: `#dc3545` (Rouge)
- Warning: `#ffc107` (Jaune)

Modifiez les variables dans `styles.css` pour changer le thème.

## ♿ Accessibilité

L'application respecte les normes WCAG AA :
- Navigation au clavier complète
- Labels pour tous les formulaires
- Contrastes suffisants
- Textes alternatifs pour les icônes
- Support des lecteurs d'écran
- Préférence pour les animations réduites

## 📱 Responsive Design

- **Desktop** : Disposition 2 colonnes (sidebar + contenu)
- **Tablette** (768px) : Sidebar cachée, menu mobile
- **Mobile** (480px) : Interface mobile-first, menus adaptatifs
- **Extra petit** (320px) : Optimisé pour petits écrans

## 🔒 Sécurité

**⚠️ ATTENTION** : Cette application est pédagogique et de démonstration.

- ❌ N'utilisez JAMAIS avec des données réelles bancaires
- ❌ Les mots de passe ne sont PAS réellement sécurisés
- ❌ Les données ne sont pas chiffrées
- ❌ Pas de connexion à de vrais systèmes bancaires

Pour une utilisation en production, vous auriez besoin :
- HTTPS obligatoire
- Backend sécurisé
- Authentification OAuth/JWT
- Chiffrement des données
- Audit de sécurité

## 🧪 Test

### Scénarios de Test Principaux

1. **Inscription et Connexion**
   - Créer un compte
   - Se connecter avec les credentials
   - Vérifier les validations

2. **Gestion des Comptes**
   - Consulter le dashboard
   - Voir les soldes
   - Créer un nouveau compte

3. **Transactions**
   - Effectuer un dépôt
   - Effectuer un retrait
   - Faire un virement entre comptes
   - Filtrer les transactions
   - Exporter en CSV

4. **Cartes**
   - Afficher les cartes
   - Bloquer/Débloquer une carte
   - Simuler une dépense

5. **Paramètres**
   - Modifier les préférences
   - Activer 2FA
   - Se déconnecter

## 📦 Dépendances

**Aucune dépendance externe** - Pure JavaScript vanilla !

La projet utilise uniquement :
- HTML5 natif
- CSS3 natif
- JavaScript ES6+ natif
- APIs natives du navigateur (localStorage, fetch)

## 🚀 Déploiement

### GitHub Pages

```bash
# Pousser le code vers GitHub
git push origin main

# Aller dans Settings > Pages
# Sélectionner la branche "main" comme source
# L'app sera disponible sur https://yourusername.github.io/simubanque
```

### Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel
```

### Autres plateformes

L'application peut être déployée sur :
- Netlify
- Firebase Hosting
- Heroku (static site buildpack)
- Tout serveur web statique

## 📈 Évolutions Futures

Fonctionnalités potentielles à ajouter :

- [ ] Graphiques d'évolution du solde (Chart.js)
- [ ] Mode sombre complet
- [ ] Multi-langue (i18n)
- [ ] Notifications par email (simulation)
- [ ] Planification des paiements
- [ ] Budgets et catégories
- [ ] Connexion à une API simulée (json-server)
- [ ] Tests unitaires (Jest)
- [ ] PWA (Progressive Web App)
- [ ] Synchronisation multi-onglets

## 🤝 Contribution

Les contributions sont les bienvenues ! Veuillez :

1. Forker le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commiter vos changements (`git commit -m 'Add AmazingFeature'`)
4. Pousser vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous license MIT. Voir `LICENSE` pour plus de détails.

## 📚 Ressources Pédagogiques

Concepts utilisés dans ce projet :

- **Programmation JavaScript** : Modules, POO, fermetures
- **Web APIs** : localStorage, fetch, DOM manipulation
- **HTML5** : Sémantique, accessibilité, formulaires
- **CSS3** : Grid, Flexbox, animations, responsive design
- **Design Patterns** : Module pattern, IIFE, Singleton
- **UX/UI** : Notifications, validation, feedback utilisateur

## 🙋 Support

Pour les questions ou problèmes :
- Ouvrez une issue sur GitHub
- Consultez la documentation du code (commentaires)
- Vérifiez la console du navigateur pour les erreurs

## ✅ Checklist de Qualité

- ✅ Code commenté et documenté
- ✅ Pas de console.log en production
- ✅ Gestion des erreurs complète
- ✅ Accessibilité vérifiée
- ✅ Performance optimisée
- ✅ Compatible navigateurs modernes
- ✅ Pas de dépendances externes
- ✅ Responsive sur tous les appareils

---

**Développé avec ❤️ pour les étudiants en développement web**
