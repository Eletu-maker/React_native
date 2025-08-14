import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';
import Ant from '@expo/vector-icons/AntDesign';
interface BookCardProps {
  image: string;
    title: string;
    author: string;
    price: string;
    onDeleteItem: () => void;
    onEdit: () => void;
}
const BookCard: FC<BookCardProps> = ({image,title,author,price,onDeleteItem,onEdit}) => {
  return (
    <View style={styles.container}>
      {/* image section */}
      <Image source={{uri: image}}
      style={styles.image} />
      
       
      {/* detail section */}
    <View style={styles.detailContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.author}>{author}</Text>
        <Text style={styles.price}>${price}</Text>
    </View>

      {/* button section */}

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={onDeleteItem}>
<AntDesign name="delete" size={24} color="red" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={onEdit}>
            <Ant name="edit" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default BookCard

const styles = StyleSheet.create({
    container:{
        
        flexDirection: 'row',
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        margin: 10,
    },
    image: {
        width: "25%",
        height: 150,
        borderRadius: 10,
        resizeMode: "stretch",
    },
    detailContainer: {
        flex: 1,
        paddingHorizontal: 10,
        marginTop: 10,
    },title: {
        fontSize: 18,
        fontWeight: "bold",
        color: "black",
    },
    author: {
        fontSize: 14,
        color: "gray",
        marginVertical: 5,
    },
    price: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#333",
    },
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10,
    },
    button: {
        height: 40,
        width:40,
        borderRadius: 20,
        backgroundColor: "#eee",
        justifyContent: "center",
        alignItems: "center",
        marginStart: 10,
    },
})