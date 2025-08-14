import { Keyboard, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { FC } from 'react'

interface AppTextInputProps {
  value: string;
  onchange: (text: string) => void;
  placeholder: string;
  Keyboard?: "default" | "numeric" | "email-address" | "phone-pad";
}


const AppTextInput: FC<AppTextInputProps> = ({value,Keyboard,onchange,placeholder}) => {
  return (
    <View style={styles.container}>
      <TextInput 
      value={value}
      onChangeText={onchange}
      placeholder={placeholder}
      keyboardType={Keyboard}

      />
    </View>
  ) 
}

export default AppTextInput

const styles = StyleSheet.create({
    container:{
        backgroundColor: "gray",
        width: "100%",
        height: 50,
        borderRadius: 10,
        justifyContent: "center",
        paddingHorizontal: 10,
        marginBottom:20
    }
})