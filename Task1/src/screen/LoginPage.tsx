import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import InputText from '../component/InputText'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Entypo from '@expo/vector-icons/Entypo';
import Button from '../component/Button';
import OptionalSignup from '../component/OptionalSignup';

const lock=<Entypo name="lock" size={24} color="black" />
const icon = <FontAwesome name="user" size={24} color="black" />
const LoginPage = () => {
  return (
    <View style={styles.container}>
        
      <Text style={styles.text} >WELCOME BACK!</Text>
      <InputText text='username' startIcon={icon} />
      <InputText text='password' startIcon={lock} hiddenIcon />
      <TouchableOpacity style={{alignSelf: 'flex-end', marginRight: 20 , marginBottom: 20}}>
        <Text style={{color: "#F83758", fontWeight: "bold"}}>Forgot Password?</Text>    
        </TouchableOpacity>
        <View style={{marginBottom: 30}} >
            <Button text='login' nav="IntroScreen"/>
        </View>
      
      <OptionalSignup/>
    </View>
  )
}

export default LoginPage

const styles = StyleSheet.create({
    text: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#000000",
        width: "40%",
        marginBottom:30
    },
    container:{
        marginHorizontal:20,
        marginVertical:30
    }
})