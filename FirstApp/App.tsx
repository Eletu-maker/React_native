import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Alert, StyleSheet, Text, Image, Button, Pressable, TouchableOpacity, ScrollView, Platform, ActivityIndicator, View, Dimensions, Modal, ImageBackground, TextInput,  } from "react-native";
import { useState } from "react";
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';


   const Phone_Hight = Dimensions.get("screen").height
   const PHONE_WIDTH = Dimensions.get("screen").width
export default function App() {

  const onButtonPress = ()=>Alert.alert("button pressed")
  /*Demension
  1. percentage
  2. Demensions
  3. library
  */


   const [count, setCount] = useState(1)

   const increase = ()=>{setCount(count+1)}

   const decrease = ()=>{setCount(prevState => prevState -1)}
   
   const [slide,setSlide] = useState(false)

   const [text, setText] = useState("")

   console.log(text)

   const change = ()=>{
    slide?setSlide(false):setSlide(true)
   }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>

        <Button title="show modal" onPress={change}/>

       
        <Modal visible={slide}  animationType="fade">
 <ImageBackground 
        source={{uri:"https://picsum.photos/200/300"}}> 
       
        <TextInput style={{
          height: 40,
          width: "80%",
          borderRadius:4,
          borderWidth:1,
          borderColor: "black",
          marginHorizontal: 20
        }} 
        
        placeholder="eric no get sense"
        
        keyboardType="default"
        //secureTextEntry={true}
        


        // control the text
        value={text}

        onChangeText={setText}
        />

        <Text>What you entered: {text}</Text>
        
         <ActivityIndicator size={"large"} color={"green"}/>
          <View>
            <Button title="increase" onPress={increase}/>
            <Text style={{
              fontSize: 20,
              marginHorizontal:20
            }}>{count}</Text>
            <Button title="decrease" onPress={decrease}/>
          </View>
               <Button title="remove modal" onPress={change}/>
               <SimpleLineIcons name="close" size={24} color="green" onPress={change} />
        <ScrollView 
        showsVerticalScrollIndicator= {false}
        //horizontal={true}
        showsHorizontalScrollIndicator={false}
        >
        <Text style={styles.titleText}>wassup</Text>

        <Text style={styles.words} numberOfLines={3}>
          Lorem ipsum{" "}
          <Text style={styles.tap} onPress={() => Alert.alert("press text")}>
            press here
          </Text>{" "}
          dolor sit amet consectetur, adipisicing elit. Natus, reiciendis.
          Facere necessitatibus veritatis porro soluta at vel reprehenderit
          adipisci quibusdam sed modi, recusandae enim consequuntur neque.
          Fugiat nesciunt cupiditate esse!
        </Text>

        <Pressable 
        onPress={onButtonPress}>
          <Image 
        source={require("./assets/icon.png")}
        style={styles.img}/>
        </Pressable>
        <Pressable 
        onPress={onButtonPress}>
          <Image 
        source={require("./assets/icon.png")}
        style={styles.img}/>
        </Pressable>
        <Pressable 
        onPress={onButtonPress}>
          <Image 
        source={require("./assets/icon.png")}
        style={styles.img}/>
        </Pressable>
        <Pressable 
        onPress={onButtonPress}>
          <Image 
        source={require("./assets/icon.png")}
        style={styles.img}/>
        </Pressable>
        <TouchableOpacity 
        onPress={onButtonPress}>
          <Image 
        source={{uri:"https://picsum.photos/200/300"}}
        style={styles.img2}
        blurRadius={5}
        />
        </TouchableOpacity>
        

        <Button 
        title="press me "
        onPress={onButtonPress}
        />

        <Text>This {Platform.OS === "android"?"Android":"IOS"} devices</Text>
        </ScrollView>
        <View style={styles.view1}>
          <Text style={styles.text}>hello</Text>
          <Text style={styles.text}>wassup</Text>
        </View>
        </ImageBackground>
         </Modal>
         
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Platform.OS ==="android"?"gray": "white",
  },

  titleText: {
    fontSize: 30,
    textAlign: "right",
    fontWeight: "bold",
    color: "blue",
  },

  words: {
    fontSize: 20,
    alignItems: "center",
  },

  tap: {
    color: "blue",
    textDecorationLine: "underline",
  },
  img:{
    width: 200,
    height: 200
  },
   img2:{
    width: 200,
    height: 200,
    borderRadius: 100
  },
  view1:{
    height: "30%",
    width: PHONE_WIDTH,
    backgroundColor: "blue",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
    marginLeft: 100,
    padding: 30
  },
  text:{
    fontSize: 50
  }
});
