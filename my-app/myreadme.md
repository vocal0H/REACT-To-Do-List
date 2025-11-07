🧾 Ma Liste React

Une petite application React simple et interactive qui permet de gérer une liste d’éléments (comme une to-do list 📝).
Elle a été créée avec Vite + React, idéale pour apprendre les bases de la bibliothèque React : composants, états et rendu dynamique.

🚀 Fonctionnalités

➕ Ajouter un élément à la liste
L’utilisateur peut écrire un texte dans le champ d’entrée, puis cliquer sur “Ajouter”.
Le nouvel élément s’affiche immédiatement dans la liste.

❌ Supprimer un élément
Chaque élément de la liste possède un petit bouton “❌” pour le retirer.

🔁 Mise à jour automatique
Grâce au système d’état de React (useState), la liste se met à jour instantanément sans recharger la page.

🧱 Structure simple et claire
L’application est découpée en composants réutilisables :

App.jsx → structure principale

List.jsx → logique et affichage de la liste

🧩 Structure du projet
MY-APP/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── List.jsx
│   │   └── List.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js

⚙️ Comment ça fonctionne

index.html : contient la base de la page et une balise <div id="root"> où React s’affiche.

main.jsx : démarre React et affiche le composant principal <App />.

App.jsx : affiche le titre et le composant <List />.

List.jsx : gère la logique de la liste :

un état items pour les éléments,

un état newItem pour la saisie utilisateur,

des fonctions addItem() et removeItem() pour ajouter/supprimer.

🪄 Technologies utilisées

⚛️ React — pour créer des composants dynamiques

⚡ Vite — pour un démarrage rapide et un rechargement instantané

🎨 CSS — pour le style de la liste

▶️ Lancer le projet
# 1. Installer les dépendances
npm install

# 2. Démarrer le serveur de développement
npm run dev


Puis ouvre ton navigateur à l’adresse indiquée (souvent http://localhost:5173).

💡 Objectif pédagogique

Ce projet permet d’apprendre :

comment créer un composant React fonctionnel,

comment utiliser le hook useState pour gérer des données dynamiques,

comment faire un rendu dynamique d’une liste d’éléments,

et comment structurer une petite application React.