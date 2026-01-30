import { Alert, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import { s, vs } from "react-native-size-matters";
import AppTextInput from "../components/AppTextInput";
import AppButton from "../components/AppButton";
import { createBook, updateBook } from "../apis/http";

const AddBookScreen = ({ closeScreenIcon, selectedBook }) => {
  const [price, setPrice] = useState(selectedBook?.price_of_book ?? "");
  const [author, setAuthor] = useState(selectedBook?.name_of_author ?? "");
  const [bookName, setBookName] = useState(selectedBook?.book_name ?? "");
  const [coverImageUrl, setCoverImageUrl] = useState(selectedBook?.cover ?? "");

  const createNewBook = () => {
    createBook({
      body: {
        name_of_author: author,
        cover: coverImageUrl,
        price_of_book: price,
        book_name: bookName,
      },
      onSuccess: () => {
        closeScreenIcon();
      },
      onError: (err) => Alert.alert("Error Occurred: ", err.message),
    });
  };

  const updateBookById = () => {
    updateBook({
      onSuccess: () => {
        closeScreenIcon();
      },
      onError: (err) => console.log(err),
      body: {
        name_of_author: author ?? selectedBook.name_of_author,
        cover: coverImageUrl ?? selectedBook.cover,
        price_of_book: price ?? selectedBook.price_of_book,
        book_name: bookName ?? selectedBook.book_name,
      },
      id: selectedBook.id,
    });
  };

  return (
    <View
      style={{
        flex: 1,
        alignItems: "flex-start",
        marginTop: vs(10),
        marginLeft: vs(10),
      }}
    >
      <AntDesign
        name="close-circle"
        size={24}
        color="red"
        onPress={closeScreenIcon}
      />
      <View style={styles.body}>
        <Text
          style={{ fontWeight: "bold", fontSize: s(16), marginBottom: vs(10) }}
        >
          Book Details
        </Text>
        <AppTextInput
          value={author}
          onChangeText={setAuthor}
          placeholder={"Author Name"}
          keyboardType={"default"}
        />
        <AppTextInput
          value={price}
          onChangeText={setPrice}
          placeholder={"Book Price"}
          keyboardType={"numeric"}
        />
        <AppTextInput
          value={bookName}
          onChangeText={setBookName}
          placeholder={"Book Name"}
          keyboardType={"default"}
        />
        <AppTextInput
          value={coverImageUrl}
          onChangeText={setCoverImageUrl}
          placeholder={"Cover Image"}
          keyboardType={"default"}
        />
        <AppButton onPress={selectedBook ? updateBookById : createNewBook} />
      </View>
    </View>
  );
};

export default AddBookScreen;

const styles = StyleSheet.create({
  body: {
    alignItems: "center",
    width: "100%",
    paddingTop: vs(15),
    paddingHorizontal: s(10),
  },
});
