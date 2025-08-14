import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const TopCategory = () => {
  return (
    <View style={styles.container}>
      <Text style={{fontSize:20,fontWeight: '600', flexShrink: 1}}>Top Category</Text>
      <TouchableOpacity>
      <Text style={{fontSize:16, color:'#F17547', flexShrink: 1}}>See All</Text>
      </TouchableOpacity>
    </View>
  )
}

export default TopCategory

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
         minWidth: 0,
         width: '100%'
    },
})