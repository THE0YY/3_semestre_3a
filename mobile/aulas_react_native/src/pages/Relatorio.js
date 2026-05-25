import { View, Text, Button } from "react-native";

//^ Recebemos como props o navigation para podermos navegar entre as telas
const Relatorio = ( {navigation} ) => {
    return(
        <View style={{flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: '#edb9c1'}}>
            <Text style={{fontSize: 30}}>TELA RELATORIO</Text>
            {/* nos botoes, no onPress dizemos que queremos navegar para a pagina tal ao clicar */}
            <Button title="Ir para Tela de Cadastro" onPress={() => navigation.navigate('Cadastro')} />
            <Button title="Ir para Tela de Grafico" onPress={() => navigation.navigate('Grafico')} />
            <Button title="Voltar" onPress={() => navigation.goBack()} />
        </View>
    )
}

export default Relatorio