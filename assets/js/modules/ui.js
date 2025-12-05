/**
 * Module d'interface utilisateur
 * Gère le rendu des différentes pages et l'interaction avec l'utilisateur
 */

const UI = (() => {
    /**
     * Affiche la page dashboard
     */
    const showDashboard = () => {
        const user = Auth.getCurrentUser();
        if (!user) return;

        const accounts = Accounts.getUserAccounts();
        let html = '<div class="page dashboard">';

        // En-tête
        html += `
            <div class="page-header">
                <h1>Dashboard</h1>
                <p>Bienvenue, ${escapeHtml(user.name)} !</p>
            </div>

            <div class="dashboard-grid">
        `;

        // Résumé rapide
        let totalBalance = 0;
        accounts.forEach(acc => {
            totalBalance += acc.balance;
        });

        html += `
            <div class="summary-card">
                <h3>Solde Total</h3>
                <p class="summary-amount">${Accounts.formatCurrency(totalBalance)}</p>
                <p class="summary-count">${accounts.length} compte(s)</p>
            </div>
        `;

        // Comptes
        accounts.forEach(account => {
            const stats = Accounts.getAccountStats(account.id);
            html += `
                <div class="account-card" data-account-id="${account.id}">
                    <div class="account-header">
                        <h3>${escapeHtml(account.name)}</h3>
                        <span class="badge badge-${account.type}">${account.type === 'current' ? 'Courant' : 'Épargne'}</span>
                    </div>
                    <div class="account-balance">
                        <span class="label">Solde</span>
                        <span class="amount">${Accounts.formatCurrency(account.balance)}</span>
                    </div>
                    <div class="account-info">
                        <p><strong>IBAN:</strong> ${account.iban.slice(0, 4)}...${account.iban.slice(-4)}</p>
                        <p><strong>Transactions:</strong> ${stats.totalTransactions}</p>
                    </div>
                    <button class="btn btn-sm btn-secondary view-details" data-account-id="${account.id}">Voir détails</button>
                </div>
            `;
        });

        html += '</div>';

        // Actions rapides
        html += `
            <div class="actions-section">
                <h3>Actions Rapides</h3>
                <div class="actions-grid">
                    <button class="btn btn-primary action-btn" data-action="transfer">💸 Virement</button>
                    <button class="btn btn-primary action-btn" data-action="deposit">💰 Dépôt</button>
                    <button class="btn btn-primary action-btn" data-action="withdraw">🏧 Retrait</button>
                    <button class="btn btn-primary action-btn" data-action="accounts">💳 Gérer Comptes</button>
                </div>
            </div>
        `;

        html += '</div>';

        const content = document.getElementById('page-content');
        content.innerHTML = html;

        // Event listeners
        document.querySelectorAll('.view-details').forEach(btn => {
            btn.addEventListener('click', () => {
                const accountId = btn.dataset.accountId;
                showAccountDetails(accountId);
            });
        });

        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                if (action === 'transfer') showTransfer();
                else if (action === 'deposit') showDeposit();
                else if (action === 'withdraw') showWithdraw();
                else if (action === 'accounts') showAccounts();
            });
        });
    };

    /**
     * Affiche les détails d'un compte
     */
    const showAccountDetails = (accountId) => {
        const account = Storage.getAccountById(accountId);
        if (!account) {
            Notifications.error('Compte non trouvé');
            return;
        }

        const transactions = Transactions.getTransactions(accountId, { limit: 10, skip: 0 });
        const stats = Accounts.getAccountStats(accountId);
        const cards = Cards.getCardsByAccount(accountId);

        let html = '<div class="page account-details">';

        // En-tête
        html += `
            <div class="page-header">
                <a href="#" class="back-btn" onclick="UI.showDashboard()">&larr; Retour</a>
                <h1>${escapeHtml(account.name)}</h1>
            </div>

            <div class="account-detail-grid">
                <div class="detail-card">
                    <h3>Informations Compte</h3>
                    <div class="info-row">
                        <span class="label">Solde actuel:</span>
                        <span class="value">${Accounts.formatCurrency(account.balance)}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">IBAN:</span>
                        <span class="value mono">${account.iban}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Statut:</span>
                        <span class="value badge badge-${account.status}">${account.status}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Type:</span>
                        <span class="value">${account.type === 'current' ? 'Compte Courant' : 'Compte Épargne'}</span>
                    </div>
                </div>

                <div class="detail-card">
                    <h3>Statistiques</h3>
                    <div class="info-row">
                        <span class="label">Total transactions:</span>
                        <span class="value">${stats.totalTransactions}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Revenus:</span>
                        <span class="value text-success">${Accounts.formatCurrency(stats.totalIncome)}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Dépenses:</span>
                        <span class="value text-danger">${Accounts.formatCurrency(stats.totalExpense)}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Net:</span>
                        <span class="value">${Accounts.formatCurrency(stats.net)}</span>
                    </div>
                </div>
            </div>

            ${cards.length > 0 ? `
                <div class="cards-section">
                    <h3>Cartes associées</h3>
                    <div class="cards-grid">
                        ${cards.map(card => `
                            <div class="card-item" data-card-id="${card.id}">
                                <div class="card-header">
                                    <span>${Cards.getCardIcon(card.cardType)}</span>
                                    <span class="status badge badge-${card.status}">${Cards.getCardStatusLabel(card.status)}</span>
                                </div>
                                <div class="card-number">${Cards.formatCardNumber(card.cardNumber)}</div>
                                <div class="card-holder">${escapeHtml(card.holder)}</div>
                                <div class="card-expiry">Expire: ${card.expiryDate}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <div class="transactions-section">
                <h3>Dernières transactions</h3>
                ${transactions.length > 0 ? `
                    <table class="transactions-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Type</th>
                                <th>Description</th>
                                <th>Montant</th>
                                <th>Statut</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${transactions.map(tx => `
                                <tr class="${Transactions.getTransactionTypeClass(tx.type)}">
                                    <td>${Transactions.formatDate(new Date(tx.date))}</td>
                                    <td>${Transactions.getTransactionTypeIcon(tx.type)} ${Transactions.getTransactionTypeLabel(tx.type)}</td>
                                    <td>${escapeHtml(tx.description)}</td>
                                    <td>${Accounts.formatCurrency(tx.amount)}</td>
                                    <td><span class="badge badge-${tx.status}">${Transactions.getTransactionStatusLabel(tx.status)}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                ` : `<p class="empty-state">Aucune transaction</p>`}
            </div>
        </div>`;

        const content = document.getElementById('page-content');
        content.innerHTML = html;
    };

    /**
     * Affiche le formulaire de virement
     */
    const showTransfer = () => {
        const accounts = Accounts.getUserAccounts();

        if (accounts.length < 2) {
            Notifications.warning('Vous avez besoin d\'au moins 2 comptes pour effectuer un virement');
            setTimeout(() => showDashboard(), 1500);
            return;
        }

        let html = '<div class="page transfer-page">';

        html += `
            <div class="page-header">
                <a href="#" class="back-btn" onclick="UI.showDashboard()">&larr; Retour</a>
                <h1>Effectuer un Virement</h1>
            </div>

            <form id="transfer-form" class="form-card">
                <div class="form-group">
                    <label for="transfer-from">Depuis le compte:</label>
                    <select id="transfer-from" required>
                        <option value="">-- Sélectionner --</option>
                        ${accounts.map(acc => `
                            <option value="${acc.id}">
                                ${escapeHtml(acc.name)} (${Accounts.formatCurrency(acc.balance)})
                            </option>
                        `).join('')}
                    </select>
                </div>

                <div class="form-group">
                    <label for="transfer-to">Vers le compte:</label>
                    <select id="transfer-to" required>
                        <option value="">-- Sélectionner --</option>
                        ${accounts.map(acc => `
                            <option value="${acc.id}">
                                ${escapeHtml(acc.name)} (${Accounts.formatCurrency(acc.balance)})
                            </option>
                        `).join('')}
                    </select>
                </div>

                <div class="form-group">
                    <label for="transfer-amount">Montant (EUR):</label>
                    <input type="number" id="transfer-amount" min="0.01" step="0.01" required placeholder="100.00">
                </div>

                <div class="form-group">
                    <label for="transfer-description">Description (optionnel):</label>
                    <input type="text" id="transfer-description" placeholder="Description du virement">
                </div>

                <button type="submit" class="btn btn-primary btn-block">Effectuer le virement</button>
            </form>
        </div>`;

        const content = document.getElementById('page-content');
        content.innerHTML = html;

        document.getElementById('transfer-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const fromId = document.getElementById('transfer-from').value;
            const toId = document.getElementById('transfer-to').value;
            const amount = parseFloat(document.getElementById('transfer-amount').value);
            const description = document.getElementById('transfer-description').value;

            if (fromId === toId) {
                Notifications.error('Sélectionnez deux comptes différents');
                return;
            }

            const result = Accounts.transfer(fromId, toId, amount, description || 'Virement');

            if (result.success) {
                Notifications.success(result.message);
                setTimeout(() => showDashboard(), 1500);
            } else {
                Notifications.error(result.error);
            }
        });
    };

    /**
     * Affiche le formulaire de dépôt
     */
    const showDeposit = () => {
        const accounts = Accounts.getUserAccounts();

        let html = '<div class="page deposit-page">';

        html += `
            <div class="page-header">
                <a href="#" class="back-btn" onclick="UI.showDashboard()">&larr; Retour</a>
                <h1>Effectuer un Dépôt</h1>
            </div>

            <form id="deposit-form" class="form-card">
                <div class="form-group">
                    <label for="deposit-account">Sur le compte:</label>
                    <select id="deposit-account" required>
                        <option value="">-- Sélectionner --</option>
                        ${accounts.map(acc => `
                            <option value="${acc.id}">
                                ${escapeHtml(acc.name)} (${Accounts.formatCurrency(acc.balance)})
                            </option>
                        `).join('')}
                    </select>
                </div>

                <div class="form-group">
                    <label for="deposit-amount">Montant (EUR):</label>
                    <input type="number" id="deposit-amount" min="0.01" step="0.01" required placeholder="100.00">
                </div>

                <div class="form-group">
                    <label for="deposit-description">Description (optionnel):</label>
                    <input type="text" id="deposit-description" placeholder="Source du dépôt">
                </div>

                <button type="submit" class="btn btn-primary btn-block">Confirmer le dépôt</button>
            </form>
        </div>`;

        const content = document.getElementById('page-content');
        content.innerHTML = html;

        document.getElementById('deposit-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const accountId = document.getElementById('deposit-account').value;
            const amount = parseFloat(document.getElementById('deposit-amount').value);
            const description = document.getElementById('deposit-description').value;

            const result = Accounts.deposit(accountId, amount, description || 'Dépôt');

            if (result.success) {
                Notifications.success(`Dépôt de ${Accounts.formatCurrency(amount)} effectué`);
                setTimeout(() => showDashboard(), 1500);
            } else {
                Notifications.error(result.error);
            }
        });
    };

    /**
     * Affiche le formulaire de retrait
     */
    const showWithdraw = () => {
        const accounts = Accounts.getUserAccounts();

        let html = '<div class="page withdraw-page">';

        html += `
            <div class="page-header">
                <a href="#" class="back-btn" onclick="UI.showDashboard()">&larr; Retour</a>
                <h1>Effectuer un Retrait</h1>
            </div>

            <form id="withdraw-form" class="form-card">
                <div class="form-group">
                    <label for="withdraw-account">Du compte:</label>
                    <select id="withdraw-account" required>
                        <option value="">-- Sélectionner --</option>
                        ${accounts.map(acc => `
                            <option value="${acc.id}">
                                ${escapeHtml(acc.name)} (${Accounts.formatCurrency(acc.balance)})
                            </option>
                        `).join('')}
                    </select>
                </div>

                <div class="form-group">
                    <label for="withdraw-amount">Montant (EUR):</label>
                    <input type="number" id="withdraw-amount" min="0.01" step="0.01" required placeholder="100.00">
                </div>

                <div class="form-group">
                    <label for="withdraw-description">Description (optionnel):</label>
                    <input type="text" id="withdraw-description" placeholder="Motif du retrait">
                </div>

                <button type="submit" class="btn btn-primary btn-block">Confirmer le retrait</button>
            </form>
        </div>`;

        const content = document.getElementById('page-content');
        content.innerHTML = html;

        document.getElementById('withdraw-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const accountId = document.getElementById('withdraw-account').value;
            const amount = parseFloat(document.getElementById('withdraw-amount').value);
            const description = document.getElementById('withdraw-description').value;

            const result = Accounts.withdraw(accountId, amount, description || 'Retrait');

            if (result.success) {
                Notifications.success(`Retrait de ${Accounts.formatCurrency(amount)} effectué`);
                setTimeout(() => showDashboard(), 1500);
            } else {
                Notifications.error(result.error);
            }
        });
    };

    /**
     * Affiche la liste des comptes
     */
    const showAccounts = () => {
        const accounts = Accounts.getUserAccounts();

        let html = '<div class="page accounts-page">';

        html += `
            <div class="page-header">
                <a href="#" class="back-btn" onclick="UI.showDashboard()">&larr; Retour</a>
                <h1>Mes Comptes</h1>
                <button class="btn btn-primary btn-sm" id="create-account-btn">➕ Créer un compte</button>
            </div>

            <div class="accounts-list">
                ${accounts.map(account => {
                    const stats = Accounts.getAccountStats(account.id);
                    return `
                        <div class="account-row" data-account-id="${account.id}">
                            <div class="account-info-col">
                                <h3>${escapeHtml(account.name)}</h3>
                                <p>${account.type === 'current' ? 'Compte Courant' : 'Compte Épargne'}</p>
                                <p class="mono">${account.iban}</p>
                            </div>
                            <div class="account-balance-col">
                                <p class="balance">${Accounts.formatCurrency(account.balance)}</p>
                            </div>
                            <div class="account-status-col">
                                <span class="badge badge-${account.status}">${account.status}</span>
                            </div>
                            <div class="account-actions-col">
                                <button class="btn btn-sm btn-secondary view-account" data-account-id="${account.id}">Voir</button>
                                <button class="btn btn-sm btn-danger deactivate-account" data-account-id="${account.id}">Désactiver</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>`;

        const content = document.getElementById('page-content');
        content.innerHTML = html;

        document.getElementById('create-account-btn')?.addEventListener('click', showCreateAccount);

        document.querySelectorAll('.view-account').forEach(btn => {
            btn.addEventListener('click', () => {
                showAccountDetails(btn.dataset.accountId);
            });
        });

        document.querySelectorAll('.deactivate-account').forEach(btn => {
            btn.addEventListener('click', () => {
                const accountId = btn.dataset.accountId;
                Notifications.confirm('Êtes-vous sûr de vouloir désactiver ce compte ?', () => {
                    const result = Accounts.updateAccountStatus(accountId, 'inactive');
                    if (result.success) {
                        Notifications.success('Compte désactivé');
                        showAccounts();
                    } else {
                        Notifications.error(result.error);
                    }
                });
            });
        });
    };

    /**
     * Affiche le formulaire de création de compte
     */
    const showCreateAccount = () => {
        let html = '<div class="page create-account-page">';

        html += `
            <div class="page-header">
                <a href="#" class="back-btn" onclick="UI.showAccounts()">&larr; Retour</a>
                <h1>Créer un Nouveau Compte</h1>
            </div>

            <form id="create-account-form" class="form-card">
                <div class="form-group">
                    <label for="account-name">Nom du compte:</label>
                    <input type="text" id="account-name" required placeholder="Ex: Compte Épargne">
                </div>

                <div class="form-group">
                    <label for="account-type">Type de compte:</label>
                    <select id="account-type" required>
                        <option value="current">Compte Courant</option>
                        <option value="savings">Compte Épargne</option>
                    </select>
                </div>

                <button type="submit" class="btn btn-primary btn-block">Créer le compte</button>
            </form>
        </div>`;

        const content = document.getElementById('page-content');
        content.innerHTML = html;

        document.getElementById('create-account-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('account-name').value;
            const type = document.getElementById('account-type').value;

            const result = Accounts.createAccount(name, type);

            if (result.success) {
                Notifications.success('Compte créé avec succès');
                setTimeout(() => showAccounts(), 1500);
            } else {
                Notifications.error(result.error);
            }
        });
    };

    /**
     * Affiche l'historique des transactions
     */
    const showTransactions = () => {
        const accounts = Accounts.getUserAccounts();

        let html = '<div class="page transactions-page">';

        html += `
            <div class="page-header">
                <h1>Historique des Transactions</h1>
            </div>

            <div class="filters-section">
                <div class="filter-group">
                    <label for="filter-account">Compte:</label>
                    <select id="filter-account">
                        <option value="">-- Tous les comptes --</option>
                        ${accounts.map(acc => `
                            <option value="${acc.id}">
                                ${escapeHtml(acc.name)} (${Accounts.formatCurrency(acc.balance)})
                            </option>
                        `).join('')}
                    </select>
                </div>

                <div class="filter-group">
                    <label for="filter-type">Type:</label>
                    <select id="filter-type">
                        <option value="">-- Tous --</option>
                        <option value="deposit">Dépôt</option>
                        <option value="withdrawal">Retrait</option>
                        <option value="transfer">Virement</option>
                        <option value="payment">Paiement</option>
                    </select>
                </div>

                <div class="filter-group">
                    <label for="filter-search">Recherche:</label>
                    <input type="text" id="filter-search" placeholder="Rechercher une description...">
                </div>

                <button class="btn btn-secondary" id="apply-filters">Appliquer les filtres</button>
                <button class="btn btn-secondary" id="export-csv">Exporter en CSV</button>
            </div>

            <div id="transactions-container"></div>
        </div>`;

        const content = document.getElementById('page-content');
        content.innerHTML = html;

        // Charger les transactions du premier compte par défaut
        if (accounts.length > 0) {
            loadTransactions(accounts[0].id);
        }

        document.getElementById('apply-filters').addEventListener('click', () => {
            const accountId = document.getElementById('filter-account').value || accounts[0]?.id;
            loadTransactions(accountId);
        });

        document.getElementById('export-csv').addEventListener('click', () => {
            const accountId = document.getElementById('filter-account').value || accounts[0]?.id;
            const result = Transactions.exportToCSV(accountId);
            if (result.success) {
                downloadCSV(result.csv, result.filename);
                Notifications.success('Fichier téléchargé');
            } else {
                Notifications.error(result.error);
            }
        });
    };

    /**
     * Charge et affiche les transactions d'un compte
     */
    const loadTransactions = (accountId) => {
        const transactions = Transactions.getTransactions(accountId);
        let html = '';

        if (transactions.length === 0) {
            html = '<p class="empty-state">Aucune transaction</p>';
        } else {
            html = `
                <table class="transactions-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Type</th>
                            <th>Description</th>
                            <th>Montant</th>
                            <th>Statut</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${transactions.map(tx => `
                            <tr class="${Transactions.getTransactionTypeClass(tx.type)}">
                                <td>${Transactions.formatDate(new Date(tx.date))}</td>
                                <td>${Transactions.getTransactionTypeIcon(tx.type)} ${Transactions.getTransactionTypeLabel(tx.type)}</td>
                                <td>${escapeHtml(tx.description)}</td>
                                <td>${Accounts.formatCurrency(tx.amount)}</td>
                                <td><span class="badge badge-${tx.status}">${Transactions.getTransactionStatusLabel(tx.status)}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            `;
        }

        document.getElementById('transactions-container').innerHTML = html;
    };

    /**
     * Affiche la page des cartes
     */
    const showCards = () => {
        const accounts = Accounts.getUserAccounts();

        let html = '<div class="page cards-page">';

        html += `
            <div class="page-header">
                <h1>Mes Cartes Bancaires</h1>
            </div>

            <div class="cards-container">
        `;

        accounts.forEach(account => {
            const cards = Cards.getCardsByAccount(account.id);

            if (cards.length === 0) {
                html += `
                    <div class="account-cards">
                        <h3>${escapeHtml(account.name)}</h3>
                        <p class="empty-state">Aucune carte</p>
                        <button class="btn btn-primary btn-sm create-card" data-account-id="${account.id}">➕ Créer une carte</button>
                    </div>
                `;
            } else {
                html += `
                    <div class="account-cards">
                        <h3>${escapeHtml(account.name)}</h3>
                        <div class="cards-grid">
                            ${cards.map(card => `
                                <div class="card-display" data-card-id="${card.id}">
                                    <div class="card-top">
                                        <span class="card-type">${card.cardType.toUpperCase()}</span>
                                        <span class="card-status badge badge-${card.status}">${Cards.getCardStatusLabel(card.status)}</span>
                                    </div>
                                    <div class="card-number">
                                        ${Cards.formatCardNumber(card.cardNumber)}
                                    </div>
                                    <div class="card-bottom">
                                        <div>
                                            <span class="label">Titulaire</span>
                                            <p>${escapeHtml(card.holder)}</p>
                                        </div>
                                        <div>
                                            <span class="label">Expire</span>
                                            <p>${card.expiryDate}</p>
                                        </div>
                                    </div>
                                    <div class="card-actions">
                                        <button class="btn btn-sm btn-secondary toggle-card" data-card-id="${card.id}">
                                            ${card.status === 'active' ? 'Bloquer' : 'Débloquer'}
                                        </button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <button class="btn btn-primary btn-sm create-card" data-account-id="${account.id}">➕ Créer une carte</button>
                    </div>
                `;
            }
        });

        html += '</div></div>';

        const content = document.getElementById('page-content');
        content.innerHTML = html;

        document.querySelectorAll('.toggle-card').forEach(btn => {
            btn.addEventListener('click', () => {
                const cardId = btn.dataset.cardId;
                const result = Cards.toggleCardStatus(cardId);
                if (result.success) {
                    Notifications.success(result.message);
                    showCards();
                } else {
                    Notifications.error(result.error);
                }
            });
        });

        document.querySelectorAll('.create-card').forEach(btn => {
            btn.addEventListener('click', () => {
                const accountId = btn.dataset.accountId;
                const result = Cards.createCard(accountId);
                if (result.success) {
                    Notifications.success('Carte créée avec succès');
                    showCards();
                } else {
                    Notifications.error(result.error);
                }
            });
        });
    };

    /**
     * Affiche la page des paramètres
     */
    const showSettings = () => {
        const user = Auth.getCurrentUser();

        let html = '<div class="page settings-page">';

        html += `
            <div class="page-header">
                <h1>Paramètres</h1>
            </div>

            <div class="settings-grid">
                <div class="settings-card">
                    <h3>Informations Personnelles</h3>
                    <div class="info-row">
                        <span class="label">Nom:</span>
                        <span class="value">${escapeHtml(user.name)}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Email:</span>
                        <span class="value">${escapeHtml(user.email)}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Compte créé le:</span>
                        <span class="value">${Transactions.formatDate(new Date(user.createdAt))}</span>
                    </div>
                </div>

                <div class="settings-card">
                    <h3>Préférences</h3>
                    <div class="form-group">
                        <label for="language">Langue:</label>
                        <select id="language">
                            <option value="fr" ${user.settings.language === 'fr' ? 'selected' : ''}>Français</option>
                            <option value="en" ${user.settings.language === 'en' ? 'selected' : ''}>Anglais</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>
                            <input type="checkbox" id="notifications-enabled" ${user.settings.notifications ? 'checked' : ''}>
                            Activer les notifications
                        </label>
                    </div>

                    <button class="btn btn-primary btn-sm" id="save-settings">Enregistrer les préférences</button>
                </div>

                <div class="settings-card">
                    <h3>Sécurité</h3>
                    <button class="btn btn-secondary btn-block" id="enable-mfa">
                        ${user.settings.mfaEnabled ? '🔓 Désactiver l\'authentification à 2 facteurs' : '🔐 Activer l\'authentification à 2 facteurs'}
                    </button>
                    <button class="btn btn-danger btn-block" id="logout-btn-settings">Déconnexion</button>
                </div>
            </div>
        </div>`;

        const content = document.getElementById('page-content');
        content.innerHTML = html;

        document.getElementById('save-settings').addEventListener('click', () => {
            const language = document.getElementById('language').value;
            const notifications = document.getElementById('notifications-enabled').checked;

            const result = Auth.updateSettings({
                language: language,
                notifications: notifications
            });

            if (result.success) {
                Notifications.success('Préférences enregistrées');
            } else {
                Notifications.error(result.error);
            }
        });

        document.getElementById('enable-mfa').addEventListener('click', () => {
            const newMFAState = !user.settings.mfaEnabled;
            Auth.updateSettings({ mfaEnabled: newMFAState });
            Notifications.info(newMFAState ? 'Authentification 2FA activée' : 'Authentification 2FA désactivée');
            setTimeout(() => showSettings(), 1500);
        });

        document.getElementById('logout-btn-settings').addEventListener('click', () => {
            Auth.logout();
            location.reload();
        });
    };

    /**
     * Échappe les caractères HTML
     */
    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    /**
     * Télécharge un fichier CSV
     */
    const downloadCSV = (csv, filename) => {
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return {
        showDashboard,
        showAccountDetails,
        showTransfer,
        showDeposit,
        showWithdraw,
        showAccounts,
        showCreateAccount,
        showTransactions,
        showCards,
        showSettings,
        escapeHtml,
        downloadCSV
    };
})();
