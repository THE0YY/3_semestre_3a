import { useState } from 'react'
import { Text, View, TextInput, TouchableOpacity,FlatList, Image, StatusBar } from "react-native-web";
import Estilos, { corPrincipal, corSecundaria, corTextos, corFundo, corFundo2, corPlaceHolder } from "./Estilo";
import { MaterialIcons } from '@expo/vector-icons'

const ListaCompras = () => {
    //? Variavel de estado para o item que irei incluir na lista
    const [item, setItem] = useState('')
    const [listaCompras, setListaCompras] = useState([
        { id: 1, produto: '1 cartela de ovos 👍', comprado: false },
        { id: 2, produto: '2 niikitos de morango 🥸', comprado: true }
    ])

    //* Funcao para desenhar os itens na lista
    const exibirItens = ( { item } ) => {
        return(
            <TouchableOpacity style={Estilos.botaoItem}>
                <Text style={Estilos.textoBotaoItem}>{item.produto}</Text>
                <MaterialIcons name='delete' size={24} color={corPrincipal} />
            </TouchableOpacity>
        )
    }

    const botaoAdicionar = () => {
        //? Criando novo objeto do produto que estou adicionando
        const novoItem = { id: Date.now(), produto: item, comprado: false }
        //? Criando uma nova listaCompras, mantendo tudo da lista atual e acrescentando o novo item
        const novaLista = [...listaCompras, novoItem]
        //? Atribuo a nova lista á lista de compras que estou exibindo no app
        if (item != ''){
            setListaCompras(novaLista)
            setItem('')
        }
    }

    return(
        <View style={Estilos.conteudo}>
            <StatusBar backgroundColor={corFundo} barStyle='light-content' />
            <View style={Estilos.header}>
                <Image source={require('../assets/logo_lista_compras.png')} style={Estilos.logo} />
            </View>

            <View style={Estilos.corpo}>
                <View style={Estilos.inputContainer}>
                    <TextInput
                        placeholder='Adicione um novo item na lista'
                        style={Estilos.input}
                        value={item} onChangeText={setItem}
                        placeholderTextColor={corPlaceHolder}
                    />

                    <TouchableOpacity style={Estilos.botao} onPress={botaoAdicionar} >
                        <Text style={Estilos.textoBotao}>+</Text>
                    </TouchableOpacity>
                </View>

                {/* Lista dos produtos */}
                <FlatList 
                    //~ No atributo data enviamos o vetor de dados da lista
                    data={ listaCompras }
                    //~ No atributo renderItem enviamos a funcao que desenha o item
                    renderItem={ exibirItens }
                    //~ No atributo keyExtractor precisamos enviar um id unico
                    keyExtractor={ item => item.id }
                />
            </View>
        </View>
    )
}

export default ListaCompras