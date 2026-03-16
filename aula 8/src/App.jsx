import Card from './componentes/Card'
import fotoLitwick from './assets/litwick.jpg'
import fotoSceptile from './assets/Sceptile_29.webp'
import fotoZoroark from './assets/zoroark.jpg'

function App(){

  const pokemons = [
  { 
    id: 1,
    nome: "Zoroark",
    tipo: "Fantasma",
    imagem: fotoZoroark
  },
  {
    id: 2,
    nome: "litwick",
    tipo: "Fogo",
    imagem: fotoLitwick
  },
  {
    id: 3,
    nome: "Sceptile",
    tipo: "Grama",
    imagem: fotoSceptile
  }
  ]

  return (
    <>
   {pokemons.map((pokemon) => (
    <Card 
    key={pokemon.id}
    nome={pokemon.nome}
    tipo={pokemon.tipo}
    imagem={pokemon.imagem}
    />
   ))}
    </>
  )
}

export default App