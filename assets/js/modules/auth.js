/**
 * Module d'authentification
 * Gère la connexion, l'inscription et la gestion de session
 */

const Auth = (() => {
    let currentUser = null;

    /**
     * Charge l'utilisateur connecté depuis le stockage
     */
    const loadCurrentUser = () => {
        currentUser = Storage.getCurrentUser();
        return currentUser;
    };

    /**
     * Enregistre un nouvel utilisateur
     */
    const register = (name, email, password, confirmPassword) => {
        // Validation
        if (!name || !email || !password) {
            return { success: false, error: 'Tous les champs sont requis' };
        }

        if (password.length < 6) {
            return { success: false, error: 'Le mot de passe doit contenir au moins 6 caractères' };
        }

        if (password !== confirmPassword) {
            return { success: false, error: 'Les mots de passe ne correspondent pas' };
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return { success: false, error: 'Format d\'email invalide' };
        }

        // Vérifier si l'utilisateur existe déjà
        if (Storage.getUserByEmail(email)) {
            return { success: false, error: 'Cet email est déjà utilisé' };
        }

        // Créer le nouvel utilisateur
        const newUser = {
            id: Storage.generateId(),
            name: name.trim(),
            email: email.toLowerCase(),
            password: Storage.hashPassword(password),
            createdAt: new Date().toISOString(),
            settings: {
                language: 'fr',
                dateFormat: 'dd/MM/yyyy',
                mfaEnabled: false,
                notifications: true
            }
        };

        Storage.saveUser(newUser);

        // Créer un compte par défaut
        const defaultAccount = {
            id: Storage.generateId(),
            userId: newUser.id,
            name: 'Compte Principal',
            type: 'current',
            iban: generateIBAN(),
            balance: 0,
            currency: 'EUR',
            status: 'active',
            createdAt: new Date().toISOString()
        };

        Storage.saveAccount(defaultAccount);

        return { success: true, message: 'Inscription réussie ! Vous pouvez maintenant vous connecter' };
    };

    /**
     * Connecte un utilisateur
     */
    const login = (email, password) => {
        if (!email || !password) {
            return { success: false, error: 'Email et mot de passe requis' };
        }

        const user = Storage.getUserByEmail(email);

        if (!user) {
            return { success: false, error: 'Email ou mot de passe incorrect' };
        }

        if (!Storage.comparePassword(password, user.password)) {
            return { success: false, error: 'Email ou mot de passe incorrect' };
        }

        // Mise à jour de l'utilisateur actif
        currentUser = user;
        Storage.setCurrentUser(user);

        return { success: true, user: user };
    };

    /**
     * Déconnecte l'utilisateur actuel
     */
    const logout = () => {
        currentUser = null;
        Storage.setCurrentUser(null);
        return { success: true };
    };

    /**
     * Récupère l'utilisateur actuellement connecté
     */
    const getCurrentUser = () => {
        if (!currentUser) {
            currentUser = Storage.getCurrentUser();
        }
        return currentUser;
    };

    /**
     * Vérifie si un utilisateur est connecté
     */
    const isLoggedIn = () => {
        return getCurrentUser() !== null;
    };

    /**
     * Mettre à jour les paramètres de l'utilisateur
     */
    const updateSettings = (settings) => {
        if (!currentUser) {
            return { success: false, error: 'Aucun utilisateur connecté' };
        }

        currentUser.settings = { ...currentUser.settings, ...settings };
        Storage.saveUser(currentUser);
        Storage.setCurrentUser(currentUser);

        return { success: true, user: currentUser };
    };

    /**
     * Simule l'envoi d'une OTP (pour MFA)
     */
    const generateOTP = () => {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        sessionStorage.setItem('simubanque_otp', otp);
        sessionStorage.setItem('simubanque_otp_time', Date.now().toString());
        return otp;
    };

    /**
     * Vérifie une OTP
     */
    const verifyOTP = (otp) => {
        const storedOTP = sessionStorage.getItem('simubanque_otp');
        const otpTime = parseInt(sessionStorage.getItem('simubanque_otp_time'));

        if (!storedOTP || !otpTime) {
            return { success: false, error: 'Aucune OTP en attente' };
        }

        // OTP valide pendant 5 minutes
        if (Date.now() - otpTime > 5 * 60 * 1000) {
            return { success: false, error: 'OTP expiré' };
        }

        if (otp !== storedOTP) {
            return { success: false, error: 'OTP incorrect' };
        }

        sessionStorage.removeItem('simubanque_otp');
        sessionStorage.removeItem('simubanque_otp_time');

        return { success: true };
    };

    /**
     * Génère un IBAN fictif (format simplifié)
     */
    const generateIBAN = () => {
        const accountNumber = Math.random().toString().substr(2, 11);
        return 'FR76' + Math.floor(Math.random() * 10000).toString().padStart(5, '0') + '0005500000' + accountNumber;
    };

    return {
        register,
        login,
        logout,
        getCurrentUser,
        isLoggedIn,
        updateSettings,
        generateOTP,
        verifyOTP,
        loadCurrentUser
    };
})();
