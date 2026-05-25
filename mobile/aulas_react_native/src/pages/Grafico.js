import { View, Text, Button } from "react-native";

//^ Recebemos como props o navigation para podermos navegar entre as telas
const Cadastro = ( {navigation} ) => {
    return(
        <View style={{flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: '#ede5b9'}}>
            <Text style={{fontSize: 30}}>TELA GRAFICO</Text>
            {/* nos botoes, no onPress dizemos que queremos navegar para a pagina tal ao clicar */}
            <Button title="Ir para Tela de Relatorio" onPress={() => navigation.navigate('Relatorio')} />
            <Button title="Ir para Tela de Cadastro" onPress={() => navigation.navigate('Cadastro')} />
            <Button title="Voltar" onPress={() => navigation.goBack()} />
        </View>
    )
}

export default Cadastro