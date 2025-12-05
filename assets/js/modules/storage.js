/**
 * Module de gestion du stockage local
 * Gère la persistance des données utilisateurs et comptes via localStorage
 */

const Storage = (() => {
    const USERS_KEY = 'simubanque_users';
    const CURRENT_USER_KEY = 'simubanque_current_user';
    const ACCOUNTS_PREFIX = 'simubanque_accounts_';
    const TRANSACTIONS_PREFIX = 'simubanque_transactions_';
    const CARDS_PREFIX = 'simubanque_cards_';

    /**
     * Initialise les données de démo si nécessaire
     */
    const initializeDemoData = () => {
        const existingUsers = getAllUsers();
        if (existingUsers.length === 0) {
            seedDemoData();
        }
    };

    /**
     * Crée des données de démo
     */
    const seedDemoData = () => {
        const demoUser = {
            id: generateId(),
            name: 'Jean Dupont',
            email: 'demo@test.com',
            password: hashPassword('password123'),
            createdAt: new Date().toISOString(),
            settings: {
                language: 'fr',
                dateFormat: 'dd/MM/yyyy',
                mfaEnabled: false,
                notifications: true
            }
        };

        saveUser(demoUser);

        // Créer des comptes pour l'utilisateur de démo
        const account1 = {
            id: generateId(),
            userId: demoUser.id,
            name: 'Compte Courant',
            type: 'current',
            iban: 'FR7630002005500000157841',
            balance: 2500,
            currency: 'EUR',
            status: 'active',
            createdAt: new Date().toISOString()
        };

        const account2 = {
            id: generateId(),
            userId: demoUser.id,
            name: 'Compte Épargne',
            type: 'savings',
            iban: 'FR7630002005500000157842',
            balance: 5000,
            currency: 'EUR',
            status: 'active',
            createdAt: new Date().toISOString()
        };

        saveAccount(account1);
        saveAccount(account2);

        // Créer des transactions de démo
        const demoTransactions = [
            {
                id: generateId(),
                accountId: account1.id,
                type: 'deposit',
                amount: 500,
                description: 'Dépôt initial',
                date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
                status: 'completed'
            },
            {
                id: generateId(),
                accountId: account1.id,
                type: 'withdrawal',
                amount: 150,
                description: 'Retrait DAB',
                date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                status: 'completed'
            },
            {
                id: generateId(),
                accountId: account1.id,
                type: 'transfer',
                amount: 200,
                description: 'Virement vers compte épargne',
                date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
                status: 'completed',
                targetAccount: account2.id
            },
            {
                id: generateId(),
                accountId: account1.id,
                type: 'payment',
                amount: 89.50,
                description: 'Paiement facture électricité',
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                status: 'completed'
            }
        ];

        demoTransactions.forEach(tx => saveTransaction(account1.id, tx));

        // Créer des cartes de démo
        const card = {
            id: generateId(),
            accountId: account1.id,
            cardNumber: '4532123456789010',
            cardType: 'visa',
            holder: 'JEAN DUPONT',
            expiryDate: '12/26',
            cvv: '123',
            status: 'active',
            createdAt: new Date().toISOString()
        };

        saveCard(card);
    };

    /**
     * Sauvegarde un utilisateur
     */
    const saveUser = (user) => {
        const users = getAllUsers();
        const existingIndex = users.findIndex(u => u.id === user.id);
        if (existingIndex >= 0) {
            users[existingIndex] = user;
        } else {
            users.push(user);
        }
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    };

    /**
     * Récupère tous les utilisateurs
     */
    const getAllUsers = () => {
        const data = localStorage.getItem(USERS_KEY);
        return data ? JSON.parse(data) : [];
    };

    /**
     * Récupère un utilisateur par email
     */
    const getUserByEmail = (email) => {
        const users = getAllUsers();
        return users.find(u => u.email.toLowerCase() === email.toLowerCase());
    };

    /**
     * Récupère un utilisateur par ID
     */
    const getUserById = (id) => {
        const users = getAllUsers();
        return users.find(u => u.id === id);
    };

    /**
     * Sauvegarde l'utilisateur actuellement connecté
     */
    const setCurrentUser = (user) => {
        if (user) {
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        } else {
            localStorage.removeItem(CURRENT_USER_KEY);
        }
    };

    /**
     * Récupère l'utilisateur actuellement connecté
     */
    const getCurrentUser = () => {
        const data = localStorage.getItem(CURRENT_USER_KEY);
        return data ? JSON.parse(data) : null;
    };

    /**
     * Sauvegarde un compte
     */
    const saveAccount = (account) => {
        const accounts = getAccountsByUser(account.userId);
        const existingIndex = accounts.findIndex(a => a.id === account.id);
        if (existingIndex >= 0) {
            accounts[existingIndex] = account;
        } else {
            accounts.push(account);
        }
        localStorage.setItem(ACCOUNTS_PREFIX + account.userId, JSON.stringify(accounts));
    };

    /**
     * Récupère les comptes d'un utilisateur
     */
    const getAccountsByUser = (userId) => {
        const data = localStorage.getItem(ACCOUNTS_PREFIX + userId);
        return data ? JSON.parse(data) : [];
    };

    /**
     * Récupère un compte par ID
     */
    const getAccountById = (accountId) => {
        // Parcourir tous les utilisateurs pour trouver le compte
        const users = getAllUsers();
        for (const user of users) {
            const accounts = getAccountsByUser(user.id);
            const account = accounts.find(a => a.id === accountId);
            if (account) return account;
        }
        return null;
    };

    /**
     * Sauvegarde une transaction
     */
    const saveTransaction = (accountId, transaction) => {
        const transactions = getTransactionsByAccount(accountId);
        transactions.push(transaction);
        localStorage.setItem(TRANSACTIONS_PREFIX + accountId, JSON.stringify(transactions));
    };

    /**
     * Récupère les transactions d'un compte
     */
    const getTransactionsByAccount = (accountId) => {
        const data = localStorage.getItem(TRANSACTIONS_PREFIX + accountId);
        return data ? JSON.parse(data) : [];
    };

    /**
     * Sauvegarde une carte
     */
    const saveCard = (card) => {
        const cards = getCardsByAccount(card.accountId);
        const existingIndex = cards.findIndex(c => c.id === card.id);
        if (existingIndex >= 0) {
            cards[existingIndex] = card;
        } else {
            cards.push(card);
        }
        localStorage.setItem(CARDS_PREFIX + card.accountId, JSON.stringify(cards));
    };

    /**
     * Récupère les cartes d'un compte
     */
    const getCardsByAccount = (accountId) => {
        const data = localStorage.getItem(CARDS_PREFIX + accountId);
        return data ? JSON.parse(data) : [];
    };

    /**
     * Génère un ID unique
     */
    const generateId = () => {
        return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    };

    /**
     * Simule un hachage de mot de passe (simple, pour démo uniquement)
     */
    const hashPassword = (password) => {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return 'hash_' + Math.abs(hash).toString(16);
    };

    /**
     * Compare un mot de passe avec son hash
     */
    const comparePassword = (password, hash) => {
        return hashPassword(password) === hash;
    };

    /**
     * Efface tous les données (utile pour tests)
     */
    const clearAll = () => {
        localStorage.clear();
    };

    // Initialiser les données de démo au chargement
    initializeDemoData();

    return {
        initializeDemoData,
        saveUser,
        getAllUsers,
        getUserByEmail,
        getUserById,
        setCurrentUser,
        getCurrentUser,
        saveAccount,
        getAccountsByUser,
        getAccountById,
        saveTransaction,
        getTransactionsByAccount,
        saveCard,
        getCardsByAccount,
        generateId,
        hashPassword,
        comparePassword,
        clearAll
    };
})();
