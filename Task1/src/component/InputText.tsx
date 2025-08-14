import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import Entypo from "@expo/vector-icons/Entypo";

interface InputTextProps {
  text: string;
  startIcon?: React.ReactNode;
  hiddenIcon?: boolean;
}
const InputText: FC<InputTextProps> = ({ text, startIcon, hiddenIcon }) => {
  const [showPassword, setShowPassword] = React.useState(false);
  return (
    <View style={{ justifyContent: "center", alignItems: "center" }}>
      <View style={styles.input}>
        {startIcon}

        <TextInput
          placeholder={text}
          secureTextEntry={showPassword}
          style={{ paddingStart: 10 ,flex: 1}}
        ></TextInput>
        {hiddenIcon && (
          <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
            style={{
              justifyContent: "flex-end",
              flex: 1,
              alignItems: "flex-end",
            }}
            
          >
            <Entypo name="eye" size={24} color="black" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default InputText;

const styles = StyleSheet.create({
  input: {
    height: 50,
    borderColor: "#F3F3F3",
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: "grey",
    width: 317,
    flexDirection: "row",
    alignItems: "center",
    marginVertical:10,
    paddingHorizontal: 15,
  },
});
