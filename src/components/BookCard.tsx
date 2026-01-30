import { s, vs } from "react-native-size-matters";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";

const BookCard = ({ author, imageURI, price, bookName, onDeleteItem, onEditItem }) => {
  return (
    <View style={styles.container}>
            {/* Image Section */}
    
            <Image
              source={{
                uri: imageURI,
              }}
              style={styles.coverImage}
            ></Image>
    
            {/* Details Section */}
            <View style={styles.detailsContainer}>
              <Text style={styles.bookTitle}>
                {bookName}
              </Text>
              <Text style={styles.bookAuthor}>{author}</Text>
              <Text style={styles.bookPrice}>${price}</Text>
            </View>
    
            {/*Delete and Edit Buttons */}
            <View style={styles.delEditContainer}>
                <TouchableOpacity style={styles.circleButton} onPress={onEditItem}>
                    <FontAwesome name="edit" size={24} color="blue" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.circleButton} onPress={onDeleteItem}>
                    <MaterialCommunityIcons name="delete-outline" size={24} color="red" />
                </TouchableOpacity>
            </View>
          </View>
  )
}

export default BookCard;


const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: s(10),
    borderRadius: s(10),
    shadowColor: "#000",
    shadowOffset: { width: s(0), height: vs(2) },
    shadowOpacity: s(0.1),
    shadowRadius: s(4),
    elevation: s(3),
    margin: s(10),
  },
  coverImage: {
    width: "25%",
    height: vs(120),
    borderRadius: s(8),
  },
  detailsContainer: {
    flex: 1,
    marginTop: s(10),
    marginHorizontal: s(10),
  },
  bookTitle: {
    fontSize: s(12),
    fontWeight: "bold",
  },
  bookAuthor: {
    fontSize: s(14),
    color: "gray",
  },
  bookPrice: {
    fontSize: s(16),
    color: "green",
    fontWeight: "bold",
  },
    delEditContainer: {
    flexDirection: "row",
    alignItems: "center",
    },
    circleButton: {
      width: s(30),
      height: s(30),
      borderRadius: s(15),
      backgroundColor: "#ddd",
      justifyContent: "center",
      alignItems: "center",
      marginStart: s(5),
    }
});

