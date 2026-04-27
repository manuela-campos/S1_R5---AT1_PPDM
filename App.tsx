import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./src/screens/Home";
import Produtos from "./src/screens/Produtos";
import Categorias from "./src/screens/Categorias";
import { Categoria } from "./src/screens/Categorias"; 
import CategoriasNovas from "./src/screens/NovaCategoria";

export type RootStackParamList = {
  Home: undefined;
  Produtos: undefined;
  Categorias: undefined;
  NovaCategoria: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={Home}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Produtos" component={Produtos} />
        <Stack.Screen name="Categorias" component={Categorias}/>
        <Stack.Screen name="NovaCategoria" component={CategoriasNovas}/>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
