/**
 * Module de notifications (toasts)
 * Gère l'affichage des notifications utilisateur
 */

const Notifications = (() => {
    const TOAST_TIMEOUT = 5000; // 5 secondes

    /**
     * Types de notifications disponibles
     */
    const Types = {
        SUCCESS: 'success',
        ERROR: 'error',
        INFO: 'info',
        WARNING: 'warning'
    };

    /**
     * Affiche une notification
     */
    const show = (message, type = Types.INFO, duration = TOAST_TIMEOUT) => {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'polite');

        const icon = getIcon(type);
        toast.innerHTML = `
            <span class="toast-icon">${icon}</span>
            <span class="toast-message">${escapeHtml(message)}</span>
            <button class="toast-close" aria-label="Fermer">&times;</button>
        `;

        container.appendChild(toast);

        // Animation d'entrée
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        // Bouton fermer
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => removeToast(toast));

        // Auto-suppression
        if (duration > 0) {
            setTimeout(() => removeToast(toast), duration);
        }

        return toast;
    };

    /**
     * Affiche un toast de succès
     */
    const success = (message, duration = TOAST_TIMEOUT) => {
        return show(message, Types.SUCCESS, duration);
    };

    /**
     * Affiche un toast d'erreur
     */
    const error = (message, duration = TOAST_TIMEOUT) => {
        return show(message, Types.ERROR, duration);
    };

    /**
     * Affiche un toast d'info
     */
    const info = (message, duration = TOAST_TIMEOUT) => {
        return show(message, Types.INFO, duration);
    };

    /**
     * Affiche un toast d'avertissement
     */
    const warning = (message, duration = TOAST_TIMEOUT) => {
        return show(message, Types.WARNING, duration);
    };

    /**
     * Affiche une confirmation avant une action
     */
    const confirm = (message, onConfirm, onCancel) => {
        return new Promise((resolve) => {
            const container = document.getElementById('toast-container');
            if (!container) return;

            const toast = document.createElement('div');
            toast.className = 'toast toast-confirm';
            toast.setAttribute('role', 'alertdialog');
            toast.setAttribute('aria-modal', 'true');

            toast.innerHTML = `
                <div class="toast-content">
                    <p class="toast-message">${escapeHtml(message)}</p>
                    <div class="toast-actions">
                        <button class="btn btn-sm btn-danger toast-confirm-yes">Confirmer</button>
                        <button class="btn btn-sm btn-secondary toast-confirm-no">Annuler</button>
                    </div>
                </div>
            `;

            container.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('show');
            }, 10);

            const yesBtn = toast.querySelector('.toast-confirm-yes');
            const noBtn = toast.querySelector('.toast-confirm-no');

            const handleConfirm = () => {
                removeToast(toast);
                if (onConfirm) onConfirm();
                resolve(true);
            };

            const handleCancel = () => {
                removeToast(toast);
                if (onCancel) onCancel();
                resolve(false);
            };

            yesBtn.addEventListener('click', handleConfirm);
            noBtn.addEventListener('click', handleCancel);

            // Fermer si on clique en dehors
            setTimeout(() => {
                document.addEventListener('click', (e) => {
                    if (!toast.contains(e.target) && !toast.parentElement?.contains(e.target)) {
                        handleCancel();
                    }
                }, { once: true });
            }, 100);
        });
    };

    /**
     * Supprime un toast
     */
    const removeToast = (toast) => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    };

    /**
     * Récupère l'icône pour un type de notification
     */
    const getIcon = (type) => {
        const icons = {
            'success': '✓',
            'error': '✕',
            'info': 'ⓘ',
            'warning': '⚠'
        };
        return icons[type] || 'ⓘ';
    };

    /**
     * Échappe les caractères HTML
     */
    const escapeHtml = (text) => {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    };

    /**
     * Nettoie tous les toasts
     */
    const clearAll = () => {
        const container = document.getElementById('toast-container');
        if (container) {
            container.innerHTML = '';
        }
    };

    return {
        show,
        success,
        error,
        info,
        warning,
        confirm,
        removeToast,
        clearAll,
        Types
    };
})();
