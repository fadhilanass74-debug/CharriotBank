# Checklist de Test - SimuBanque

## ✅ Test de Fonctionnalité Complète

### 1. Authentification

- [ ] **Inscription**
  - [ ] Formulaire d'inscription visible
  - [ ] Validation : tous les champs requis
  - [ ] Validation : mot de passe min 6 caractères
  - [ ] Validation : confirmation de mot de passe
  - [ ] Validation : format email valide
  - [ ] Validation : email non déjà utilisé
  - [ ] Message de succès s'affiche
  - [ ] Redirection vers login
  - [ ] Peut se connecter avec le nouveau compte

- [ ] **Connexion**
  - [ ] Formulaire de connexion visible
  - [ ] Identifiants par défaut fonctionnent (demo@test.com / password123)
  - [ ] Erreur email/password incorrect affichée
  - [ ] Login avec nouveau compte fonctionne
  - [ ] Session persistante après rechargement
  - [ ] Utilisateur correctement identifié (nom affiché)

- [ ] **Déconnexion**
  - [ ] Bouton déconnexion visible
  - [ ] Demande de confirmation
  - [ ] Redirection vers page login
  - [ ] Données utilisateur effacées de session
  - [ ] Impossible d'accéder à l'app après déconnexion

### 2. Dashboard

- [ ] **Affichage Initial**
  - [ ] Page chargée correctement
  - [ ] En-tête "Bienvenue [Nom]" affiché
  - [ ] Solde total affiché
  - [ ] Nombre de comptes affiché
  - [ ] Tous les comptes listés

- [ ] **Cartes de Compte**
  - [ ] Nom du compte affiché
  - [ ] Badge type (Courant/Épargne) affiché
  - [ ] Solde affiché
  - [ ] IBAN partiellement masqué
  - [ ] Nombre de transactions affiché
  - [ ] Bouton "Voir détails" fonctionne

- [ ] **Actions Rapides**
  - [ ] Bouton "Virement" visible
  - [ ] Bouton "Dépôt" visible
  - [ ] Bouton "Retrait" visible
  - [ ] Bouton "Gérer Comptes" visible
  - [ ] Tous les boutons cliquables

### 3. Comptes

- [ ] **Consultation des Comptes**
  - [ ] Liste de tous les comptes affiché
  - [ ] Solde correctement affiché
  - [ ] Statut du compte affiché
  - [ ] IBAN complet affiché
  - [ ] Badges de statut corrects

- [ ] **Voir Détails d'un Compte**
  - [ ] En-tête avec "Retour"
  - [ ] Informations compte complètes
  - [ ] Statistiques (revenus/dépenses)
  - [ ] Cartes associées listées
  - [ ] Historique des 10 dernières transactions
  - [ ] Lien "Retour" fonctionne

- [ ] **Créer un Compte**
  - [ ] Formulaire d'ajout accessible
  - [ ] Champ nom requis
  - [ ] Type de compte peut être sélectionné
  - [ ] Nouveau compte créé avec IBAN unique
  - [ ] Solde initial à 0
  - [ ] Nouveau compte apparaît dans la liste

### 4. Transactions - Dépôts

- [ ] **Effectuer un Dépôt**
  - [ ] Formulaire accessible
  - [ ] Compte peut être sélectionné
  - [ ] Montant peut être saisi
  - [ ] Description optionnelle
  - [ ] Dépôt effectué avec succès
  - [ ] Solde augmenté correctement
  - [ ] Transaction ajoutée à l'historique
  - [ ] Message de succès affiché

- [ ] **Validations Dépôt**
  - [ ] Compte requis
  - [ ] Montant requis
  - [ ] Montant doit être positif
  - [ ] Messages d'erreur clairs

### 5. Transactions - Retraits

- [ ] **Effectuer un Retrait**
  - [ ] Formulaire accessible
  - [ ] Compte peut être sélectionné
  - [ ] Montant peut être saisi
  - [ ] Description optionnelle
  - [ ] Retrait effectué avec succès
  - [ ] Solde diminué correctement
  - [ ] Transaction ajoutée à l'historique
  - [ ] Message de succès affiché

- [ ] **Validations Retrait**
  - [ ] Compte requis
  - [ ] Montant requis
  - [ ] Erreur si solde insuffisant
  - [ ] Impossible avec compte inactif
  - [ ] Messages d'erreur clairs

