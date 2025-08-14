import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { CardIcon } from '../assets/icon'

const BankCardBox = () => {
  return (
    <View style={styles.container}>
      <CardIcon/>
      <Text style={{
        fontSize: 16,
        fontWeight:'bold',
        color:"#32343E",
        marginTop:17
      }}>No master card added</Text>
      <Text style={{
        color: '#2D2D2D',
        fontSize: 15,
        marginTop: 6,
        textAlign: 'center',
        width:"90%"
      }}>You can add a mastercard and save it for later</Text>
    </View>
  )
}

export default BankCardBox

const styles = StyleSheet.create({
    container:{
        backgroundColor: '#F7F8F9',
        padding: 35,
        borderRadius:10,
        marginTop: 25,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30

    }
})