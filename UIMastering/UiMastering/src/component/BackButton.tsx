import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react'

const BackButton = () => {
  return (
    <TouchableOpacity>
    <View style={styles.container}>
        
      <Ionicons name="chevron-back-sharp" size={24} color="black" />
    </View>
    </TouchableOpacity>
  )
}

export default BackButton

const styles = StyleSheet.create({
    container:{
        width:32,
        height:32,
        borderRadius:16,
        backgroundColor: "#ECF0F4",
        justifyContent:"center",
        alignContent: "center",
        
    }
})