import { Link, useParams } from "react-router-dom"

function Filme() {
    const { filme } = useParams()

    return(
        <div>
            <h1>Este é o Filme {filme}</h1>
            <Link to='/' >Voltar para Página Principal</Link>
        </div>
    )
}

export default Filme;