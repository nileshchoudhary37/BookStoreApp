import { SafeAreaView } from "react-native-safe-area-context";
import BookCard from "../components/BookCard";
import React, { useEffect, useState } from "react";
import { deleteBookByID, getListOfBooks, updateBook } from "../apis/http";
import { FlatList, Modal } from "react-native";
import AddButton from "../components/AddButton";
import AddBookScreen from "./AddBookScreen";

export const HomeScreen = () => {
  const [bookList, setBookList] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const currentBooKList = getListOfBooks({
    onSuccess: (books) => {
      setBookList(books);
    },
    onError: (err) => console.log(err),
  });

  const onDeleteItem = (id) => {
    deleteBookByID(
      {
        onSuccess: () => {
          currentBooKList;
        },
        onError: (err) => console.log(err),
      },
      id,
    );
  };

    const onEditItem = (item) => {
        setIsModalVisible(true);
        setSelectedBook(item);
      };

  useEffect(() => {
    currentBooKList;
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={bookList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <BookCard
            author={item.name_of_author}
            imageURI={item.cover}
            price={item.price_of_book}
            bookName={item.book_name}
            onDeleteItem={() => {
              onDeleteItem(item.id);
            }}
            onEditItem={() => {
                onEditItem(item);
              }}
          />
        )}
      />

      <AddButton onPress={() => { setIsModalVisible(true); setSelectedBook(null); }} />

      <Modal visible={isModalVisible} animationType="slide">
        <AddBookScreen closeScreenIcon={() => setIsModalVisible(false)} 
            selectedBook={selectedBook} />
      </Modal>
    </SafeAreaView>
  );
};
