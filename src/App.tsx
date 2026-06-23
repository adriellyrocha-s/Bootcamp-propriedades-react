import { Recipe } from './components/Recipe'
import './App.css'
import cappuccinoImage from './assets/recipes/cappucino.webp';
import expresso from './assets/recipes/expresso.webp';

function App() {
  return (
    <>
      <h1 className="title">Receitas de Café</h1>
      <Recipe 
      imageSrc={cappuccinoImage} 
      coffe={{ name: "Cappuccino Cremoso", 
      description: "Café com leite vaporizado e espresso." 
      }} />
      <Recipe 
      imageSrc={expresso} 
      coffe={{ name: "Expresso", 
      description: "Café forte e intenso." 
      }} />
    </>
  )
}

export default App

