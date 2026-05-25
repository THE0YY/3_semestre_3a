import { View, Text, Image, TextInput, Button, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import Logo from '../../assets/icon.png'
import { LinearGradient } from 'expo-linear-gradient'
import Aula02_Flexbox from "./aula02_Flexbox";
import Hr from "./Hr";

export default function Aula02() {
    const [nome, setNome] = useState('')

    return (
        <View>
            <Hr />
            <Text>Aula 02 - Componentes Basicos</Text>
            <Text>Conhecendo os principais componentes do React Native</Text>

            {/* Inserindo imagem da internet */}
            <Image source={{ uri: 'https://picsum.photos/300/200' }} style={{ width: 300, height: 200 }} />

            {/* Inserindo uma imagem diretamento do caminho do arquivo */}
            <Image source={require = ('../../assets/icon.png')} style={{ width: 50, height: 50 }} />

            {/* Inserindo imagem referenciando como componente */}
            <Image source={Logo} style={{ width: 50, height: 50 }} />

            <TextInput placeholder="Digite seu nome" style={s.botao_texto} onChangeText={setNome}/>

            <Text>Seu nome é {nome}</Text>

            {/* Botao com poucas possibilidades de estilização */}
            <Button title="Clique Aqui" onPress={() => {console.log(nome)}} />

            {/* Botao com controle total de estilizacao */}
            <TouchableOpacity onPress={() => {console.log(nome)}} style={s.botao}>
                <Image source={Logo} style={{ width: 50, height: 50 }} />
                <Text style={s.texto}>Botão TouchableOpacity</Text>
            </TouchableOpacity>

            <LinearGradient colors={['red', 'green', 'blue']} style={{height:50}}>
            </LinearGradient>

            <Aula02_Flexbox />
        </View>
    )
}

// Utilizando o stylesheet do React native para que ele converta a estilização o pardrão dos componentes nativos
const s = StyleSheet.create({
    botao: {
        padding: 12,
        borderRadius: 8,
        alignItems:"center",
        backgroundColor: '#0d9'
    },
    texto: {color: "white",
        fontSize: 16,
        fontWeight: "bold"
    },
    botao_texto: { borderWidth: 1,
        padding: 10,
        marginBottom: 10 }
})