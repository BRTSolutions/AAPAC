

# FILAP Festival Website

**Projet React pour le Festival International des Arts Populaires (FILAP)**

Site officiel du festival pour présenter les informations principales : programme, actualités, galerie, contact, et à propos de l’événement.

---

## Table des matières

* [Description](#description)
* [Fonctionnalités](#fonctionnalités)
* [Technologies utilisées](#technologies-utilisées)
* [Installation](#installation)
* [Structure du projet](#structure-du-projet)
* [Utilisation](#utilisation)
* [Contribution](#contribution)
* [Licence](#licence)

---

## Description

Le projet est un site web responsive développé avec **React.js** et stylisé avec **Tailwind CSS**.
Il inclut des sections principales :

1. **Accueil / Cover** : Présentation immersive avec image de fond et boutons d’action.
2. **À propos** : Informations sur l’association et le festival.
3. **Programme** : Agenda officiel avec événements par jour.
4. **Actualités** : Blog des dernières annonces, partenariats et articles de presse.
5. **Galerie** : Collection d’images des éditions précédentes.
6. **Contact** : Formulaire de contact et informations de l’organisation.

Le site est entièrement responsive, optimisé pour desktop, tablette et mobile, avec animations simples et transitions.

---

## Fonctionnalités

* Responsive design avec Tailwind CSS
* Navigation sticky avec smooth scroll vers sections
* Filtrage dynamique des actualités
* Animation hover sur images et cartes
* Formulaire de contact fonctionnel côté UI
* Galerie d’images responsive
* Timeline du programme avec événements par jour

---

## Technologies utilisées

* **React.js** pour le front-end
* **Tailwind CSS** pour le styling
* **React Router** pour la navigation interne
* **JavaScript ES6+**
* **Vite / Create React App** comme environnement de développement
* **Icons / Images** stockées localement dans `assets/`

---

## Installation

1. Cloner le projet :

```bash
git clone https://github.com/votre-utilisateur/filap-festival.git
```

2. Aller dans le dossier du projet :

```bash
cd FILAP
```

3. Installer les dépendances :

```bash
npm install
```

4. Lancer le projet en mode développement :

```bash
npm run dev
```

Le site sera disponible sur `http://localhost:5173`.


## Utilisation

* **Navigation** : Cliquer sur les liens pour accéder aux sections correspondantes.
* **Actualités** : Filtrer par type d’annonce (Tous, Annonce, Partenariat, Presse).
* **Galerie** : Scroll horizontal ou vertical selon le device.
* **Contact** : Remplir le formulaire pour envoyer un message (UI seulement, pas de backend pour l’instant).
* **Programme** : Voir les événements par jour, avec horaires et description.


