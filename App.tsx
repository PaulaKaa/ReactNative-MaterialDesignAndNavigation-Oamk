import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Homescreen from "./screens/HomeScreen";
import SecondScreen from "./screens/SecondScreen";
import MainAppbar from "./components/MainAppbar";
import { RootStackParamList } from "./types/navigation";

//Tuntidemoa apua käyttäen tehty

//Install npm install @react-navigation/native AND npx expo install react-native-screens react-native-safe-area-context AND npm install @react-navigation/native-stack AND npm install react-native-paper


//Create stack
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
      initialRouteName="Home"
      screenOptions={{
        header: (props) => <MainAppbar { ...props} />
      }}>
        <Stack.Screen name="Home" options={ {title: "MD Nav Demo"}} component={Homescreen} />
        <Stack.Screen name="SecondScreen" options={ {title: "MD Nav Demo"}} component={SecondScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
