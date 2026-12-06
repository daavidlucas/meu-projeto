import Header from './components/Header.jsx'
import Card from './components/Card.jsx'
import Lista from './components/Lista.jsx'
import Footer from './components/Footer.jsx'

const conceitos = ['JSX', 'Componentes', 'Props', 'Virtual DOM']

function App() {
  return (
    <>
      <Header />
      <main>
        <Card
          titulo="Componentização"
          descricao="Dividir a interface em partes pequenas e reutilizáveis."
        />
        <Card
          titulo="Props"
          descricao="Dados enviados de um componente pai para um componente filho."
        />
        <h2>Conceitos estudados</h2>
        <Lista itens={conceitos} />
      </main>
      <Footer />
    </>
  )
}

export default App
