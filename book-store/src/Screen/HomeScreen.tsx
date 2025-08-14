import { FlatList, Modal, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import BookCard from "../Component/BookCard";
import { SafeAreaView } from "react-native-safe-area-context";
import { deleteBookID, getListOfBooks } from "../Api/http";
import AddButton from "../Component/AddButton";
import AddScreen from "./AddBookScreen";
import AppTextInput from "../Component/AppTextInput";

const HomeScreen = () => {
  const [bookList, setBookList] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const getBooks = () => {
    getListOfBooks({
      onSuccess: (data) => setBookList(data),
      onError: (error) => console.error("Error fetching book list:", error),
    });
  };
  useEffect(() => {
    getBooks();
  }, []);

  const deleteBook = (item) => {
    
    deleteBookID({
      onSuccess: () => {
        getBooks();
      },
      onError: (error) => console.error("Error deleting book:", error),
      itemId: item.id,
    });
  };


  const onEditItem = (item) => {
    setModalVisible(true);
    setSelectedItem(item);
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <FlatList
        data={bookList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <BookCard
            image={item.cover}
            title={item.title}
            author={item.name_of_author}
            price={item.price_of_book}
            onDeleteItem={() => deleteBook(item)}
            onEdit={() => onEditItem(item)}
          />
        )}
      />
      <AddButton show={() => {setModalVisible(true)

        setSelectedItem(null)
      }} />
      <Modal visible={modalVisible} animationType="slide">
        <AddScreen remove={() => setModalVisible(false)} 
            refresh={() => getBooks()}
            selectItem={selectedItem} />
            
      </Modal>
      
    </SafeAreaView>
  );
};

export default HomeScreen;
const styles = StyleSheet.create({

});