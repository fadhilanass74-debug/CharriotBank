% # Documentation Technique - SimuBanque

## Table des Matières

1. [Architecture Générale](#architecture-générale)
2. [API des Modules](#api-des-modules)
3. [Guide d'Utilisation](#guide-dutilisation)
4. [Flow de Données](#flow-de-données)
5. [Patterns et Bonnes Pratiques](#patterns-et-bonnes-pratiques)
6. [Debugging et Troubleshooting](#debugging-et-troubleshooting)

## Architecture Générale

### Diagramme Flux

```
┌─────────────────────────────────────────────────────────────┐
│                      index.html (UI)                         │
├─────────────────────────────────────────────────────────────┤
│                      app.js (Routeur)                        │
├─────────────────────────────────────────────────────────────┤
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│ │   Auth       │ │  Accounts    │ │ Transactions │          │
│ │  (modules)   │ │  (modules)   │ │  (modules)   │          │
│ └──────────────┘ └──────────────┘ └──────────────┘          │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│ │    Cards     │ │     UI       │ │Notifications │          │
│ │  (modules)   │ │  (modules)   │ │  (modules)   │          │
│ └──────────────┘ └──────────────┘ └──────────────┘          │
├─────────────────────────────────────────────────────────────┤
│                    Storage.js (Data)                         │
├─────────────────────────────────────────────────────────────┤
│                  localStorage (Persistance)                  │
└─────────────────────────────────────────────────────────────┘
```

### Architectural Layers

1. **Présentation** : HTML + CSS (index.html, styles.css)
2. **UI Logic** : ui.js (Rendu des pages et événements)
3. **Business Logic** : Modules (Auth, Accounts, Transactions, Cards)
4. **Data Layer** : Storage.js (localStorage wrapper)
5. **Storage** : localStorage (Navigateur)

## API des Modules

### Storage Module

```javascript
// Utilisateurs
Storage.saveUser(user)                    // Sauvegarde un utilisateur
Storage.getAllUsers()                     // Récupère tous les utilisateurs
Storage.getUserByEmail(email)             // Récupère par email
Storage.getUserById(id)                   // Récupère par ID
Storage.setCurrentUser(user)              // Définit l'utilisateur actif
Storage.getCurrentUser()                  // Récupère l'utilisateur actif

// Comptes
Storage.saveAccount(account)              // Sauvegarde un compte
Storage.getAccountsByUser(userId)         // Récupère les comptes d'un utilisateur
Storage.getAccountById(accountId)         // Récupère un compte par ID

// Transactions
Storage.saveTransaction(accountId, tx)    // Sauvegarde une transaction
Storage.getTransactionsByAccount(accountId) // Récupère les transactions

// Cartes
Storage.saveCard(card)                    // Sauvegarde une carte
Storage.getCardsByAccount(accountId)      // Récupère les cartes d'un compte

// Utilitaires
Storage.generateId()                      // Génère un ID unique
Storage.hashPassword(password)            // Hache un mot de passe
Storage.comparePassword(password, hash)   // Compare mot de passe et hash
Storage.initializeDemoData()              // Initialise les données de démo
Storage.clearAll()                        // Efface tout (attention!)
```

### Auth Module

```javascript
// Authentification
Auth.register(name, email, password, confirmPassword)
Auth.login(email, password)
Auth.logout()

// Gestion utilisateur
Auth.getCurrentUser()
Auth.isLoggedIn()
Auth.loadCurrentUser()

// Paramètres
Auth.updateSettings(settingsObject)

// 2FA
Auth.generateOTP()        // Génère une OTP
Auth.verifyOTP(otp)       // Vérifie une OTP
```

Retours :
```javascript
{
  success: boolean,
  user: userObject,     // si success
  message: string,      // si success
  error: string         // si failure
}
```

### Accounts Module

```javascript
// Consultation
Accounts.getUserAccounts()            // Récupère les comptes de l'utilisateur
Accounts.getAccountById(accountId)    // Récupère un compte
Accounts.getBalance(accountId)        // Récupère le solde
Accounts.getAccountStats(accountId)   // Récupère les statistiques

// Gestion
Accounts.createAccount(name, type)    // Crée un nouveau compte
Accounts.updateAccountStatus(id, status) // Change le statut

// Opérations
Accounts.deposit(accountId, amount, description)
Accounts.withdraw(accountId, amount, description)
Accounts.transfer(fromId, toId, amount, description)

// Utilitaires
Accounts.formatCurrency(amount, currency)
Accounts.generateIBAN()
```

### Transactions Module

```javascript
// Consultation
Transactions.getTransactions(accountId, filters)
Transactions.getTransactionById(accountId, txId)
Transactions.countTransactions(accountId, filters)
Transactions.getTransactionStats(accountId, filters)

// Opérations
Transactions.simulatePayment(accountId, amount, beneficiary, ref)

// Export
Transactions.exportToCSV(accountId, filters)

// Utilitaires
Transactions.formatDate(date)
Transactions.getTransactionTypeLabel(type)
Transactions.getTransactionStatusLabel(status)
Transactions.getTransactionTypeIcon(type)
Transactions.getTransactionTypeClass(type)
```

Filtres supportés :
```javascript
{
  type: 'deposit|withdrawal|transfer|payment|fee',
  startDate: '2024-01-01',
  endDate: '2024-01-31',
  minAmount: 100,
  maxAmount: 1000,
  status: 'pending|completed|failed|cancelled',
  search: 'description',
  skip: 0,
  limit: 10
}
```

### Cards Module

```javascript
// Consultation
Cards.getCardsByAccount(accountId)
Cards.getCardById(cardId)

// Gestion
Cards.createCard(accountId, cardType)
Cards.toggleCardStatus(cardId)        // Active/Désactive
Cards.blockCard(cardId, reason)
Cards.unblockCard(cardId)
Cards.setCardLimits(cardId, daily, monthly)

// Opérations
Cards.simulateTransaction(cardId, amount, merchant)

// Réinitialisation
Cards.resetDailySpend(cardId)
Cards.resetMonthlySpend(cardId)

// Utilitaires
Cards.formatCardNumber(cardNumber)    // Masque les chiffres
Cards.generateCardNumber()
Cards.generateExpiryDate()
Cards.getCardStatusLabel(status)
Cards.getCardIcon(cardType)
```

### Notifications Module

```javascript
// Affichage
Notifications.show(message, type, duration)
Notifications.success(message, duration)
Notifications.error(message, duration)
Notifications.info(message, duration)
Notifications.warning(message, duration)

// Interactions
Notifications.confirm(message, onConfirm, onCancel)

// Gestion
Notifications.removeToast(toast)
Notifications.clearAll()

// Types
Notifications.Types.SUCCESS   // 'success'
Notifications.Types.ERROR     // 'error'
Notifications.Types.INFO      // 'info'
Notifications.Types.WARNING   // 'warning'
```

### UI Module

```javascript
// Pages principales
UI.showDashboard()
UI.showAccounts()
UI.showAccountDetails(accountId)
UI.showTransactions()
UI.showCards()
UI.showSettings()

// Opérations
UI.showTransfer()
UI.showDeposit()
UI.showWithdraw()
UI.showCreateAccount()

// Utilitaires
UI.escapeHtml(text)
UI.downloadCSV(csv, filename)
```

## Guide d'Utilisation

### Ajouter une Nouvelle Fonctionnalité

#### Exemple : Ajouter un bouton "Payer une Facture"

1. **Créer la fonction dans Accounts.js ou Transactions.js**

```javascript
const payBill = (accountId, amount, billReference) => {
  return Transactions.simulatePayment(accountId, amount, 'Facture', billReference);
};
```

2. **Créer la page UI dans ui.js**

```javascript
const showPayBill = () => {
  const accounts = Accounts.getUserAccounts();
  
  let html = '<div class="page pay-bill-page">';
  html += `
    <div class="page-header">
      <h1>Payer une Facture</h1>
    </div>
    <form id="bill-form" class="form-card">
      <div class="form-group">
        <label for="bill-account">Compte:</label>
        <select id="bill-account" required>
          ${accounts.map(acc => `<option value="${acc.id}">${acc.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label for="bill-amount">Montant:</label>
        <input type="number" id="bill-amount" min="0.01" step="0.01" required>
      </div>
      <div class="form-group">
        <label for="bill-reference">Référence facture:</label>
        <input type="text" id="bill-reference" required>
      </div>
      <button type="submit" class="btn btn-primary btn-block">Payer</button>
    </form>
  </div>`;

  document.getElementById('page-content').innerHTML = html;

  document.getElementById('bill-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const accountId = document.getElementById('bill-account').value;
    const amount = parseFloat(document.getElementById('bill-amount').value);
    const reference = document.getElementById('bill-reference').value;

    const result = Transactions.simulatePayment(accountId, amount, 'Facture', reference);

    if (result.success) {
      Notifications.success('Facture payée avec succès');
      setTimeout(() => UI.showDashboard(), 1500);
    } else {
      Notifications.error(result.error);
    }
  });
};

// Ajouter à l'export de UI
```

3. **Ajouter le lien de navigation**

Dans `index.html`, ajouter un menu item :
```html
<li><a href="#" class="menu-item" data-page="pay-bill">
  <span class="icon">📄</span> Payer une Facture
</a></li>
```

4. **Ajouter au routeur dans app.js**

```javascript
case 'pay-bill':
  UI.showPayBill();
  break;
```

### Ajouter une Nouvelle Validation

Exemple : Vérifier qu'un montant ne dépasse pas 1000€

```javascript
const validateAmount = (amount) => {
  if (amount > 1000) {
    return { valid: false, error: 'Montant maximum : 1000€' };
  }
  return { valid: true };
};

// Utilisation
const validation = validateAmount(amount);
if (!validation.valid) {
  Notifications.error(validation.error);
  return;
}
```

### Modifier le Thème

Dans `styles.css`, modifier les CSS variables :

```css
:root {
    --primary: #007bff;        /* Couleur primaire */
    --danger: #dc3545;         /* Couleur danger */
    --success: #28a745;        /* Couleur succès */
    --border-radius: 0.5rem;   /* Arrondi des coins */
    /* ... */
}
```

## Flow de Données

### Flux de Connexion

```
1. Utilisateur soumet le formulaire login
   ↓
2. app.js appelle Auth.login(email, password)
   ↓
3. Auth.login() cherche l'utilisateur dans Storage
   ↓
4. Storage.getUserByEmail() accède à localStorage
   ↓
5. Auth compare le mot de passe
   ↓
6. Si valide :
   - Auth.getCurrentUser() retourne l'utilisateur
   - Storage.setCurrentUser() le sauvegarde
   - Notifications.success() affiche un message
   - showApp() rend l'interface
   ↓
7. Si invalide :
   - Notifications.error() affiche l'erreur
```

### Flux d'une Opération Bancaire

```
1. Utilisateur clique "Effectuer un virement"
   ↓
2. UI.showTransfer() affiche le formulaire
   ↓
3. Utilisateur remplit et soumet
   ↓
4. app.js appelle Accounts.transfer(from, to, amount)
   ↓
5. Accounts.transfer() :
   - Valide les paramètres
   - Récupère les comptes via Storage
   - Met à jour les soldes
   - Crée les transactions
   - Appelle Storage.saveAccount() 2x
   - Appelle Storage.saveTransaction() 2x
   ↓
6. localStorage est mis à jour
   ↓
7. Retour des données à UI
   ↓
8. Notifications.success() affiche le message
   ↓
9. UI.showDashboard() rend la nouvelle page
```

## Patterns et Bonnes Pratiques

### Module Pattern (IIFE)

Utilisé pour tous les modules :

```javascript
const ModuleName = (() => {
  // Données privées
  let privateData = {};
  
  // Méthodes privées
  const privateMethod = () => {
    // ...
  };
  
  // API publique
  return {
    publicMethod: () => {
      privateMethod();
      return privateData;
    }
  };
})();

// Utilisation
ModuleName.publicMethod();
```

### Gestion des Erreurs

Tous les modules retournent une structure cohérente :

```javascript
{
  success: boolean,
  data: object,        // si succès
  error: string        // si erreur
}
```

### Validation Côté Client

Les validations sont effectuées à plusieurs niveaux :

1. **HTML** : attributs `required`, `type`, `min`, `max`
2. **JavaScript** : vérifications dans les modules
3. **Notifications** : messages clairs à l'utilisateur

### Gestion du localStorage

- Clés préfixées : `simubanque_*`
- Données sérialisées en JSON
- Nettoyage : utiliser `Storage.clearAll()` avec prudence

## Debugging et Troubleshooting

### Console JavaScript

Ouvrir la console (F12 ou Cmd+Opt+I) et explorer :

```javascript
// Vérifier l'utilisateur connecté
Auth.getCurrentUser()

// Voir tous les utilisateurs
Storage.getAllUsers()

// Voir les comptes de l'utilisateur actif
Accounts.getUserAccounts()

// Voir les transactions d'un compte
Transactions.getTransactions('account-id-123')

// Voir les données localStorage
localStorage

// Effacer tout (attention!)
Storage.clearAll()
```

### Problèmes Courants

#### "Je n'arrive pas à me connecter"

1. Vérifier que le compte existe : `Storage.getUserByEmail('email@example.com')`
2. Vérifier le mot de passe (hachage) :
   ```javascript
   const user = Storage.getUserByEmail('email@example.com');
   const correctPassword = Storage.comparePassword('password', user.password);
   console.log(correctPassword); // true/false
   ```

#### "Les données disparaissent après actualisation"

C'est normal - elles sont dans localStorage qui persiste. Si elles disparaissent :
1. Vérifier que localStorage n'a pas été effacé
2. Vérifier que le navigateur autorise localStorage
3. Vérifier dans DevTools > Application > Storage > Local Storage

#### "Une transaction n'apparaît pas"

1. Vérifier que le compte est actif : `Storage.getAccountById('id').status`
2. Vérifier les transactions :
   ```javascript
   const txs = Transactions.getTransactions('account-id');
   console.table(txs);
   ```

#### "Un bouton ne fonctionne pas"

1. Ouvrir la console pour voir les erreurs (onglet "Console")
2. Utiliser les DevTools pour inspecter l'élément
3. Vérifier que l'event listener est attaché

### Performance

L'application est très légère :
- Pas de framework externe
- Pas d'API distante
- Données en mémoire
- Chargement instantané

Si vous ajoutez des fonctionnalités :
- Limiter les mises à jour du DOM
- Utiliser la délégation d'événements
- Déduplier les calculs (memoization)

### Accessibilité

Vérifier l'accessibilité :

1. **Naviguer au clavier** : Tab, Shift+Tab, Enter, Espace
2. **Lire au clavier** : Les labels doivent être lisibles
3. **Contraste** : Utiliser un outils comme WebAIM
4. **Screen reader** : Tester avec NVDA (Windows) ou VoiceOver (Mac)

---

**Pour des questions détaillées, consultez le code commenté dans les modules!**
