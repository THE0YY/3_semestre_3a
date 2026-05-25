import { createDrawerNavigator } from '@react-navigation/drawer'
import { NavigationContainer } from '@react-navigation/native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

// Importando as telas do projeto
import Home from './Home'
import Cadastro from './Cadastro'
import Relatorio from './Relatorio'
import Grafico from './Grafico'
import Aula01 from '../components/Aula01.js'
import Aula02 from '../components/Aula02.js'
import Aula03 from '../components/Aula03.js'
import Aula04 from '../components/Aula04.js'
import Aula05 from '../components/Aula05.js' 
import Aula06 from '../components/Aula06.js' 
import Aula07 from '../components/Aula07.js';


// Criando uma constante que cria o estilo de navegação em Stack
const Drawer = createDrawerNavigator();

const NavDrawer = () => {
    return (
        // <NavigationContainer>
            <Drawer.Navigator
                screenOptions={{
                    drawerStyle: {backgroundColor: '#c6cbef', width: 340},
                    drawerLabelStyle: {fontSize: 18},
                    drawerActiveBackgroundColor: '#e9e9e9',
                    drawerActiveTintColor: '#008069'
                }}>
                {/* Em name colocamos o nome da tela que outras telas chamarão */}
                {/* Em component colocamos o componete que queremos renderizar */}
                <Drawer.Screen name='Home' component={Home} 
                    options={{
                        drawerIcon: ({size, color}) => <MaterialIcons name="home" size={size} color={color} />,
                        title: 'Home',
                        headerTitleAlign: 'center',
                        headerStyle: { backgroundColor: '#aaa' }
                    }}
                />
                <Drawer.Screen name='Cadastro' component={Cadastro} 
                    options={{
                        drawerIcon: ({size, color}) => <MaterialIcons name="login" size={size} color={color} />,
                        title: 'Cadastro',
                        headerStyle: { backgroundColor: '#447' },
                        headerTintColor: '#CCf',
                        headerTitleAlign: 'center'
                    }}
                    />
                <Drawer.Screen name='Relatorio' component={Relatorio} 
                    options={{
                        drawerIcon: ({size, color}) => <MaterialIcons name="announcement" size={size} color={color} />,
                        title: 'Relatorio',
                        headerStyle: { backgroundColor: 'rgb(188, 138, 197)' },
                        headerTitleAlign: 'center'
                    }}
                />
                <Drawer.Screen name='Grafico' component={Grafico} 
                    options={{
                        drawerIcon: ({size, color}) => <MaterialIcons name="area-chart" size={size} color={color} />,
                        title: 'Gráfico',
                        // headerShown: false
                        headerStyle: { backgroundColor: 'rgb(177, 144, 103)' },
                        headerTintColor: '#ff0',
                        headerTitleAlign: 'center'
                    }}
                />
                <Drawer.Screen name='Aula 01' component={Aula01 } options={{drawerIcon: ({size, color}) => <MaterialIcons name="tab" size={size} color={color} /> }}/>
                <Drawer.Screen name='Aula 02' component={Aula02} options={{drawerIcon: ({size, color}) => <MaterialIcons name="tab" size={size} color={color} /> }}/>
                <Drawer.Screen name='Aula 03' component={Aula03} options={{drawerIcon: ({size, color}) => <MaterialIcons name="tab" size={size} color={color} /> }}/>
                <Drawer.Screen name='Aula 04' component={Aula04} options={{drawerIcon: ({size, color}) => <MaterialIcons name="tab" size={size} color={color} /> }}/>
                <Drawer.Screen name='Aula 05' component={Aula05} options={{drawerIcon: ({size, color}) => <MaterialIcons name="tab" size={size} color={color} /> }}/>
                <Drawer.Screen name='Aula 06' component={Aula06} options={{drawerIcon: ({size, color}) => <MaterialIcons name="tab" size={size} color={color} /> }}/>
                <Drawer.Screen name='Aula 07' component={Aula07} options={{drawerIcon: ({size, color}) => <MaterialIcons name="tab" size={size} color={color} /> }}/>

            </Drawer.Navigator>
    )
}

export default NavDrawer