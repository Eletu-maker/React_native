import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
const info = [
  {
    id: 1,
    text: "20% off on first order",
    bgColor: "#F17547",
    buttonText: "Get Now",
    buttonColor: "#F17547",
    buttonBgColor: "#50D63B",
  },
  {
    id: 2,
    text: "20% off During the weekend",
    bgColor: "#1383F1",
    buttonText: "Get Now",
    buttonColor: "#F17547",
    buttonBgColor: "#50D63B",
  },
  {
    id: 3,
    text: "20% off on first order",
    bgColor: "#F17547",
    buttonText: "Get Now",
    buttonColor: "#F17547",
    buttonBgColor: "#50D63B",
  },
  {
    id: 4,
    text: "20% off During the weekend",
    bgColor: "#1383F1",
    buttonText: "Get Now",
    buttonColor: "#F17547",
    buttonBgColor: "#50D63B",
  }
]

const Scroll = () => {
  return (
    <View>
       <FlatList
              data={info}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <View style={[styles.card, { backgroundColor: item.bgColor }]}>
                  <Text style={styles.offerText}>{item.text}</Text>
                  <TouchableOpacity style={[styles.button, { backgroundColor: item.buttonBgColor }]}>
                    <Text style={{ color: item.buttonColor }}>{item.buttonText}</Text>
                  </TouchableOpacity>
                </View>
              )}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingTop: 10, gap: 16, paddingHorizontal: 20 }}
            />
    </View>
  )
}

export default Scroll

const styles = StyleSheet.create({
     card: {
        width:285,
    height: 100,
    padding: 16,
    borderRadius: 10,
    
    
  },
  offerText: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 10
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    width: 80,
    textAlign: "center",
    justifyContent: "center",

  }
})