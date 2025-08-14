import React, { useState } from 'react'
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import EvilIcons from '@expo/vector-icons/EvilIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
export default function Profile  () {

    const [img, setImg] = useState(require("../assets/icon.png"))
    const change =()=>{
        setImg(require("../assets/image1.jpg"))
    }
  return (
    <View>
     <Text style={styles.describe}>Running on {Platform.OS ==="android"?"Android":"IPhone"}</Text>
     <Image 
     source={img}
     style={styles.image} />
     <View style={styles.updateIcon}>
        <TouchableOpacity onPress={change}>
     <AntDesign name="camera" size={35} color="black" alignSelf="center"  />
     </TouchableOpacity>
     </View>
     <Text style={styles.name}>Eletu Usman</Text>
     <Text style={styles.carrier}>Software Developer</Text>

    </View>
  )
}

const styles = StyleSheet.create({
    describe:{
        fontSize: 20,
        color: "black",
        textAlign: "center",
        marginVertical: 10
    },
    image:{
        width: 200,
        height: 200,
        borderRadius: 100,
        alignSelf:"center",
        marginBottom:10
    },
    updateIcon:{
        backgroundColor: "white",
        position: "absolute",
        padding: 5,
        borderRadius:20,
        width:50,
        top: 200,
        left: 240
    },
    name:{
        fontSize: 30,
        alignSelf: "center",
        width:"40%",
        marginVertical: 10
    },
    carrier:{
        fontSize: 20,
        color: "white",
        alignSelf:"center",
        width: "42%"
    }
}) 

 
