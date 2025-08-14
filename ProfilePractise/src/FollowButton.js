import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from "react";

export default function FollowButton (){
    const [count, setCount] = useState(0);
    const [follow, setFollow] = useState(true)
    const like = ()=>{
        setCount(prev => prev + 1);
    }
    const status =()=>{
        setFollow(!follow)
    }
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.like} onPress={like} >
                <FontAwesome name="heart" size={24} color="pink" />
                <Text style={styles.likeText}>{count}</Text>
            </TouchableOpacity>
           
               <TouchableOpacity style={[styles.follow,{backgroundColor: follow?"#007bff":"black",}]} onPress={status} >
<Text style={styles.followText}>{follow?"Follow":"UnFollow"}</Text>
            </TouchableOpacity> 
            
        </View>
    )
}

const styles= StyleSheet.create({
    container:{
        flexDirection: 'row',
        gap:10,
        padding:10
        
             },
    like:{
        backgroundColor: "#ffdede",
    padding: 10,
    borderRadius: 10,
     width:'50%',
     flexDirection:"row",
     justifyContent: "center"
        
    },
    follow:{
        
        width:'50%',
    padding: 10,
    justifyContent: 'center',
    borderRadius: 10,
    
    
    },
    followText:{
        color: "#fff",
        width: '100%',
        fontSize: 20,
        textAlign: 'center',
        
        
    },
    likeText:{
        fontSize: 20,
        paddingHorizontal: 5
    }
})