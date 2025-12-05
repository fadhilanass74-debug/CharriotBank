# SimuBanque - Fichiers du Projet

## 📁 Structure Complète

```
CharriotBank/
│
├── 📄 index.html                          # Page HTML principale
│   └── Contient l'interface complète et charge tous les scripts
│
├── 📂 assets/
│   │
│   ├── 📂 css/
│   │   ├── styles.css                     # Styles principaux

│   │   │   ├── Variables CSS
│   │   │   ├── Reset et normalize
│   │   │   ├── Composants (boutons, badges, formulaires)
│   │   │   ├── Layout (navbar, sidebar, main)
│   │   │   ├── Pages (dashboard, transactions, etc)
│   │   │   ├── Cartes et tables
│   │   │   └── Notifications (toasts)
│   │   │
│   │   └── responsive.css                 # Design responsive 

│   │       ├── Tablette (768px)
│   │       ├── Mobile (480px)
│   │       ├── Extra petit (320px)
│   │       ├── Print styles
│   │       └── Accessibility (prefers-reduced-motion, dark mode)
│   │
│   └── 📂 js/
│       │
│       ├── app.js                         # Application principale 

│       │   ├── Initialisation de l'app
│       │   ├── Routage et navigation
│       │   ├── Gestion des événements globaux
│       │   └── Gestion de la session
│       │
│       └── 📂 modules/
│           │
│           ├── storage.js                 # Gestion du stockage 

│           │   ├── localStorage wrapper
│           │   ├── CRUD utilisateurs
│           │   ├── CRUD comptes
│           │   ├── CRUD transactions
│           │   ├── CRUD cartes
│           │   ├── Générateurs (ID, IBAN, hash)
│           │   └── Données de démonstration
│           │
│           ├── auth.js                    # Authentification 

│           │   ├── Inscription avec validation
│           │   ├── Connexion et déconnexion
│           │   ├── Gestion de session
│           │   ├── Gestion des paramètres
│           │   ├── Génération d'OTP (2FA)
│           │   └── Vérification d'OTP
│           │
│           ├── accounts.js                # Gestion des comptes 

│           │   ├── Consultation des comptes
│           │   ├── Création de compte
│           │   ├── Opérations (dépôt, retrait, virement)
│           │   ├── Gestion du statut
│           │   ├── Calcul des statistiques
│           │   └── Formatage des devises
│           │
│           ├── transactions.js            # Gestion des transaction 

│           │   ├── Récupération avec filtrage avancé
│           │   ├── Recherche par description
│           │   ├── Pagination
│           │   ├── Calcul des statistiques
│           │   ├── Export CSV
│           │   ├── Simulation de paiements
│           │   └── Formatage et utilitaires
│           │
│           ├── cards.js                   # Gestion des cartes 

│           │   ├── Consultation des cartes
│           │   ├── Création de carte
│           │   ├── Blocage/Déblocage
│           │   ├── Gestion des limites
│           │   ├── Simulation de transactions
│           │   └── Génération de cartes fictives
│           │
│           ├── notifications.js           # Système de notifications (200+ lignes)
│           │   ├── Toasts (succès, erreur, info, warning)
│           │   ├── Confirmations modales
│           │   ├── Gestion automatique
│           │   ├── Accessibilité ARIA
│           │   └── Animations
│           │
│           └── ui.js                      # Gestion de l'interface (800+ lignes)
│               ├── Rendu du dashboard
│               ├── Rendu des détails de compte
│               ├── Formulaires (virement, dépôt, retrait)
│               ├── Gestion des comptes
│               ├── Affichage des transactions
│               ├── Gestion des cartes
│               ├── Page de paramètres
│               ├── Téléchargement CSV
│               └── Utilitaires (escape HTML, etc)
│
├── 📄 README.md                            # Documentation principale (500+ lignes)
│   ├── Vue d'ensemble du projet
│   ├── Fonctionnalités
│   ├── Guide de démarrage
│   ├── Structure du projet
│   ├── Architecture
│   ├── Modules JavaScript
│   ├── Stockage de données
│   ├── Comptes de démo
│   ├── Thème et personnalisation
│   ├── Accessibilité
│   ├── Responsive design
│   ├── Sécurité et limitations
│   ├── Dépendances (aucune!)
│   ├── Déploiement
│   ├── Évolutions futures
│   └── Ressources pédagogiques
│
├── 📄 GUIDE_DEMARRAGE.md                  # Guide de démarrage rapide (300+ lignes)
│   ├── 5 minutes pour démarrer
│   ├── Connexion initiale
│   ├── Premier virement
│   ├── Gestion des cartes
│   ├── Consultation de l'historique
│   ├── Paramètres
│   ├── Création d'un compte
│   ├── Interface utilisateur
│   ├── Responsive design
│   ├── Comptes de test supplémentaires
│   ├── Scénarios de test
│   ├── Limites et notes importantes
│   ├── Problèmes courants et solutions
│   └── Prochaines étapes
│
├── 📄 DOCUMENTATION.md                    # Documentation technique (400+ lignes)
│   ├── Architecture générale
│   ├── API détaillée de chaque module
│   ├── Guide pour ajouter des fonctionnalités
│   ├── Flow de données (connexion, opérations)
│   ├── Patterns et bonnes pratiques
│   ├── Debugging et troubleshooting
│   └── Exemple pratique d'extension
│
├── 📄 CHECKLIST_TEST.md                   # Checklist de test exhaustive (400+ lignes)
│   ├── Tests d'authentification
│   ├── Tests du dashboard
│   ├── Tests des comptes
│   ├── Tests des transactions
│   ├── Tests des cartes
│   ├── Tests des paramètres
│   ├── Tests des notifications
│   ├── Tests de navigation
│   ├── Tests responsif
│   ├── Tests de performance
│   ├── Tests d'accessibilité
│   ├── Tests des données
│   ├── Tests de sécurité
│   ├── Tests des cas limites
│   └── Rapport final
│
└── 📄 INFO_FICHIERS.md (ce fichier)      # Vue d'ensemble de la structure

## 📊 Statistiques du Projet

- **Fichiers HTML** : 1
- **Fichiers CSS** : 2
- **Fichiers JavaScript** : 8 (1 principal + 7 modules)
- **Fichiers Markdown** : 5 (documentation)
- **Total lignes de code** : ~5000+
- **Total lignes de documentation** : ~2000+
- **Dépendances externes** : 0 (Vanilla JS only!)

### Répartition du Code

| Fichier | Lignes | Type | Rôle |
|---------|--------|------|------|
| index.html | 120 | HTML | Interface principale |
| styles.css | 1000+ | CSS | Styles et layout |
| responsive.css | 800+ | CSS | Design responsive |
| app.js | 150+ | JavaScript | Application et routage |
| storage.js | 350+ | JavaScript | Gestion des données |
| auth.js | 200+ | JavaScript | Authentification |
| accounts.js | 250+ | JavaScript | Gestion des comptes |
| transactions.js | 300+ | JavaScript | Gestion des transactions |
| cards.js | 250+ | JavaScript | Gestion des cartes |
| notifications.js | 200+ | JavaScript | Système de notifications |
| ui.js | 800+ | JavaScript | Interface utilisateur |

## 🎯 Fichiers par Objectif

### Pour Comprendre le Projet
1. Lire **README.md** (vue d'ensemble)
2. Lire **GUIDE_DEMARRAGE.md** (utilisation)
3. Explorer **index.html** (structure HTML)

### Pour Apprendre le Code
1. Lire **DOCUMENTATION.md** (architecture)
2. Examiner **assets/js/modules/** (modules)
3. Examiner **assets/css/styles.css** (styles)

### Pour Tester l'Application
1. Suivre **GUIDE_DEMARRAGE.md**
2. Utiliser **CHECKLIST_TEST.md**
3. Signaler les bugs trouvés

### Pour Étendre le Projet
1. Lire **DOCUMENTATION.md** (patterns)
2. Examiner les modules existants
3. Suivre le guide "Ajouter une fonctionnalité"

### Pour Déployer
1. Lire **README.md** section "Déploiement"
2. Copier tout le dossier SimuBanque
3. Déployer sur GitHub Pages, Vercel, etc.

## 🔍 Points d'Entrée Principaux

### Pour l'Utilisateur
- **Démarrer** : Double-cliquez `index.html`
- **Premiers pas** : Lire `GUIDE_DEMARRAGE.md`
- **Problèmes** : Consulter la section troubleshooting

### Pour le Développeur
- **Comprendre** : Lire `README.md` puis `DOCUMENTATION.md`
- **Modifier** : Éditer les modules dans `assets/js/modules/`
- **Styliser** : Éditer `assets/css/styles.css`
- **Tester** : Utiliser `CHECKLIST_TEST.md`

### Pour le Formateur
- **Démonstration** : Ouvrir `index.html` et se connecter
- **Explication** : Utiliser `DOCUMENTATION.md`
- **Étudiant** : Donner accès au code complet
- **Évaluation** : Utiliser `CHECKLIST_TEST.md`

## 📚 Ressources Externes

Aucune dépendance externe - le projet est 100% vanilla JavaScript!

## 🚀 Déploiement Fichiers

Pour déployer, vous n'avez besoin que de :
```
SimuBanque/
├── index.html
└── assets/
    ├── css/
    │   ├── styles.css
    │   └── responsive.css
    └── js/
        ├── app.js
        └── modules/
            ├── storage.js
            ├── auth.js
            ├── accounts.js
            ├── transactions.js
            ├── cards.js
            ├── notifications.js
            └── ui.js
