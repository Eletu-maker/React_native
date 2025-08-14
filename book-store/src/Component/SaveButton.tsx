import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const SaveButton = ({save}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={save}>
      <Text style={[styles.text,{flexShrink:1}]}>Save</Text>
    </TouchableOpacity>
  )
}

export default SaveButton

const styles = StyleSheet.create({
    container:{
        width: "100%",
        height: 50,
        backgroundColor: "blue",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 10,   },
        text: {
            color: "white",
            fontSize: 18,
            fontWeight: "bold",
        }
})