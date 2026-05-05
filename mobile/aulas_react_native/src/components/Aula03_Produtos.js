import { View, FlatList, Text, Image } from "react-native-web"

const Aula03_Produtos = () => {
    const Produto = [
        {id:1, nome: 'peixe', preco: 299, estoque: 5, foto: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzeohmOvdEXT4i3VpYjp6t5-y7cE0EYUCdQpyiaJihL0Ca-2a66uN_-t69Qu3Xdgtj_GkhK7wqZF_yYCunHHsQLs21htC5OTLeG9vqQBs&s=10'},
        {id:2, nome: 'satelite', preco: 15000000, estoque: 2, foto: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5Y6KkflIkYoMiLL29ctd0Eo9_e3LfwuVWqA&s'},
    ]
    
    const exibirProduto = ( {item}) => {
        return(
            <View style={{ flexDirection: "column", justifyContent: "space-between", padding: 10 }}>
                <Text>id: {item.id}</Text>
                <Text>Nome: {item.nome}</Text>
                <Text>Preço: {item.preco}</Text>
                <Text>Estoque: {item.estoque}</Text>
                <Image source={item.foto} style={{width: 100, height: 100}}></Image>
            </View>
        )
    }
    
    return(
        <View>
            <Text style={{ textAlign: "center", fontSize: 20, fontWeight: "bold" }}>
                Lista de Produtos
            </Text>
            <FlatList 
                data={Produto}
                renderItem={exibirProduto}
                keyExtractor={(item) => item.id}
            />
        </View>
    )
}

export default Aula03_Produtos