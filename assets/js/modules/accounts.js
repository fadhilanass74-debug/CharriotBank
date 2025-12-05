/**
 * Module de gestion des comptes
 * Gère la consultation, création et gestion des comptes
 */

const Accounts = (() => {
    /**
     * Récupère tous les comptes de l'utilisateur actif
     */
    const getUserAccounts = () => {
        const user = Auth.getCurrentUser();
        if (!user) return [];
        return Storage.getAccountsByUser(user.id);
    };

    /**
     * Récupère un compte par ID
     */
    const getAccountById = (accountId) => {
        return Storage.getAccountById(accountId);
    };

    /**
     * Crée un nouveau compte pour l'utilisateur actif
     */
    const createAccount = (name, type = 'current') => {
        const user = Auth.getCurrentUser();
        if (!user) {
            return { success: false, error: 'Aucun utilisateur connecté' };
        }

        if (!name || name.trim().length === 0) {
            return { success: false, error: 'Le nom du compte est requis' };
        }

        const newAccount = {
            id: Storage.generateId(),
            userId: user.id,
            name: name.trim(),
            type: type, // 'current', 'savings', 'investment'
            iban: generateIBAN(),
            balance: 0,
            currency: 'EUR',
            status: 'active',
            createdAt: new Date().toISOString()
        };

        Storage.saveAccount(newAccount);
        return { success: true, account: newAccount };
    };

    /**
     * Met à jour le solde d'un compte
     */
    const updateBalance = (accountId, amount) => {
        const account = Storage.getAccountById(accountId);
        if (!account) {
            return { success: false, error: 'Compte non trouvé' };
        }

        account.balance += amount;
        Storage.saveAccount(account);
        return { success: true, account: account };
    };

    /**
     * Récupère le solde d'un compte
     */
    const getBalance = (accountId) => {
        const account = Storage.getAccountById(accountId);
        return account ? account.balance : 0;
    };

    /**
     * Change le statut d'un compte
     */
    const updateAccountStatus = (accountId, status) => {
        const account = Storage.getAccountById(accountId);
        if (!account) {
            return { success: false, error: 'Compte non trouvé' };
        }

        if (!['active', 'inactive', 'blocked'].includes(status)) {
            return { success: false, error: 'Statut invalide' };
        }

        account.status = status;
        Storage.saveAccount(account);
        return { success: true, account: account };
    };

    /**
     * Simule un dépôt sur un compte
     */
    const deposit = (accountId, amount, description = 'Dépôt') => {
        if (amount <= 0) {
            return { success: false, error: 'Le montant doit être positif' };
        }

        const account = Storage.getAccountById(accountId);
        if (!account) {
            return { success: false, error: 'Compte non trouvé' };
        }

        if (account.status !== 'active') {
            return { success: false, error: 'Le compte est inactif' };
        }

        // Mettre à jour le solde
        account.balance += amount;
        Storage.saveAccount(account);

        // Créer la transaction
        const transaction = {
            id: Storage.generateId(),
            accountId: accountId,
            type: 'deposit',
            amount: amount,
            description: description,
            date: new Date().toISOString(),
            status: 'completed'
        };

        Storage.saveTransaction(accountId, transaction);
        return { success: true, transaction: transaction, newBalance: account.balance };
    };

    /**
     * Simule un retrait d'un compte
     */
    const withdraw = (accountId, amount, description = 'Retrait') => {
        if (amount <= 0) {
            return { success: false, error: 'Le montant doit être positif' };
        }

        const account = Storage.getAccountById(accountId);
        if (!account) {
            return { success: false, error: 'Compte non trouvé' };
        }

        if (account.status !== 'active') {
            return { success: false, error: 'Le compte est inactif' };
        }

        if (account.balance < amount) {
            return { success: false, error: 'Solde insuffisant' };
        }

        // Mettre à jour le solde
        account.balance -= amount;
        Storage.saveAccount(account);

        // Créer la transaction
        const transaction = {
            id: Storage.generateId(),
            accountId: accountId,
            type: 'withdrawal',
            amount: amount,
            description: description,
            date: new Date().toISOString(),
            status: 'completed'
        };

        Storage.saveTransaction(accountId, transaction);
        return { success: true, transaction: transaction, newBalance: account.balance };
    };

    /**
     * Simule un virement entre deux comptes
     */
    const transfer = (fromAccountId, toAccountId, amount, description = 'Virement') => {
        if (amount <= 0) {
            return { success: false, error: 'Le montant doit être positif' };
        }

        const fromAccount = Storage.getAccountById(fromAccountId);
        const toAccount = Storage.getAccountById(toAccountId);

        if (!fromAccount || !toAccount) {
            return { success: false, error: 'Un ou plusieurs comptes non trouvés' };
        }

        if (fromAccount.status !== 'active' || toAccount.status !== 'active') {
            return { success: false, error: 'Un ou plusieurs comptes sont inactifs' };
        }

        if (fromAccount.balance < amount) {
            return { success: false, error: 'Solde insuffisant' };
        }

        // Effectuer le virement
        fromAccount.balance -= amount;
        toAccount.balance += amount;

        Storage.saveAccount(fromAccount);
        Storage.saveAccount(toAccount);

        // Créer les transactions
        const fromTransaction = {
            id: Storage.generateId(),
            accountId: fromAccountId,
            type: 'transfer',
            amount: amount,
            description: description + ' (vers ' + toAccount.name + ')',
            date: new Date().toISOString(),
            status: 'completed',
            targetAccount: toAccountId
        };

        const toTransaction = {
            id: Storage.generateId(),
            accountId: toAccountId,
            type: 'transfer',
            amount: amount,
            description: description + ' (depuis ' + fromAccount.name + ')',
            date: new Date().toISOString(),
            status: 'completed',
            sourceAccount: fromAccountId
        };

        Storage.saveTransaction(fromAccountId, fromTransaction);
        Storage.saveTransaction(toAccountId, toTransaction);

        return {
            success: true,
            message: 'Virement effectué avec succès',
            fromTransaction: fromTransaction,
            toTransaction: toTransaction,
            newFromBalance: fromAccount.balance,
            newToBalance: toAccount.balance
        };
    };

    /**
     * Génère un IBAN fictif
     */
    const generateIBAN = () => {
        const accountNumber = Math.random().toString().substr(2, 11);
        return 'FR76' + Math.floor(Math.random() * 10000).toString().padStart(5, '0') + '0005500000' + accountNumber;
    };

    /**
     * Formate un montant en devise
     */
    const formatCurrency = (amount, currency = 'EUR') => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: currency
        }).format(amount);
    };

    /**
     * Récupère les statistiques d'un compte
     */
    const getAccountStats = (accountId) => {
        const transactions = Storage.getTransactionsByAccount(accountId);
        const account = Storage.getAccountById(accountId);

        if (!account) return null;

        const stats = {
            accountId: accountId,
            balance: account.balance,
            totalTransactions: transactions.length,
            totalIncome: 0,
            totalExpense: 0,
            lastTransaction: null
        };

        transactions.forEach(tx => {
            if (tx.type === 'deposit' || (tx.type === 'transfer' && !tx.sourceAccount)) {
                stats.totalIncome += tx.amount;
            } else if (tx.type === 'withdrawal' || tx.type === 'payment' || (tx.type === 'transfer' && tx.targetAccount)) {
                stats.totalExpense += tx.amount;
            }
        });

        if (transactions.length > 0) {
            stats.lastTransaction = transactions[transactions.length - 1];
        }

        return stats;
    };

    return {
        getUserAccounts,
        getAccountById,
        createAccount,
        updateBalance,
        getBalance,
        updateAccountStatus,
        deposit,
        withdraw,
        transfer,
        generateIBAN,
        formatCurrency,
        getAccountStats
    };
})();
