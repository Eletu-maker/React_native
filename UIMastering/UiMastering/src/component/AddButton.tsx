import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';

interface AddButton{
    tex:string,
    c: string,
    bc: string,
    hasIcon?: boolean 
}

const AddButton: FC<AddButton> = ({tex,c,bc,hasIcon}) => {
  return (
    <TouchableOpacity style={[styles.container,{backgroundColor: bc}]} >
        {hasIcon&& <AntDesign name="plus" size={24} color="#FF7622"  />}
        
      <Text style={{
        fontSize: 15,
        color: c,
        width: '30%',
        textAlign: 'center',
      }}> {tex}</Text>
    </TouchableOpacity>
  )
}

export default AddButton

const styles = StyleSheet.create({
    container:{
        borderColor: "#F0F5FA",
        borderWidth: 2,
        backgroundColor:"#fff",
        borderRadius:10,
        paddingVertical: 22,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        marginTop: 15 ,
       
        marginHorizontal: 16,

    }
})