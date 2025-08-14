import { StyleSheet, Text, SafeAreaView, View, Alert } from "react-native";
import React, { FC, useState } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import AppTextInput from "../Component/AppTextInput";
import SaveButton from "../Component/SaveButton";
import { createBook, updateBook } from "../Api/http";

interface AddBookScreenProps {
  remove: () => void;
  refresh: () => void;
  selectItem?: boolean | null;
}


const AddBookScreen: FC<AddBookScreenProps> = ({ remove, refresh, selectItem }) => {
  const [bookName, setBookName] = useState(selectItem?.title || "");
  const [authorName, setAuthorName] = useState(
    selectItem?.name_of_author || ""
  );
  const [coverImage, setCoverImage] = useState(selectItem?.cover || "");
  const [bookPrice, setBookPrice] = useState(selectItem?.price_of_book || "");

  const createBookToList = () => {
    createBook({
      onSuccess: () => {
    
        refresh();
        remove();
      },
      onError: (error) => Alert.alert(error.message),
      body: {
        title: bookName,
        name_of_author: authorName,
        cover: coverImage,
        price_of_book: bookPrice,
        email_of_seller: "",
      },
    });
  };


  const update = () => {
    updateBook({
      ID: selectItem.id,
      onSuccess: () => {
        
        refresh();
        remove();
      },
      onError: (error) => Alert.alert(error.message),
      body: {
        title: bookName,
        name_of_author: authorName,
        cover: coverImage,
        price_of_book: bookPrice,
        email_of_seller: "",
      },
    });
  };

 

  return (
    <SafeAreaView>
      <AntDesign name="close" size={30} color="black" onPress={remove} />
      <View style={styles.body}>
        <Text
          style={[styles.title, { flexShrink: 1 }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          Book Details
        </Text>
        <AppTextInput
          value={bookName}
          onchange={setBookName}
          placeholder={"Book Name"}
        />
        <AppTextInput
          value={authorName}
          onchange={setAuthorName}
          placeholder={"Author Name"}
        />
        <AppTextInput
          value={coverImage}
          onchange={setCoverImage}
          placeholder={"cover image"}
        />
        <AppTextInput
          value={bookPrice}
          onchange={setBookPrice}
          placeholder={"Book Price"}
          Keyboard={"numeric"}
        />
        <SaveButton save={ !!selectItem ?update : createBookToList} />
      </View>
    </SafeAreaView>
  );
};
export default AddBookScreen;

const styles = StyleSheet.create({
  body: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    width: "100%",
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
});
