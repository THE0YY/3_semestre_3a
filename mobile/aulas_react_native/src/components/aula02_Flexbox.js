import { View, Text, StyleSheet } from "react-native";

export default function Aula02_Flexbox () {
    return(
        <View style={s.conteudo}>
            <Text style={s.caixa} >1</Text>
            <Text style={s.caixa} >2</Text>
            <Text style={s.caixa} >3</Text>
        </View>
    )
}

const s = StyleSheet.create({
    conteudo: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'blue',
        height: 100
    },
    caixa: {
        width: 50,
        height: 50,
        backgroundColor: 'lightblue',
        textAlign: 'center',
        lineHeight: 50
    }
})