/* C’est ton hall principal, le cœur de ton application.
   Il affiche le titre et appelle le composant <List> 
*/


import List from './components/List'

function App() {
  return (
    <div className="app-container">
      <h1>🧾 Ma Liste React</h1>
      <List /> 
    </div>
  )
}

export default App
