import { Router } from 'express'
import { BD } from '../../db.js'
import jwt from 'jsonwebtoken'
import { autenticarToken } from '../middlewares/autenticacao.js'

const router = Router()
const SECRET_KEY = 'sua_chave_secreta'

//! Rota unica para meu Dashboard
router.get('/dashboard', async(req, res) => {
    try{
        //* Buscar resumo do mes atual
        const resumoMes = `
            SELECT
                SUM(CASE WHEN a.status = 'confirmado' THEN s.preco ELSE 0 END) AS entradas,
                SUM(CASE WHEN a.status = 'cancelado' THEN s.preco ELSE 0 END) AS saidas
            FROM agendamentos a
            JOIN servicos s 
                ON s.id_servico = a.id_servico
            WHERE DATE_TRUNC('month', a.data_hora) = DATE_TRUNC('month', CURRENT_DATE);
        `

        //* Buscar servico mais buscado
        const servicoBuscado = `
            SELECT
                s.nome AS servico, -- Pega nome em servicos e o chama de servico
                COUNT(*) AS quantidade
            FROM agendamentos a
            JOIN servicos s 
                ON s.id_servico = a.id_servico -- Define id_servico em agendmanetos como o id de servicos
            AND a.data_hora >= DATE_TRUNC('month', CURRENT_DATE)
            AND a.data_hora < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
            GROUP BY s.nome
            ORDER BY quantidade DESC
        `

        //* Proximos agendamentos, contendo: data, nome, barbeiro, nome do servico

        const resResumo = await BD.query(resumoMes)
        const resServicoBuscado = await BD.query(servicoBuscado)

        const dadosDashboard = {
            resumoMesAtual: resResumo.rows[0],
            resumoServicoBuscado: resServicoBuscado.rows
        }

        return res.status(200).json(dadosDashboard)
    }
    catch(error){
        return res.status(500).json({ error: 'Erro no servidor' })
    }
})
export default router