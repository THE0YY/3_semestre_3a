import { Router } from "express";
import { BD } from "../../db.js";
const router = Router();

//Criando o endpoint para listar todos os serviços
router.get('/servicos', async(req, res) =>{
    try{
        //cria uma variavel para enviar o comando sql
        const comando = `SELECT * FROM servicos`

        //cria uma variavel para receber o retorno do sql
        const servicos = await BD.query(comando);

        //retorno para a pagina, o json com os dados 
        //buscados do sql
        return res.status(200).json(servicos.rows);//200 ok
    }catch(error){
        console.error('Erro ao listar servicos', error.message);
        return res.status(500).json({error: 'Erro ao listar servicos'})
    }
}) // ***


//Endpoint seguro contra sql Injection
router.post('/servicos', async(req, res) => {
    const { nome, preco, descricao, } = req.body;
    try{
        const comando = `INSERT INTO servicos(nome, preco, descricao) VALUES($1, $2, $3)`
        const valores = [ nome, preco, descricao ];

        await BD.query(comando, valores)
        console.log(comando,valores);

        return res.status(201).json("Categoria cadastrada.");
    }catch(error){
        console.error('Erro ao cadastrar serviços', error.message);
        return  res.status(500).json({error: 'Erro ao cadastrar serviços'})
    }
}) // ***

// endpoint para atualizar um unico serviço
// recebendo o parametro pelo id e buscando o serviço
router.put('/servicos/:id_servico', async(req, res) =>{
    // Id recebido via parametro
    const {id_servico} = req.params;

    // Dados do Categoria recebido via Corpo da página
    const { nome, preco, descricao } = req.body;
    try{
        //Verificar se o Categoria existe
        const verificarCategoria = await BD.query(`SELECT * FROM servicos
            WHERE id_servico = $1`, [id_servico])
        if(verificarCategoria.rows.length === 0){
            return res.status(404).json({message: 'Categoria não encontrado'})
        }

        // Atualiza todos os campos da tabela(PUT Substituição completa)
        const comando = `UPDATE servicos SET nome = $1, preco = $2, descricao = $3 WHERE
        id_servico = $4`;
        const valores = [ nome, preco, descricao, id_servico ];
        await BD.query(comando, valores);

        return res.status(200).json('Categoria foi atualizado!');
    }catch(error){
        console.error('Erro ao atualizar serviço', error.message);
        return  res.status(500).json({error: 'Erro ao atualizar servicos'})
    }
}) // ***


router.delete('/servicos/:id_servico', async(req, res) =>{
    const {id_servico} = req.params;
    try{
        //Executa o comando de delete
        // const comando = `DELETE FROM categoria WHERE id_servico = $1`
        const comando = `DELETE FROM servicos WHERE id_servico = $1 `
        await BD.query(comando, [id_servico])
        return res.status(200).json({message: "Serviço removido com sucesso"})
    }catch(error){
        console.error('Erro ao atualizar serviço', error.message)
        return res.status(500).json({message: "Erro interno so servidor" + error.message})
    }
}) // todo

export default router