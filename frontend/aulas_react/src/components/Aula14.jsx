import { estilos } from "../style/Estilos"
import { Link, useNavigate, useParams } from "react-router-dom"
import Aula14_MenuNav from "./Aula14_MenuNav"

const Aula14 = () => {
    const navigate = useNavigate()
    
    return (
        <div style={estilos.cardAula}>
            <h2>Aula 14 - React Router - Navegação em react</h2>
            <h3>Biblioteca que permite criar e gerenciar rotas em React</h3>
            <hr />
            <h3>Navegação com Link</h3>
            {/* <a href='/'> Página principal </a> */}
            <Link to="/">Página Principal</Link>
            <br />
            <Link to="/sobre">Página Sobre</Link>
            <br />
            <Link to="/rfbrfb">Página Não Encontrada</Link>
            <br />
            <h3>Navegação com programação utilizando o useNavigate</h3>
            <button onClick={() => navigate('/sobre')} > Sobre </button>
            <hr />

            <h3>Rotas Dinamicas / Rotas com Parâmetros (useParams)</h3>
            <button onClick={() => navigate('/perfil/Douglas')} > Perfil do Douglas </button>
            <button onClick={() => navigate('/perfil/Ricardo')} > Perfil do Ricardo </button>
            <hr />
            <button onClick={() => navigate('/inicio')} > Inicio </button> <br />
            <button onClick={() => navigate('/detalhes')} > detalhes </button> <br />
            <button onClick={() => navigate('/contato')} > contato </button>
            <hr />
            <Aula14_MenuNav nomeFilme='senhor dos aneis' />
            <Aula14_MenuNav nomeFilme='2222222222' />
            <Aula14_MenuNav nomeFilme='3333333333' />
        </div>
    )
}

export default Aula14