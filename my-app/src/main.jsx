//! C’est le point d'entrée de l'appli : il dit à React “Commence ici et affiche l’application dans le cadre (root)""

// declare strictmode et createroot
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// importation de index.css et App.jsx
import './index.css'
import App from './App.jsx'


// StrictMode = “sécurité développeur” — il avertit si tu fais une erreur de logique
/* C’est ton composant principal (analogie: le “salon” de ta maison).
   C’est lui qui contient le reste (la liste, les boutons, etc.)
*/
// createRoot connecte React au <div id="root"> du fichier HTML, <App/> et le composant principal

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />  
  </StrictMode>,
)