```

Les fichiers Markdown (.md) sont optionnels mais recommandés pour la documentation.

## 📝 Conventions de Nommage

- **Fichiers** : snake_case (storage.js, responsive.css)
- **Classes CSS** : kebab-case (.btn-primary, .account-card)
- **IDs HTML** : kebab-case (#page-content, #login-form)
- **Identifiants JS** : camelCase (getUserAccounts, showDashboard)
- **Constantes** : UPPER_SNAKE_CASE (USERS_KEY, TOAST_TIMEOUT)

## 🎨 Cohérence du Code

- **Commentaires** : /// pour les fonctions, // pour les sections
- **Indentation** : 4 espaces (configuré dans les éditeurs)
- **Accessibilité** : WCAG AA minimum sur tous les éléments
- **Performance** : Vanilla JS, pas de framework
- **Sécurité** : Échappement HTML, validation côté client

## ✅ Maintenance

- **Bugfix** : Examiner les modules affectés
- **Feature** : Ajouter dans le module approprié
- **Styles** : Modifier dans styles.css ou responsive.css
- **Tests** : Utiliser CHECKLIST_TEST.md

## 📞 Support

Pour les questions:
1. Consulter la documentation appropriée
2. Examiner le code commenté
3. Vérifier les erreurs console (F12)
4. Signaler les bugs avec contexte

---

**Dernière mise à jour** : Décembre 2024
**Version** : 1.0
**Statut** : Complet et prêt pour la production/démonstration

Happy coding! 🚀
