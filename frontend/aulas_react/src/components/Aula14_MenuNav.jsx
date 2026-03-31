import { useNavigate } from "react-router-dom"

const Aula14_MenuNav = ( {nomeFilme} ) => {
    const navigate = useNavigate()

    return (
        <div>
            <button onClick={() => navigate(`/filme/${nomeFilme}`)} > Filme {nomeFilme} </button>
        </div>
    )
}

export default Aula14_MenuNav