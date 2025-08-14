import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { useNavigation } from "@react-navigation/native";
interface ButtonProps {
  text: string;
  nav: string;
}
const Button: FC<ButtonProps> = ({ text, nav }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate(nav)}
    >
      <Text style={{ color: "white", fontSize: 20, fontWeight: "bold" }}>
        {text}
      </Text>
    </TouchableOpacity>
  );
};
 
export default Button;

const styles = StyleSheet.create({
  container: {
    height: 50,
    width: 317,
    backgroundColor: "#F83758",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
    alignSelf: "center",
  },
});
