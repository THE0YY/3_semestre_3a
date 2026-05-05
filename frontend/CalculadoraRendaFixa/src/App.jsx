import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Calculadora from './pages/Calculadora'
import Navbar from './components/Navbar'
import Sobre from './pages/Sobre'

function App () {
  return(
    // Habilita o sistema de navegação por rotas
    <BrowserRouter>
    {/* Barra de navegaçao para aparecer em todas as paginas */}
      <Navbar />
      {/* Area de conteudo Principal */}
      <main className='conteudo-principal'>
        <Routes>
          <Route path='/' element={<Calculadora />} />
          <Route path='/sobre' element={<Sobre />} />   
        </Routes>
      </main> 
    </BrowserRouter>
  )
}

export default App