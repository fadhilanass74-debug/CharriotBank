/**
 * Application principale - SimuBanque
 * Gère le routage, l'authentification et l'interface globale
 */

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Charger l'utilisateur connecté
    Auth.loadCurrentUser();

    // Vérifier si l'utilisateur est déjà connecté
    if (Auth.isLoggedIn()) {
        showApp();
    } else {
        showAuthPage();
    }

    // Event listeners pour l'authentification
    setupAuthListeners();

    // Event listeners pour la navigation
    setupNavigationListeners();
}

/**
 * Configure les event listeners pour l'authentification
 */
function setupAuthListeners() {
    // Onglets login/signup
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    tabLogin?.addEventListener('click', () => {
        tabLogin.classList.add('active');
        tabSignup.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    });

    tabSignup?.addEventListener('click', () => {
        tabSignup.classList.add('active');
        tabLogin.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    });

    // Formulaire de connexion
    loginForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const result = Auth.login(email, password);

        if (result.success) {
            Notifications.success('Connexion réussie !');
            setTimeout(() => {
                showApp();
            }, 1000);
        } else {
            Notifications.error(result.error);
        }
    });

    // Formulaire d'inscription
    signupForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;

        const result = Auth.register(name, email, password, confirmPassword);

        if (result.success) {
            Notifications.success(result.message);
            // Réinitialiser le formulaire et retourner au login
            signupForm.reset();
            tabLogin.click();
        } else {
            Notifications.error(result.error);
        }
    });

    // Bouton de déconnexion
    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn?.addEventListener('click', () => {
        Notifications.confirm('Êtes-vous sûr de vouloir vous déconnecter ?', () => {
            Auth.logout();
            location.reload();
        });
    });
}

/**
 * Configure les event listeners pour la navigation
 */
function setupNavigationListeners() {
    const menuItems = document.querySelectorAll('.menu-item, [data-page]');

    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Ne pas naviguer si c'est un lien interne comme "Retour"
            if (item.classList.contains('back-btn')) {
                return;
            }

            e.preventDefault();

            const page = item.dataset.page;

            // Mettre à jour le menu actif
            document.querySelectorAll('.menu-item').forEach(m => {
                m.classList.remove('active');
            });
            item.classList.add('active');

            // Afficher la page
            navigateToPage(page);
        });
    });

    // Support pour les liens navbar
    document.querySelectorAll('.navbar-menu a[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;

            // Mettre à jour le menu sidebar
            document.querySelectorAll('.menu-item').forEach(item => {
                item.classList.remove('active');
                if (item.dataset.page === page) {
                    item.classList.add('active');
                }
            });

            navigateToPage(page);
        });
    });
}

/**
 * Navigue vers une page spécifique
 */
function navigateToPage(page) {
    switch (page) {
        case 'dashboard':
            UI.showDashboard();
            break;
        case 'accounts':
            UI.showAccounts();
            break;
        case 'transfer':
            UI.showTransfer();
            break;
        case 'transactions':
            UI.showTransactions();
            break;
        case 'cards':
            UI.showCards();
            break;
        case 'settings':
            UI.showSettings();
            break;
        default:
            UI.showDashboard();
    }

    // Scroll vers le haut
    document.querySelector('.main-content').scrollTop = 0;
}

/**
 * Affiche la page de connexion
 */
function showAuthPage() {
    const authContainer = document.getElementById('auth-container');
    const appContainer = document.getElementById('app-container');

    authContainer.style.display = 'flex';
    appContainer.style.display = 'none';
}

/**
 * Affiche l'application principale
 */
function showApp() {
    const authContainer = document.getElementById('auth-container');
    const appContainer = document.getElementById('app-container');

    authContainer.style.display = 'none';
    appContainer.style.display = 'grid';

    // Mettre à jour les informations utilisateur
    const user = Auth.getCurrentUser();
    if (user) {
        document.getElementById('user-name').textContent = user.name;
        document.getElementById('sidebar-user-name').textContent = user.name;

        // Mettre à jour l'avatar
        const avatar = document.querySelector('.avatar');
        if (avatar) {
            avatar.textContent = user.name.charAt(0).toUpperCase();
        }
    }

    // Afficher le dashboard par défaut
    UI.showDashboard();
}

/**
 * Gestionnaire d'erreurs global
 */
window.addEventListener('error', (event) => {
    console.error('Erreur globale:', event.error);
    // Notifications.error('Une erreur est survenue');
});

/**
 * Gestion des changements du localStorage
 */
window.addEventListener('storage', (event) => {
    if (event.key === 'simubanque_current_user') {
        // L'utilisateur s'est connecté/déconnecté dans un autre onglet
        if (event.newValue === null) {
            location.reload();
        } else {
            Auth.loadCurrentUser();
        }
    }
});
