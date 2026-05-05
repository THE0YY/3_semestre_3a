//! IMPORTAMOS TODAS AS BIBLIOTECAS E COMPONENTES IGUAL AO REACT
import { StatusBar } from 'expo-status-bar';
//^ Todo componente utilizado em React Native precisa ser importado
import { StyleSheet, Text, View } from 'react-native';

export default function Aula01() {
    return (
        // O comonente View é como se fosse a DataView, MAIS, HEADER, FOOTER, SECTION
        <View style={s.container}>
            {/* O componente Text é como se fosse o P, H1, H2, H3, SPAN, LABEL */}
            <Text style={s.titulo}>Hello world!</Text>
            <Text>Olá, esse é meu primeiro App!!! \o/</Text>
            <View style={{ width: "100%" }}>
                <Text style={s.texto1}>Catapimbas (＃°Д°)</Text>
                <Text style={s.texto2}>Catapimbas (＃°Д°)</Text>
                <Text style={s.texto3}>Catapimbas (＃°Д°)</Text>
            </View>
            <StatusBar style="auto" />
        </View>
    );
}

//! Para fazermos uma estilização utilizamos um objeto e o componente StyleSheet
// Igualmente em React

const s = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    titulo: {
        fontSize: 20
    },
    texto1: {
        textAlign: "left",
        color: "#00f"
    },
    texto2: {
        textAlign: "right",
        fontWeight: "bold"
    },
    texto3: {
        textAlign: "center",
        color: "#f00"
    }
});