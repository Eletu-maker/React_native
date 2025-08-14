import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { MenuIcon, SearchIcon } from '../asset/Icon'

const TopBar = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.icon}>
        <MenuIcon />
      </TouchableOpacity>
      <TouchableOpacity style={styles.icon}>
        <SearchIcon />
      </TouchableOpacity>
    </View>
  )
}

export default TopBar

const styles = StyleSheet.create({
    container:{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 10,
  
        
    },
    icon: {
        width: 40,
        height: 40,
        backgroundColor: "#F5F5F5",
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
    },
})