# Guide de Démarrage - SimuBanque

## 🚀 Commencer en 5 minutes

### Étape 1 : Ouvrir l'application

**Option A : Fichier local**
- Double-cliquez sur `index.html`
- Voilà ! L'application se lance

**Option B : Serveur local (recommandé)**

Avec **Python 3** :
```bash
cd SimuBanque
python -m http.server 8000
# Ouvrez http://localhost:8000
```

Avec **Node.js** :
```bash
cd SimuBanque
npx http-server
# Ouvrez http://localhost:8080
```

### Étape 2 : Se connecter

Utilisez les identifiants de démonstration :
- **Email** : `demo@test.com`
- **Mot de passe** : `password123`

### Étape 3 : Explorer !

Vous êtes maintenant dans le dashboard avec :
- ✅ Un compte courant de 2 500 €
- ✅ Un compte épargne de 5 000 €
- ✅ Des transactions d'exemple

## 📋 Votre Premier Virement

1. Cliquez sur **"Virement"** dans les actions rapides
2. Sélectionnez :
   - **Depuis** : Compte Courant
   - **Vers** : Compte Épargne
   - **Montant** : 500 €
3. Cliquez sur **"Effectuer le virement"**
4. Vérifiez les nouveaux soldes dans le Dashboard

## 💳 Gérer les Cartes

1. Allez à **"Cartes"** dans le menu
2. Vous verrez une carte Visa associée
3. Cliquez sur **"Bloquer"** pour la désactiver
4. Recliquez pour **"Débloquer"**

## 📊 Consulter l'Historique

1. Cliquez sur **"Historique"** dans le menu
2. Utilisez les filtres :
   - Par type (Dépôt, Retrait, Virement, etc.)
   - Par date
   - Par description
3. Cliquez sur **"Exporter en CSV"** pour télécharger

## ⚙️ Paramètres

1. Allez à **"Paramètres"** dans le menu
2. Modifiez :
   - La langue (Français/Anglais)
   - Les notifications
   - L'authentification 2FA

## 🆕 Créer votre Propre Compte

1. Dans la page de connexion, cliquez sur **"Inscription"**
2. Remplissez :
   - Nom complet
   - Email
   - Mot de passe (min 6 caractères)
   - Confirmation mot de passe
3. Cliquez sur **"S'inscrire"**
4. Connectez-vous avec vos identifiants

## 🎨 Interface Utilisateur

### Navigation

- **Dashboard** : Vue d'ensemble de vos comptes
- **Mes Comptes** : Liste détaillée de tous vos comptes
- **Virement** : Transfère entre vos comptes
- **Historique** : Toutes vos transactions
- **Cartes** : Gestion des cartes bancaires
- **Paramètres** : Préférences et profil

### Notifications

Des messages s'affichent :
- ✅ En vert pour les succès
- ❌ En rouge pour les erreurs
- ℹ️ En bleu pour les infos
- ⚠️ En jaune pour les avertissements

Ils disparaissent automatiquement après 5 secondes.

## 📱 Responsive Design

L'application s'adapte automatiquement :
- 💻 **Desktop** (1200px+) : Sidebar visible
- 📱 **Tablette** (768px-1199px) : Sidebar masquée
- 📱 **Mobile** (480px-767px) : Interface compacte
- 📱 **Petit écran** (-480px) : Optimisé pour les petits téléphones

## 🔑 Comptes de Test Supplémentaires

Vous pouvez créer autant de comptes que vous voulez :

```
Email: test1@example.com
Mot de passe: password123

Email: test2@example.com
Mot de passe: mot12345
```

Chaque compte aura ses propres comptes bancaires et transactions.

## 🧪 Scénarios de Test

### Scénario 1 : Transaction Simple
1. Se connecter avec demo@test.com
2. Aller au Dashboard
3. Cliquer "Dépôt"
4. Sélectionner le compte courant
5. Entrer 1000 €
6. Confirmer → Solde augmente

### Scénario 2 : Virement Interne
1. Depuis le Dashboard, cliquer "Virement"
2. De "Compte Courant" vers "Compte Épargne"
3. Montant : 500 €
4. Confirmer → Les deux comptes se mettent à jour

### Scénario 3 : Historique et Export
1. Aller à "Historique"
2. Filtrer par type "Virement"
3. Cliquer "Exporter en CSV"
4. Ouvrir le fichier téléchargé

### Scénario 4 : Gestion de Carte
1. Aller à "Cartes"
2. Voir la carte Visa
3. Cliquer "Bloquer"
4. Notification "Carte bloquée"
5. Cliquer "Débloquer"

### Scénario 5 : Inscription
1. Depuis la page de connexion, cliquer "Inscription"
2. Remplir le formulaire
3. S'inscrire → Redirection login
4. Se connecter avec les nouveaux identifiants
5. Nouveau dashboard avec 1 compte par défaut

## ⚠️ Limites et Notes

### Données Persistantes
Les données sont sauvegardées dans le **localStorage du navigateur** :
- Elles persistent après rechargement
- Elles disparaissent si vous effacez le cache/données de navigation
- Chaque navigateur/profil a ses propres données

### Pas de Synchronisation
Les données ne se synchronisent **pas** entre :
- Les différents navigateurs
- Les profils de navigation privée
- Les différents appareils

### Sécurité
⚠️ **ATTENTION** : Cette application est **pédagogique** et de **démonstration** :
- Les mots de passe ne sont PAS réellement sécurisés
- Les données ne sont pas chiffrées
- Ne l'utilisez JAMAIS avec des données réelles
- Les IBANs générés sont fictifs

## 🆘 Problèmes Courants

**"Je n'arrive pas à me connecter"**
- Vérifiez l'email : `demo@test.com` (exact)
- Vérifiez le mot de passe : `password123` (exact)
- Vérifiez que localStorage n'a pas été effacé

**"Les données disparaissent"**
- C'est localStorage qui les stocke
- Vérifiez que vous n'avez pas effacé le cache
- Settings > Privacy > Manage Data > Voir les sites

**"Un bouton ne fonctionne pas"**
- Ouvrez la console (F12)
- Regardez s'il y a une erreur rouge
- Signalez-la avec les détails

**"L'application est lente"**
- Rafraîchissez la page
- Effacez le cache du navigateur
- Essayez un autre navigateur

## 📚 Apprendre Plus

- Consultez **README.md** pour la documentation générale
- Consultez **DOCUMENTATION.md** pour les détails techniques
- Explorez le code commenté dans les fichiers JS

## 🎓 Cas d'Usage Pédagogiques

Cette application peut être utilisée pour apprendre :

- **JavaScript** : Modules, gestion d'état, DOM manipulation
- **HTML5** : Sémantique, formulaires, accessibilité
- **CSS3** : Grid, Flexbox, responsive, animations
- **Web APIs** : localStorage, fetch, événements
- **Design Patterns** : Module pattern, IIFE, Singleton
- **UX/UI** : Validations, notifications, feedback utilisateur

## 🚀 Prochaines Étapes

Après maîtriser l'utilisation :

1. **Explorer le code** - Regardez comment c'est construit
2. **Ajouter des fonctionnalités** - Créez vos propres features
3. **Déployer** - Mettez-la en ligne sur GitHub Pages
4. **Améliorer** - Optimisez et ajoutez du style

Amusez-vous ! 🎉

---

**Questions ?** Consultez la documentation ou explorez le code source !
