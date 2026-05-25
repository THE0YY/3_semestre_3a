import { Router } from "express";
import { BD } from "../../db.js";

const router = Router()

// ====================================================================
// Listar agendamentos, mostrando categorias e subcategorias
router.get('/agendamentos', async(req, res) =>{
    try{
        //cria uma variavel para enviar o comando sql
        const comando = `select * from agendamentos`
        //cria uma variavel para receber o retorno do sql
        const agendamentos = await BD.query(comando);

        //retorno para a pagina, o json com os dados 
        //buscados do sql
        return res.status(200).json(agendamentos.rows);//200 ok
    }catch(error){
        console.error('Erro ao listar agendamentos', error.message);
        return res.status(500).json({error: 'Erro ao listar agendamentos'})
    }
})// ***

//* ============================  ^  GET  ^  ============================

router.post('/agendamentos', async(req, res) => {
    const { data_hora, id_usuario, id_servico } = req.body;
    try{
        const comando = `INSERT INTO agendamentos (data_hora, id_usuario, id_servico) VALUES ($1, $2, $3)`
        const valores = [data_hora, id_usuario, id_servico];

        await BD.query(comando, valores)
        console.log(comando,valores);

        return res.status(201).json("agendamento cadastrado.");
    }catch(error){
        console.error('Erro ao cadastrar agendamento', error.message);
        return  res.status(500).json({error: 'Erro ao cadastrar agendamento'})
    }
})// todo

//? ============================  ^  POST  ^  ===========================

router.put('/agendamentos/:id_agendamento', async(req, res) =>{
    // Id recebido via parametro
    const {id_agendamento} = req.params;

    // Dados do usuario recebido via Corpo da página
    const {data_hora, status} = req.body;
    try{
        //Verificar se o usuario existe
        const verificarTransacao = await BD.query(`SELECT * FROM agendamentos
            WHERE id_agendamento = $1`, [id_agendamento])
        if(verificarTransacao.rows.length === 0){
            return res.status(404).json({message: 'Transação não encontrado'})
        }
        // Atualiza todos os campos da tabela(PUT Substituição completa)
        const comando = `UPDATE agendamentos SET data_hora = $1, status = $2 WHERE
        id_agendamento = $3`;
        const valores = [data_hora, status, id_agendamento];
        await BD.query(comando, valores);

        return res.status(200).json('Transação foi atualizado!');
    }catch(error){
        console.error('Erro ao atualizar agendamentos', error.message);
        return  res.status(500).json({error: 'Erro ao atualizar agendamentos'})
    }
}) // todo

//todo =========================  ^  PUT  ^  ============================

router.delete('/agendamentos/:id_agendamento', async(req, res) =>{
    const {id_agendamento} = req.params;
    try{
        //Executa o comando de delete
        // const comando = `DELETE FROM categoria WHERE id_agendamento = $1`
        const comando = `DELETE FROM agendamentos WHERE id_agendamento = $1 `
        await BD.query(comando, [id_agendamento])
        return res.status(200).json({message: "Agendamento removida com sucesso"})
    }catch(error){
        console.error('Erro ao atualizar agendamento', error.message)
        return res.status(500).json({message: "Erro interno so servidor" + error.message})
    }
})// ***

//! ==========================  ^  DELETE  ^  ===========================

export default router