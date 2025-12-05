/**
 * Module de gestion des transactions
 * Gère l'historique, les filtres et l'export des transactions
 */

const Transactions = (() => {
    /**
     * Récupère les transactions d'un compte avec filtrage optionnel
     */
    const getTransactions = (accountId, filters = {}) => {
        let transactions = Storage.getTransactionsByAccount(accountId);

        // Filtrer par type si spécifié
        if (filters.type) {
            transactions = transactions.filter(t => t.type === filters.type);
        }

        // Filtrer par date de début si spécifiée
        if (filters.startDate) {
            const startDate = new Date(filters.startDate).getTime();
            transactions = transactions.filter(t => new Date(t.date).getTime() >= startDate);
        }

        // Filtrer par date de fin si spécifiée
        if (filters.endDate) {
            const endDate = new Date(filters.endDate).getTime();
            transactions = transactions.filter(t => new Date(t.date).getTime() <= endDate);
        }

        // Filtrer par montant minimum si spécifié
        if (filters.minAmount !== undefined) {
            transactions = transactions.filter(t => t.amount >= filters.minAmount);
        }

        // Filtrer par montant maximum si spécifié
        if (filters.maxAmount !== undefined) {
            transactions = transactions.filter(t => t.amount <= filters.maxAmount);
        }

        // Filtrer par statut si spécifié
        if (filters.status) {
            transactions = transactions.filter(t => t.status === filters.status);
        }

        // Rechercher dans la description
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            transactions = transactions.filter(t =>
                t.description.toLowerCase().includes(searchTerm)
            );
        }

        // Trier par date (plus récent d'abord)
        transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        // Appliquer la pagination si spécifiée
        if (filters.skip !== undefined && filters.limit !== undefined) {
            transactions = transactions.slice(filters.skip, filters.skip + filters.limit);
        }

        return transactions;
    };

    /**
     * Récupère une seule transaction
     */
    const getTransactionById = (accountId, transactionId) => {
        const transactions = Storage.getTransactionsByAccount(accountId);
        return transactions.find(t => t.id === transactionId);
    };

    /**
     * Compte le total des transactions avec filtrage optionnel
     */
    const countTransactions = (accountId, filters = {}) => {
        const transactions = getTransactions(accountId, filters);
        return transactions.length;
    };

    /**
     * Récupère les statistiques de transactions
     */
    const getTransactionStats = (accountId, filters = {}) => {
        const transactions = getTransactions(accountId, filters);

        const stats = {
            count: transactions.length,
            totalIncome: 0,
            totalExpense: 0,
            net: 0,
            byType: {},
            byMonth: {}
        };

        transactions.forEach(tx => {
            // Compter par type
            if (!stats.byType[tx.type]) {
                stats.byType[tx.type] = { count: 0, amount: 0 };
            }
            stats.byType[tx.type].count += 1;
            stats.byType[tx.type].amount += tx.amount;

            // Compter par mois
            const monthKey = new Date(tx.date).toISOString().slice(0, 7); // YYYY-MM
            if (!stats.byMonth[monthKey]) {
                stats.byMonth[monthKey] = { income: 0, expense: 0 };
            }

            // Calculer revenu vs dépense
            if (tx.type === 'deposit' || (tx.type === 'transfer' && tx.sourceAccount === undefined)) {
                stats.totalIncome += tx.amount;
                stats.byMonth[monthKey].income += tx.amount;
            } else {
                stats.totalExpense += tx.amount;
                stats.byMonth[monthKey].expense += tx.amount;
            }
        });

        stats.net = stats.totalIncome - stats.totalExpense;
        return stats;
    };

    /**
     * Exporte les transactions en CSV
     */
    const exportToCSV = (accountId, filters = {}) => {
        const account = Storage.getAccountById(accountId);
        if (!account) {
            return { success: false, error: 'Compte non trouvé' };
        }

        const transactions = getTransactions(accountId, filters);

        // En-têtes CSV
        const headers = ['Date', 'Type', 'Description', 'Montant', 'Statut', 'Solde après transaction'];
        const rows = [headers.join(',')];

        // Recalculer les soldes après chaque transaction
        let runningBalance = account.balance;
        const allTransactions = Storage.getTransactionsByAccount(accountId);
        allTransactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        // Calculer le solde initial
        allTransactions.forEach(tx => {
            if (tx.type === 'deposit' || (tx.type === 'transfer' && tx.sourceAccount === undefined)) {
                runningBalance -= tx.amount;
            } else {
                runningBalance += tx.amount;
            }
        });

        // Ajouter chaque transaction
        transactions.forEach(tx => {
            const date = formatDate(new Date(tx.date));
            const type = getTransactionTypeLabel(tx.type);
            const description = tx.description;
            const amount = Accounts.formatCurrency(tx.amount, account.currency);
            const status = getTransactionStatusLabel(tx.status);

            // Calculer le solde après chaque transaction
            if (tx.type === 'deposit' || (tx.type === 'transfer' && tx.sourceAccount === undefined)) {
                runningBalance += tx.amount;
            } else {
                runningBalance -= tx.amount;
            }

            const balance = Accounts.formatCurrency(runningBalance, account.currency);

            const row = [date, type, description, amount, status, balance].map(cell => {
                // Echapper les guillemets dans les cellules
                return '"' + String(cell).replace(/"/g, '""') + '"';
            }).join(',');

            rows.push(row);
        });

        const csv = rows.join('\n');
        return { success: true, csv: csv, filename: `transactions_${accountId}_${new Date().toISOString().slice(0, 10)}.csv` };
    };

    /**
     * Simule un paiement de facture
     */
    const simulatePayment = (accountId, amount, beneficiary, reference) => {
        const account = Storage.getAccountById(accountId);
        if (!account) {
            return { success: false, error: 'Compte non trouvé' };
        }

        if (account.status !== 'active') {
            return { success: false, error: 'Le compte est inactif' };
        }

        if (amount <= 0) {
            return { success: false, error: 'Le montant doit être positif' };
        }

        if (account.balance < amount) {
            return { success: false, error: 'Solde insuffisant' };
        }

        account.balance -= amount;
        Storage.saveAccount(account);

        const transaction = {
            id: Storage.generateId(),
            accountId: accountId,
            type: 'payment',
            amount: amount,
            description: `Paiement vers ${beneficiary} - Réf: ${reference}`,
            date: new Date().toISOString(),
            status: 'completed',
            beneficiary: beneficiary,
            reference: reference
        };

        Storage.saveTransaction(accountId, transaction);
        return { success: true, transaction: transaction, newBalance: account.balance };
    };

    /**
     * Formate une date
     */
    const formatDate = (date) => {
        return date.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    };

    /**
     * Récupère le label du type de transaction
     */
    const getTransactionTypeLabel = (type) => {
        const labels = {
            'deposit': 'Dépôt',
            'withdrawal': 'Retrait',
            'transfer': 'Virement',
            'payment': 'Paiement',
            'fee': 'Frais'
        };
        return labels[type] || type;
    };

    /**
     * Récupère le label du statut de transaction
     */
    const getTransactionStatusLabel = (status) => {
        const labels = {
            'pending': 'En attente',
            'completed': 'Complété',
            'failed': 'Échoué',
            'cancelled': 'Annulé'
        };
        return labels[status] || status;
    };

    /**
     * Récupère la classe CSS du type de transaction
     */
    const getTransactionTypeClass = (type) => {
        const classes = {
            'deposit': 'type-deposit',
            'withdrawal': 'type-withdrawal',
            'transfer': 'type-transfer',
            'payment': 'type-payment',
            'fee': 'type-fee'
        };
        return classes[type] || 'type-default';
    };

    /**
     * Récupère l'icône du type de transaction
     */
    const getTransactionTypeIcon = (type) => {
        const icons = {
            'deposit': '💰',
            'withdrawal': '🏧',
            'transfer': '💸',
            'payment': '💳',
            'fee': '📋'
        };
        return icons[type] || '📝';
    };

    return {
        getTransactions,
        getTransactionById,
        countTransactions,
        getTransactionStats,
        exportToCSV,
        simulatePayment,
        formatDate,
        getTransactionTypeLabel,
        getTransactionStatusLabel,
        getTransactionTypeClass,
        getTransactionTypeIcon
    };
})();
