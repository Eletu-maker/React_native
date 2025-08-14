import axios from "axios";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import HomeScreen from "./src/Screen/HomeScreen";

export default function App() {
  

  return (
    <View style={{ flex: 1 }}>
     <HomeScreen/>
    </View>
  );
}


