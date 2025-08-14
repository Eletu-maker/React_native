import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Button from '../component/Button'

const IntroScreen = () => {
  return (
    <ImageBackground source={require("../asset/clothingBackground.jpg")} style={styles.screen} 
    imageStyle={styles.image}>
      
      <View style={styles.topSection}>
        <Text ></Text>
      </View>

      
      <View style={styles.bottomSection}>
        <Text style={styles.heading}>
          You want Authentic, here you go!
        </Text>
        <Text style={styles.subtitle}>
          Find it here, buy it now
        </Text>
        <Button text="Get Started" nav='Category'/>
      </View>
    </ImageBackground>
  )
}

export default IntroScreen

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff', 
    justifyContent: 'space-between', 
    overflow: "hidden",

  },
  topSection: {
    alignItems: 'center',
    marginTop: 20,
  },
 
  bottomSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 30, 
  },
  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 30,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#000',
    marginBottom: 30,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    opacity: 0.7,
  },
})