### 6. Transactions - Virements

- [ ] **Effectuer un Virement**
  - [ ] Formulaire accessible
  - [ ] Compte source peut être sélectionné
  - [ ] Compte destination peut être sélectionné
  - [ ] Montant peut être saisi
  - [ ] Description optionnelle
  - [ ] Virement effectué
  - [ ] Solde source diminué
  - [ ] Solde destination augmenté
  - [ ] 2 transactions créées (une par compte)
  - [ ] Message de succès affiché

- [ ] **Validations Virement**
  - [ ] Comptes différents requis
  - [ ] Montant requis et positif
  - [ ] Erreur si solde insuffisant
  - [ ] Impossible avec compte inactif
  - [ ] Messages d'erreur clairs

### 7. Historique des Transactions

- [ ] **Affichage Historique**
  - [ ] Toutes les transactions listées
  - [ ] Date affichée
  - [ ] Type de transaction (icône + label)
  - [ ] Description affichée
  - [ ] Montant affiché
  - [ ] Statut affiché
  - [ ] Tableau bien formaté

- [ ] **Filtres**
  - [ ] Filtre par compte fonctionne
  - [ ] Filtre par type fonctionne
  - [ ] Filtre par recherche fonctionne
  - [ ] Combinaison de filtres fonctionne
  - [ ] Bouton "Appliquer" rafraîchit

- [ ] **Export CSV**
  - [ ] Bouton "Exporter" visible
  - [ ] Fichier téléchargé
  - [ ] Nom de fichier correct (date incluse)
  - [ ] Contenu CSV bien formaté
  - [ ] Données correctes dans le fichier

### 8. Cartes Bancaires

- [ ] **Affichage des Cartes**
  - [ ] Cartes groupées par compte
  - [ ] Numéro de carte partiellement masqué
  - [ ] Titulaire affiché
  - [ ] Date d'expiration affichée
  - [ ] Statut affiché

- [ ] **Bloquer/Débloquer**
  - [ ] Bouton "Bloquer" fonctionne
  - [ ] Statut passe à "Bloquée"
  - [ ] Message de confirmation affiché
  - [ ] Bouton "Débloquer" fonctionne
  - [ ] Statut repasse à "Active"

- [ ] **Créer une Carte**
  - [ ] Bouton "Créer une carte" visible
  - [ ] Nouvelle carte générée
  - [ ] IBAN unique généré
  - [ ] Date d'expiration correcte (5 ans)
  - [ ] CVV généré

### 9. Paramètres

- [ ] **Profil Utilisateur**
  - [ ] Nom affiché
  - [ ] Email affiché
  - [ ] Date création affichée

- [ ] **Préférences**
  - [ ] Sélection langue fonctionne
  - [ ] Case notifications peut être cochée/décochée
  - [ ] Bouton "Enregistrer" fonctionne
  - [ ] Message de confirmation affiché
  - [ ] Paramètres persistants après rechargement

- [ ] **Sécurité**
  - [ ] Bouton 2FA visible
  - [ ] Peut être activé/désactivé
  - [ ] Message de confirmation affiché
  - [ ] État persiste après rechargement
  - [ ] Bouton déconnexion fonctionne

### 10. Notifications

- [ ] **Toast Succès**
  - [ ] Couleur verte
  - [ ] Message clair
  - [ ] Disparaît après 5 secondes
  - [ ] Peut être fermé manuellement

- [ ] **Toast Erreur**
  - [ ] Couleur rouge
  - [ ] Message d'erreur clair
  - [ ] Disparaît après 5 secondes

- [ ] **Toast Info**
  - [ ] Couleur bleue
  - [ ] Message informatif
  - [ ] Disparaît après 5 secondes

- [ ] **Toast Warning**
  - [ ] Couleur jaune
  - [ ] Message d'avertissement
  - [ ] Disparaît après 5 secondes

- [ ] **Confirmations**
  - [ ] Modal de confirmation s'affiche
  - [ ] Boutons "Confirmer" et "Annuler" présents
  - [ ] Confirmations sont traitées correctement

### 11. Navigation

- [ ] **Menu Sidebar**
  - [ ] Tous les items visibles
  - [ ] Icons affichées correctement
  - [ ] Item actif surligné
  - [ ] Navigation au clic fonctionne

