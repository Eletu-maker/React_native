import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC, ReactNode } from 'react'
import { CashIcon } from '../assets/icon'
import Entypo from '@expo/vector-icons/Entypo';

interface PayMethodCard {
    isSelected: boolean,
    title: string,
    icon: ReactNode,
    onPress?: ()=>void
}

const PayMethodCard: FC<PayMethodCard> = ({isSelected= false, title,icon, onPress}) => {
  return (
    <TouchableOpacity onPress={onPress} style={{width:85}}>
        {isSelected&&<View style={styles.checkMarkContainer}>
            <Entypo name="check" size={12} color="#fff" />
            </View>}
        <View style={[styles.card, isSelected&& styles.selectedCard]}>
        {icon}
        </View>
      <Text style={styles.label}>{title}</Text>
    </TouchableOpacity>
  )
}

export default PayMethodCard

const styles = StyleSheet.create({
    card:{
        backgroundColor:"#F0F5FA",
        borderRadius: 10,
        width: 85,
        height: 72,
        justifyContent: "center",
        alignItems: "center"
    },
    label:{
        fontSize: 14,
        color:'#464E57',
        marginTop: 4,
        textAlign: 'center'
    },
    selectedCard:{
        backgroundColor: '#fff',
        borderWidth:2,
        borderColor: "#FF7622"
    },
    checkMarkContainer:{
        height: 24,
        width: 24,
        borderRadius:16,
        borderWidth: 2,
        borderColor: "#fff",
        backgroundColor:"#FF7622",
        position: "absolute",
        zIndex: 1,
        top: -10,
        right: -5,
        justifyContent: 'center',
        alignItems: 'center'
    }
})