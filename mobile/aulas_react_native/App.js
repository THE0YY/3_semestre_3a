// //! IMPORTAMOS TODAS AS BIBLIOTECAS E COMPONENTES IGUAL AO REACT
// import { StatusBar } from 'expo-status-bar';
// //^ Todo componente utilizado em React Native precisa ser importado
// import { View, ScrollView } from 'react-native';
// import Aula01 from './src/components/Aula01.js'
// import Aula02 from './src/components/Aula02.js'
// import Aula03 from './src/components/Aula03.js';
// // import Aula03 from './src/components/Aula03.js'

// export default function App() {
//     return (
//         <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
//             <Aula01 />
//             <Aula02 />
//             <Aula03 />
//         </ScrollView>
//     );
// }

import NavStack from "./src/pages/NavStack";
import NavDrawer from "./src/pages/NavDrawer";
import NavTopTab from "./src/pages/NavTopTabs";
import NavBottomTab from "./src/pages/NavBottomTabs";

export default function App () {
    return(
        <NavBottomTab />
        // <NavTopTab />
        // <NavStack />
        // <NavDrawer />
    )
}