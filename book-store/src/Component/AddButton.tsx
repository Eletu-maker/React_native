import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';
const AddButton = ({show}) => {
  return (
    <TouchableOpacity style={styles.container}>
     <AntDesign name="plus" size={30} color="white" onPress={show} />
    </TouchableOpacity>
  )
}

export default AddButton

const styles = StyleSheet.create({
    container: {
        height: 70,
        width: 70,
        borderRadius: 35,
        backgroundColor: "blue",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",

    }
})