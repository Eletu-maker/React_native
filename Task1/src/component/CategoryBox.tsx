import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import { Cate1 } from '../asset/Icon'
interface CategoryBoxProps {
  icon?: React.ReactNode;
  isSelected?: boolean;
 onPress?: ()=>void}
const CategoryBox : FC<CategoryBoxProps> = ({icon,isSelected= false, onPress}) => {
  return (
    <TouchableOpacity style={[styles.container, {backgroundColor: isSelected ? "#F17547" : "#F5F5F5"}]} onPress={onPress}>
      {icon}
    </TouchableOpacity>
  )
}

export default CategoryBox

const styles = StyleSheet.create({
    container: {
        width: 70,
        height: 70,
        
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 10,
        marginVertical: 10,
    },
})