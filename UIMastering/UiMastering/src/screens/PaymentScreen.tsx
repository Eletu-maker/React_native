import { StyleSheet, Text, View } from "react-native";
import React from "react";
import BackButton from "../component/BackButton";
import PayMethodCard from "../component/PayMethodCard";
import PaymentList from "../component/PaymentList";
import BankCardBox from "../component/BankCardBox";
import AddButton from "../component/AddButton";

const PaymentScreen = () => {
  return (
    <View style={{ flex: 1, paddingTop: 30 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 37,
          paddingHorizontal: 24,
        }}
      >
        <BackButton />
        <Text
          style={{
            fontSize: 20,
            color: "#181C2E",
            width: "100%",
            marginStart: 18,
          }}
        >
          Payment
        </Text>
      </View >
      <PaymentList />
      <View style={{paddingHorizontal: 16}}>
        <BankCardBox />
      </View>
      <AddButton tex="Add New" c="#FF7622" bc="#F0F5FA" hasIcon={true}/>
      <View style={{ flexDirection: "row", paddingHorizontal: 16, marginTop: 20 ,alignItems:'center', paddingTop:30

      }}>
        <Text style={{color:"#A0A5BA",fontSize:14,fontWeight:400, width:'14%'}}>TOTAL:</Text>
        <Text style={{color:'#181C2E',fontSize:30}}>$ 96</Text>
      </View>
      <AddButton tex="PAY & CONFIRM" c="#F0F5FA" bc="#FF7622" hasIcon={false}/>
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({});
