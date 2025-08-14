import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FoodLogo from '../assets/FoodLogo'
import Design from '../assets/Design'

const IntroScreen = () => {
  return (
    <View style={styles.container}>
    
     <FoodLogo/>
     <Design style={styles.design}/>
    </View>
  )
}

export default IntroScreen

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
    },
    design:{
        position:"absolute",
        bottom: 0,
        right: 0
    }
})