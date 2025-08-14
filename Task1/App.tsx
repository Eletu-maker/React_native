import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import HomePage from "./src/screen/HomePage";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import LoginPage from "./src/screen/LoginPage";
import IntroScreen from "./src/screen/IntroScreen";
import CategoryPage from "./src/screen/CategoryPage";
import { NavigationContainer } from "@react-navigation/native";
import MainStackNavigator from "./src/navigation/MainStackNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <NavigationContainer>
<MainStackNavigator/>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({});
