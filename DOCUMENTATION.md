# Documentation du Projet : Gestion d'Ordonnances Médicales

## 1. Introduction
Cette application mobile a pour but de gérer le cycle de vie des ordonnances médicales entre les patients et les pharmaciens. Elle permet aux patients de consulter leurs ordonnances et de les envoyer aux pharmacies, et aux pharmaciens de gérer ces commandes et leur stock de médicaments.

**Rôles implémentés :**
- **Patient** : Consultation, commande, suivi.
- **Pharmacien** : Réception des commandes, mise à jour du statut, gestion du stock.

## 2. Stack Technique
- **Framework** : React Native avec Expo.
- **Langage** : JavaScript (ES6+).
- **Navigation** : React Navigation (Native Stack & Bottom Tabs).
- **État Global** : Context API.
- **Persistance** : AsyncStorage.
- **Services** : Modules JS purs pour la logique métier.

## 3. Architecture
Le projet suit une architecture en couches stricte pour respecter le principe de séparation des préoccupations (SoC).

```text
/src
  /services   -> Logique métier et accès aux données (AsyncStorage)
  /context    -> Gestion de l'état global (State Management)
  /navigation -> Configuration des routes
  /screens    -> Vues de l'application
  /components -> Composants réutilisables
```

**Flux de données :**
1. **AsyncStorage** stocke les données brutes (JSON).
2. **Services** (`*.service.js`) lisent/écrivent dans AsyncStorage.
3. **Contexts** (`*Context.js`) appellent les services au chargement (`useEffect`) et exposent les données + fonctions aux écrans.
4. **Screens** consomment les Contexts via des hooks (`useAuth`, `useCommande`, etc.) pour afficher l'UI.

## 4. Composants et Écrans Détaillés

### Services
- `storage.service.js` : Wrapper générique pour AsyncStorage.
- `auth.service.js` : Gestion des utilisateurs (mock) et session.
- `medicament.service.js` : CRUD des médicaments.
- `ordonnance.service.js` : Lecture des ordonnances (avec données initiales).
- `commande.service.js` : Création et mise à jour des commandes.

### Contexts
- `AuthContext` : Gère l'utilisateur connecté (`user`, `login`, `logout`).
- `MedicamentContext` : Charge la liste des médicaments et expose `add`, `update`, `delete`.
- `OrdonnanceContext` : Charge les ordonnances du patient connecté.
- `CommandeContext` : Charge les commandes (filtrées par rôle) et gère les changements de statut.

### Écrans (Screens)
**Authentification**
- `LoginScreen` : Formulaire de connexion simple (email/password).

**Espace Patient**
- `PatientHomeScreen` : Affiche la liste des ordonnances disponibles.
- `OrdonnanceDetailScreen` : Détails d'une ordonnance et bouton pour commander.
- `CommandeCreateScreen` : Formulaire pour choisir la pharmacie et l'adresse.
- `CommandeListScreen` : Liste des commandes passées.
- `CommandeDetailScreen` : Suivi du statut de la commande.

**Espace Pharmacien**
- `PharmacienHomeScreen` : Tableau de bord des commandes reçues.
- `PharmacienCommandeDetailScreen` : Détail d'une commande et actions pour changer le statut (`En préparation` -> `Prête`).
- `MedicamentListScreen` : Inventaire des médicaments (CRUD).
- `MedicamentFormScreen` : Formulaire d'ajout/édition de médicament.

## 5. Gestion de l'État (State Management)
L'état est géré globalement via l'API **Context** de React.
Chaque domaine métier possède son propre contexte. Cela évite le "prop drilling" et rend les données accessibles partout.
La persistance est assurée par **AsyncStorage** : à chaque modification via un Context, le Service correspondant met à jour le stockage local.

## 6. Navigation
La navigation est structurée en plusieurs niveaux :
1. **AppNavigator** : Le point d'entrée. Il décide d'afficher `AuthNavigator` (si non connecté) ou `RoleTabsNavigator` (si connecté).
2. **AuthNavigator** : Stack pour la connexion.
3. **RoleTabsNavigator** : Bottom Tab Navigator affichant deux onglets : "Patient" et "Pharmacien" (pour faciliter la démo).
4. **PatientNavigator** & **PharmacienNavigator** : Stacks spécifiques à chaque rôle pour naviguer entre les listes et les détails.

## 7. Design & UX
L'interface utilisateur se veut moderne et épurée :
- **Cartes (Cards)** : Utilisation d'ombres (`shadow`, `elevation`) et de coins arrondis pour un effet de profondeur.
- **Feedback Visuel** : Animations simples sur les boutons (effet de pression) et Badges de couleur pour les statuts.
- **Couleurs** : Code couleur distinct pour les rôles (Bleu pour Patient, Vert pour Pharmacien).

## 8. Extensions Possibles
- **Vrai Backend** : Remplacer AsyncStorage par une API REST (Node.js/Express) ou Firebase.
- **Rôle Médecin** : Créer une interface pour que les médecins rédigent les ordonnances.
- **Notifications Push** : Avertir le patient quand sa commande est prête.
- **Géolocalisation** : Trouver la pharmacie la plus proche.
