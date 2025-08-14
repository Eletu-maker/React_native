import { StyleSheet, Text, TouchableOpacity,   } from 'react-native'
import React from 'react'
import { SendIcon } from '../assets/icon'

const SendButton = () => {
  return (
    <TouchableOpacity style={styles.circle}>
      <SendIcon />
    </TouchableOpacity >
  )
}

export default SendButton

const styles = StyleSheet.create({
    circle:{
        height: 46,
        width: 46,
        borderRadius: 23,
        justifyContent: "center",
        alignContent: "center",
        backgroundColor: "#1077AF"
    }
})