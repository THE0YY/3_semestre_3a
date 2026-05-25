import { useEffect, useState } from "react";

const TelaUsuarios = () => {

    const [listaPresenca, setListaPresenca] = useState([])

    async function buscarDados() {
        const resposta = await fetch('http://localhost:3000/usuarios', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
                // Authorization: `Bearer ${token}`}
            }
        })
        const respostaFetch = await resposta.json()
        setListaPresenca(respostaFetch)

    }

    useEffect(() => {
        buscarDados()
    }, [])

    useEffect(() => {
        console.log(listaPresenca)
    }, [listaPresenca])

    return (
        <div>
            Lista de usuarios
            <hr />
            {
                listaPresenca.map((pessoa, index) => (
                    <div style={{ display:"flex",justifyContent: "center"}} key={index}>
                        <div style={{display: "flex", flexDirection: "row", width: 500, justifyContent: "space-between"}}>
                            <p>{pessoa.nome}</p><p>{pessoa.email}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default TelaUsuarios