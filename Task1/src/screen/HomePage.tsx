import { Button, StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import { Logo } from "../asset/Logo";
import { useNavigation } from "@react-navigation/native";

const HomePage = () => {
const navigation = useNavigation()

useEffect(()=>{
  setTimeout(() => {
    navigation.navigate('Login')
  },3000)
})

  return (
    <View style={styles.container}>
      <Logo />
      <Text style={styles.logoText}>stylish</Text>
      
    </View>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",

    alignItems: "center",
  },
  logoText: {
    color: "#F83758",
    fontWeight: "bold",
    fontSize: 40,
    marginLeft: 10,
    fontFamily: "LibreFranklin-Bold",
  },
});
