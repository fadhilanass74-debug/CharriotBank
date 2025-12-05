/**
 * Module de gestion des cartes
 * Gère les cartes bancaires et leurs statuts
 */

const Cards = (() => {
    /**
     * Récupère les cartes d'un compte
     */
    const getCardsByAccount = (accountId) => {
        return Storage.getCardsByAccount(accountId);
    };

    /**
     * Récupère une carte par ID
     */
    const getCardById = (cardId) => {
        const user = Auth.getCurrentUser();
        if (!user) return null;

        const accounts = Storage.getAccountsByUser(user.id);
        for (const account of accounts) {
            const card = Storage.getCardsByAccount(account.id).find(c => c.id === cardId);
            if (card) return card;
        }
        return null;
    };

    /**
     * Crée une nouvelle carte pour un compte
     */
    const createCard = (accountId, cardType = 'visa') => {
        const account = Storage.getAccountById(accountId);
        if (!account) {
            return { success: false, error: 'Compte non trouvé' };
        }

        const card = {
            id: Storage.generateId(),
            accountId: accountId,
            cardNumber: generateCardNumber(),
            cardType: cardType, // 'visa', 'mastercard', 'amex'
            holder: Auth.getCurrentUser()?.name || 'CARD HOLDER',
            expiryDate: generateExpiryDate(),
            cvv: Math.floor(100 + Math.random() * 900).toString(),
            status: 'active',
            createdAt: new Date().toISOString(),
            dailyLimit: 1000,
            monthlyLimit: 5000,
            spentToday: 0,
            spentThisMonth: 0
        };

        Storage.saveCard(card);
        return { success: true, card: card };
    };

    /**
     * Active ou désactive une carte
     */
    const toggleCardStatus = (cardId) => {
        const card = getCardById(cardId);
        if (!card) {
            return { success: false, error: 'Carte non trouvée' };
        }

        card.status = card.status === 'active' ? 'blocked' : 'active';
        Storage.saveCard(card);

        return {
            success: true,
            card: card,
            message: `Carte ${card.status === 'active' ? 'débloquée' : 'bloquée'} avec succès`
        };
    };

    /**
     * Bloque une carte
     */
    const blockCard = (cardId, reason = 'Bloqage utilisateur') => {
        const card = getCardById(cardId);
        if (!card) {
            return { success: false, error: 'Carte non trouvée' };
        }

        card.status = 'blocked';
        card.blockedReason = reason;
        card.blockedDate = new Date().toISOString();
        Storage.saveCard(card);

        return { success: true, card: card };
    };

    /**
     * Débloque une carte
     */
    const unblockCard = (cardId) => {
        const card = getCardById(cardId);
        if (!card) {
            return { success: false, error: 'Carte non trouvée' };
        }

        card.status = 'active';
        delete card.blockedReason;
        delete card.blockedDate;
        Storage.saveCard(card);

        return { success: true, card: card };
    };

    /**
     * Change les limites de dépense d'une carte
     */
    const setCardLimits = (cardId, dailyLimit, monthlyLimit) => {
        const card = getCardById(cardId);
        if (!card) {
            return { success: false, error: 'Carte non trouvée' };
        }

        if (dailyLimit <= 0 || monthlyLimit <= 0) {
            return { success: false, error: 'Les limites doivent être positives' };
        }

        card.dailyLimit = dailyLimit;
        card.monthlyLimit = monthlyLimit;
        Storage.saveCard(card);

        return { success: true, card: card };
    };

    /**
     * Simule une dépense avec la carte
     */
    const simulateTransaction = (cardId, amount, merchant) => {
        const card = getCardById(cardId);
        if (!card) {
            return { success: false, error: 'Carte non trouvée' };
        }

        if (card.status !== 'active') {
            return { success: false, error: 'La carte est bloquée' };
        }

        if (amount <= 0) {
            return { success: false, error: 'Le montant doit être positif' };
        }

        // Vérifier les limites
        if (amount > card.dailyLimit - card.spentToday) {
            return { success: false, error: 'Limite de dépense quotidienne dépassée' };
        }

        if (amount > card.monthlyLimit - card.spentThisMonth) {
            return { success: false, error: 'Limite de dépense mensuelle dépassée' };
        }

        const account = Storage.getAccountById(card.accountId);
        if (!account || account.balance < amount) {
            return { success: false, error: 'Solde insuffisant' };
        }

        // Effectuer la dépense
        account.balance -= amount;
        card.spentToday += amount;
        card.spentThisMonth += amount;

        Storage.saveAccount(account);
        Storage.saveCard(card);

        // Créer une transaction
        const transaction = {
            id: Storage.generateId(),
            accountId: card.accountId,
            type: 'payment',
            amount: amount,
            description: `Paiement par carte - ${merchant}`,
            date: new Date().toISOString(),
            status: 'completed',
            cardId: cardId,
            merchant: merchant
        };

        Storage.saveTransaction(card.accountId, transaction);

        return {
            success: true,
            transaction: transaction,
            newBalance: account.balance,
            remainingDailyLimit: card.dailyLimit - card.spentToday
        };
    };

    /**
     * Réinitialise les compteurs de dépense quotidien
     */
    const resetDailySpend = (cardId) => {
        const card = getCardById(cardId);
        if (!card) return;
        card.spentToday = 0;
        Storage.saveCard(card);
    };

    /**
     * Réinitialise les compteurs de dépense mensuel
     */
    const resetMonthlySpend = (cardId) => {
        const card = getCardById(cardId);
        if (!card) return;
        card.spentThisMonth = 0;
        Storage.saveCard(card);
    };

    /**
     * Récupère le statut de la carte en français
     */
    const getCardStatusLabel = (status) => {
        const labels = {
            'active': 'Active',
            'blocked': 'Bloquée',
            'expired': 'Expirée',
            'cancelled': 'Annulée'
        };
        return labels[status] || status;
    };

    /**
     * Formate le numéro de carte (masque les chiffres)
     */
    const formatCardNumber = (cardNumber) => {
        const last4 = cardNumber.slice(-4);
        return `•••• •••• •••• ${last4}`;
    };

    /**
     * Génère un numéro de carte fictif
     */
    const generateCardNumber = () => {
        let cardNumber = '';
        for (let i = 0; i < 4; i++) {
            cardNumber += Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        }
        return cardNumber;
    };

    /**
     * Génère une date d'expiration
     */
    const generateExpiryDate = () => {
        const today = new Date();
        const expiryYear = today.getFullYear() + 5;
        const expiryMonth = (today.getMonth() + 1).toString().padStart(2, '0');
        return `${expiryMonth}/${expiryYear.toString().slice(-2)}`;
    };

    /**
     * Récupère l'icône de la carte
     */
    const getCardIcon = (cardType) => {
        const icons = {
            'visa': '💳',
            'mastercard': '💳',
            'amex': '🎫'
        };
        return icons[cardType] || '💳';
    };

    return {
        getCardsByAccount,
        getCardById,
        createCard,
        toggleCardStatus,
        blockCard,
        unblockCard,
        setCardLimits,
        simulateTransaction,
        resetDailySpend,
        resetMonthlySpend,
        getCardStatusLabel,
        formatCardNumber,
        generateCardNumber,
        generateExpiryDate,
        getCardIcon
    };
})();
