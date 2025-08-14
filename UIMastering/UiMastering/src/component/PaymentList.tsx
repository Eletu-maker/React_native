import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { CashIcon, MasterIcon, PaypalIcon, VisaIcon } from '../assets/icon'
import PayMethodCard from './PayMethodCard'


const paymentMethod = [
    {title: "Cash", icon : <CashIcon/>},
    {title: "Master Card", icon: <MasterIcon/>},
    {title: "Visa", icon : <VisaIcon/>},
    {title: "Paypal", icon: <PaypalIcon/>}

]

const PaymentList = () => {

    const [selected , setSelected] = useState("")
  return (
    <View>
      <FlatList
        data={paymentMethod}
        keyExtractor={(item) =>item.title}
         renderItem={({item}) => <PayMethodCard title={item.title} 
         icon={item.icon} 
         onPress={()=>setSelected(item.title)}
         isSelected={selected=== item.title}
         />}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{paddingTop:10, gap: 16,paddingHorizontal:20}}

/>  
    </View>
  )
}

export default PaymentList

const styles = StyleSheet.create({})