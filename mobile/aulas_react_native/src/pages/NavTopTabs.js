import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { NavigationContainer } from '@react-navigation/native'

// Importando as telas do projeto
import Home from './Home'
import Cadastro from './Cadastro'
import Relatorio from './Relatorio'
import Grafico from './Grafico'
import Login from './Login'
import NavDrawer from './NavDrawer'

// Criando uma constante que cria o estilo de navegação em Stack
const Tab = createMaterialTopTabNavigator();

const NavTopTab = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator initialRouteName='Login'>
                {/* Em name colocamos o nome da tela que outras telas chamarão */}
                {/* Em component colocamos o componete que queremos renderizar */}
                <Tab.Screen name='Home' component={Home} 
                    options={{
                        title: 'ᓚᘏᗢ',
                        headerTitleAlign: 'center',
                        headerStyle: { backgroundColor: '#aaa' }
                    }}
                />
                <Tab.Screen name='Login' component={Login} 
                    options={{
                        title: 'logni',
                        headerTitleAlign: 'center',
                        headerStyle: { backgroundColor: '#aaa' }
                    }}
                />
                <Tab.Screen name='MenuPrincipal' component={NavDrawer} 
                    options={{
                        headerShown: false,
                        headerTitleAlign: 'center',
                        headerStyle: { backgroundColor: '#aaa' }
                    }}
                />
                <Tab.Screen name='Cadastro' component={Cadastro} 
                    options={{
                        title: '（；´д｀）ゞ Cadastro',
                        headerStyle: { backgroundColor: '#447' },
                        headerTintColor: '#CCf',
                        headerTitleAlign: 'center'
                    }}
                    />
                <Tab.Screen name='Relatorio' component={Relatorio} 
                    options={{
                        title: 'ヾ(•ω•`)o Relatorio',
                        headerStyle: { backgroundColor: 'rgb(188, 138, 197)' },
                        headerTitleAlign: 'center'
                    }}
                />
                <Tab.Screen name='Grafico' component={Grafico} 
                    options={{
                        title: '(*^_^*) Tela de Gráfico',
                        // headerShown: false
                        headerStyle: { backgroundColor: 'rgb(177, 144, 103)' },
                        headerTintColor: '#ff0',
                        headerTitleAlign: 'center'
                    }}
                />

            </Tab.Navigator>
        </NavigationContainer>
    )
}

export default NavTopTab