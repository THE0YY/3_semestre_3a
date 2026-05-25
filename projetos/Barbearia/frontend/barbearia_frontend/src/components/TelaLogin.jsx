import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const TelaLogin = () => {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    const navigate = useNavigate()

    const botaoEntrar = async (e) => {
        e.preventDefault()

        const dadosLogin = { email, senha }

        try {
            const resposta = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    senha
                })
            })

            const data = await resposta.json()

            if (resposta.ok) {
                localStorage.setItem('token', data.token)
                console.log('Login bem sucedido');
                navigate('/usuarios')
            } else {
                alert(data.message || 'Login falhou')
            }
        } catch (error) {
            console.error('Network error:', error);
        }

    }
    return (
        <div>

            <form onSubmit={botaoEntrar} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ textAlign: "left", width: 300, display: "flex", flexDirection: "column", margin: 'auto' }}>
                    <label >Email</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="text" />
                </div>
                <div style={{ textAlign: "left", width: 300, display: "flex", flexDirection: "column", margin: 'auto' }}>
                    <label >Senha</label>
                    <input value={senha} onChange={(e) => setSenha(e.target.value)} type="password" />
                </div>
                <button style={{ width: 200, height: 40, margin: 'auto' }} type="submit">Entrar</button>
            </form>
            <button style={{ width: 200, height: 40, margin: 'auto', marginTop: 10 }} onClick={() => navigate('/cadastrar')} >Cadastrar</button>
        </div>
    )
}

export default TelaLogin