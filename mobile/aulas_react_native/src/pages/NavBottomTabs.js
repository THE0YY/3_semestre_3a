import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

// Importando as telas do projeto
import Home from './Home'
import Cadastro from './Cadastro'
import Relatorio from './Relatorio'
import Grafico from './Grafico'
import Login from './Login'
import NavDrawer from './NavDrawer'

// Criando uma constante que cria o estilo de navegação em Stack
const Tab = createBottomTabNavigator();

const NavBottomTab = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator initialRouteName='Login'>
                {/* Em name colocamos o nome da tela que outras telas chamarão */}
                {/* Em component colocamos o componete que queremos renderizar */}
                <Tab.Screen name='Home' component={Home} 
                    options={{
                        tabBarIcon: ({size, color}) => <MaterialIcons name="home" size={size} color={color} />,
                        title: 'Home',
                        headerTitleAlign: 'center',
                        headerStyle: { backgroundColor: '#aaa' }
                    }}
                />
                <Tab.Screen name='Login' component={Login} 
                    options={{
                        tabBarIcon: ({size, color}) => <MaterialIcons name="login" size={size} color={color} />,
                        title: 'logni',
                        headerTitleAlign: 'center',
                        headerStyle: { backgroundColor: '#aaa' }
                    }}
                />
                <Tab.Screen name='MenuPrincipal' component={NavDrawer} 
                    options={{
                        tabBarIcon: ({size, color}) => <MaterialIcons name="menu" size={size} color={color} />,
                        headerShown: false,
                        headerTitleAlign: 'center',
                        headerStyle: { backgroundColor: '#aaa' }
                    }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    )
}

export default NavBottomTab