- [ ] **Menu Navbar**
  - [ ] Logo visible
  - [ ] Menu items visibles sur desktop
  - [ ] Nom utilisateur affiché
  - [ ] Bouton déconnexion visible

- [ ] **Boutons Retour**
  - [ ] Présents sur les pages secondaires
  - [ ] Retournent à la page précédente
  - [ ] Fonction correctement

### 12. Responsive Design

- [ ] **Desktop (1200px+)**
  - [ ] Sidebar visible à gauche
  - [ ] Contenu bien espacé
  - [ ] Boutons lisibles
  - [ ] Navigation complète

- [ ] **Tablette (768px-1199px)**
  - [ ] Layout s'adapte
  - [ ] Sidebar peut être masquée
  - [ ] Contenu redimensionné
  - [ ] Toujours utilisable

- [ ] **Mobile (480px-767px)**
  - [ ] Interface compacte
  - [ ] Texte lisible
  - [ ] Boutons cliquables
  - [ ] Formulaires accessibles
  - [ ] Pas de scroll horizontal

- [ ] **Petit écran (< 480px)**
  - [ ] Interface optimisée
  - [ ] Pas de débordement
  - [ ] Lisibilité conservée
  - [ ] Touches grandes et accessibles

### 13. Performance

- [ ] **Chargement**
  - [ ] Page chargée en < 1 seconde
  - [ ] Pas de lag à l'interaction
  - [ ] Pas de lag au changement de page
  - [ ] Pas d'erreurs console

- [ ] **Mémoire**
  - [ ] localStorage < 100KB
  - [ ] Pas de fuites mémoire
  - [ ] Rechargement fonctionne

### 14. Accessibilité

- [ ] **Navigation Clavier**
  - [ ] Tab navigue entre les champs
  - [ ] Shift+Tab navigue en arrière
  - [ ] Enter soumet les formulaires
  - [ ] Espace active les boutons

- [ ] **Contraste**
  - [ ] Texte lisible sur fond
  - [ ] Ratio de contraste > 4.5:1
  - [ ] Pas de couleur seule pour différencier

- [ ] **Labels**
  - [ ] Tous les champs ont des labels
  - [ ] Labels associés aux inputs
  - [ ] Placeholders présents

### 15. Données de Test

- [ ] **Compte Demo Pré-chargé**
  - [ ] Email: demo@test.com existe
  - [ ] Mot de passe: password123 fonctionne
  - [ ] 2 comptes pré-chargés
  - [ ] Transactions d'exemple présentes
  - [ ] Carte pré-chargée

- [ ] **Création Compte Personnalisé**
  - [ ] Données enregistrées
  - [ ] Can login après inscription
  - [ ] Données persistantes

### 16. Sécurité

- [ ] **Validation**
  - [ ] Pas d'injection XSS (caractères spéciaux échappés)
  - [ ] Pas d'injections SQL (pas de SQL)
  - [ ] Pas d'accès non authentifiés

- [ ] **Session**
  - [ ] Données utilisateur ne fuient pas
  - [ ] Déconnexion efface la session
  - [ ] Rechargement nécessite re-login

### 17. Cas Limites

- [ ] **Montants**
  - [ ] Montants négatifs rejetés
  - [ ] Montants zéro rejetés
  - [ ] Très grands montants acceptés (< 999 999 999)
  - [ ] Décimales gérées (ex: 99.99)

- [ ] **Texte**
  - [ ] Très longs noms acceptés
  - [ ] Caractères spéciaux gérés
  - [ ] Emojis gérés (non affichés bizarrement)
  - [ ] HTML/Script tags échappés

- [ ] **Vérification Doublons**
  - [ ] Emails doublons rejetés
  - [ ] Comptes nommés identiquement possibles (OK)
  - [ ] Transactions dupliquées ne crashing pas

## 🐛 Bugs Connus / À Corriger

- [ ] (Lister les bugs trouvés)
- [ ] (Lister les améliorations possibles)

## 📝 Notes

```
Testeur: ________________
Date: ________________
Navigateur: ________________
OS: ________________

Observations:
________________________________
________________________________
________________________________
```

## ✨ Résultat Final

- [ ] Tous les tests passent ✓
- [ ] Aucun bug critique
- [ ] Application prête pour la démonstration
- [ ] Documentation complète

**Date de validation**: _______________
**Validé par**: _______________

---

*Modifiez cette checklist selon vos besoins spécifiques*
