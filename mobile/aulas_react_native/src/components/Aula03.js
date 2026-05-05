import { View, Text, FlatList } from "react-native"
import Hr from "./Hr"
import Aula03_Exercicio from "./Aula03_Exercicio"
import Aula03_Produtos from "./Aula03_Produtos"

const Aula03 = () => {
    //? Definindo um vetor de turmas como fonte de dados para lista
    const turmas = [
        {id: 1, turma: '3º A', pg: 10},
        {id: 2, turma: '3º B', pg: 8 },
        {id: 3, turma: '2º A', pg: 6 },
        {id: 4, turma: '2º B', pg: 2 }
    ]
    
    // function exibirItensLista ( {linha} ) {}
    const exibirItensLista = ( {item} ) => {
        return(
            <Text> {item.turma} </Text>
        )
    }   

    const exibirItensListaInterclasse = ( {item} ) => {
        return(
            <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 10 }}>
                <Text> {item.id}* </Text>
                <Text> Turma: {item.turma} </Text>
                <Text> Pontos: {item.pg}</Text>
            </View>
        )
    }
    return (
        <View>
            <Hr />
            <Text>Aula 04 - Listas com FlatList</Text>
            <Text>Aprendendo a manipular listqas em React Native</Text>
            <Hr />
            <Text>Listando lista com map()</Text>
            {
                turmas.map( ( linha ) => (
                    <Text key={linha.id}> {linha.turma} </Text>
                ) )
            }
            <Text>Lista com o FlatList</Text>
            {/* componente FlatList para exibir dados. Este componente é mais otimizado
             e eficiente para exibição de listas */}
            <FlatList 
                data={turmas}                           //* Passando o vetor de turmas para o Flat como props
                renderItem={exibirItensLista}           //* Função que "desenha" os itens
                keyExtractor={(item) => item.id}        //* Função que gerencia as chaves unicas da lista
            />
            <Hr />
            {/* Classificação do intercalsse do SESI utilizando FlatList */}
            <Text style={{ textAlign: "center", fontSize: 20, fontWeight: "bold" }}>
                Intercalsse SESI 2026
            </Text>
            <FlatList 
                data={turmas}
                renderItem={exibirItensListaInterclasse}
                keyExtractor={(item) => item.id}
            />
            <Hr />
            <Aula03_Exercicio />
            <Hr />
            <Aula03_Produtos />
        </View>
    )
}

export default Aula03