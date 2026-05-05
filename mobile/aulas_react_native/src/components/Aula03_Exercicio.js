import { View, FlatList, Text } from "react-native-web"

const Aula03_Exercicio = () => {
    const boletim = [
        {id: 1, aluno: 'le gusta', nota: 8.0, faltas: 4},
        {id: 2, aluno: 'sandiego', nota: 6.0, faltas: 12},
        {id: 3, aluno: 'napoleão', nota: 7.0, faltas: 8},
        {id: 4, aluno: 'febrerico', nota: 8.5, faltas: 2},
        {id: 5, aluno: 'el condor pasa', nota: 9.5, faltas: 0}
    ]
    
    const exibirBoletim = ( {item}) => {
        return(
            <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 10 }}>
                <Text>id: {item.id}</Text>
                <Text>Nome: {item.aluno}</Text>
                <Text>Faltas: {item.faltas}</Text>
                <Text>Media: {item.nota}</Text>
            </View>
        )
    }
    
    return(
        <View>
            <Text style={{ textAlign: "center", fontSize: 20, fontWeight: "bold" }}>
                Boletim 2ºA
            </Text>
            <FlatList 
                data={boletim}
                renderItem={exibirBoletim}
                keyExtractor={(item) => item.id}
            />
        </View>
    )
}

export default Aula03_Exercicio