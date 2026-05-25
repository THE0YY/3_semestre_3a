import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import TelaLogin from './components/TelaLogin'
import TelaUsuarios from './components/TelaUsuarios'
import TelaCadastrar from './components/TelaCadastrar'

function App () {
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<TelaLogin />} />
                <Route path="/cadastrar" element={<TelaCadastrar />} />
                <Route path="/usuarios" element={<TelaUsuarios />} />
            </Routes>
        </BrowserRouter>
    )
}
export default App