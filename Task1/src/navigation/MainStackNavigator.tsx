import { createStackNavigator } from "@react-navigation/stack";
import CategoryPage from "../screen/CategoryPage";
import HomePage from "../screen/HomePage";
import IntroScreen from "../screen/IntroScreen";
import LoginPage from "../screen/LoginPage";

const Stack = createStackNavigator();

function MainStackNavigator() {
  return (
    <Stack.Navigator screenOptions={
        {
            headerShown: false
        }
    }>
      <Stack.Screen name="Home" component={HomePage} />
      <Stack.Screen name="Login" component={LoginPage} />
      <Stack.Screen name="IntroScreen" component={IntroScreen} />
      <Stack.Screen name="Category" component={CategoryPage} />
    </Stack.Navigator>
  );
}

export default MainStackNavigator;
