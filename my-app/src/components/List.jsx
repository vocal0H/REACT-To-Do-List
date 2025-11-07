
//! Le composant List.jsx, gère la logique (états, ajout, suppression)


// useState permet de déclarer des états locaux dans un composant fonctionnel (valeurs qui persistent entre les rendus et déclenchent un rerender quand on les modifie)
import { useState } from "react"  // Importe le hook useState depuis React
import "./List.css"



function List() {
  
  // déclare un état nommé items initialisé avec un tableau 
  // items contient la liste actuelle affichée
  // setItems est la fonction pour mettre à jour items
  // Appeler setItems(...) provoque le re-render du composant
  
  const [items, setItems] = useState(["Apprendre React", "Créer un composant", "Utiliser useState"]) 

  // Déclare un autre état newItem initialisé à une chaîne vide
  // setNewItem permet de modifier cette valeur

  const [newItem, setNewItem] = useState("") // chaine vide


// Déclare la fonction addItem qui sera appelée quand l'utilisateur clique sur le bouton d'ajout
  const addItem = () => {

// Vérifie que newItem n'est pas vide ni composé uniquement d'espaces
// trim() supprime les espaces de début/fin. Si la chaîne devient vide, on quitte la fonction (on n'ajoute rien)
    if (newItem.trim() === "") return

// Met à jour items en créant UN NOUVEAU TABLEAU contenant tous les éléments actuels (...items) et en ajoutant newItem à la fin
    setItems([...items, newItem])
// Réinitialise le champ de saisie à une chaîne vide (vide l'input) après l'ajout
    setNewItem("")
  }


  
  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index))
  }

  return (
    <div className="list-container">
      <h2>Ma Liste</h2>
      
      <div className="input-group">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Nouvel élément..."
        />
        <button onClick={addItem}>Ajouter</button>
      </div>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => removeItem(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default List
