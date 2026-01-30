import axios from "axios";
import { Alert } from "react-native";

const endpointURL = "https://6977596f5b9c0aed1e8633fd.mockapi.io/books";

export const getListOfBooks = async ({onSuccess, onError}) => {
  try {
    const response = await axios.get(endpointURL);
    // console.log(JSON.stringify(response.data, null, 3));
  
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log(error);
    onError && onError(error);
  }
};

export const getBookByID = async ({onSuccess, onError}) => {
  try {
    const response = await axios.get(`${endpointURL}/5`);
    console.log(JSON.stringify(response.data, null, 3));
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log("An Error Occurred", error);
    onError && onError(error);
  }
};

export const deleteBookByID = async({onSuccess, onError}, id) => {
  try {
    const response = await axios.delete(`${endpointURL}/${id}`)
    Alert.alert("Book Is Deleted Successfully")
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log(error)
    onError && onError(error);
  }
}


// const body = {
//   name_of_author: "Angel",
//   cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR53zC4cpDSR6-1QvFkRaC5M5_cWn3m76I0mA&s",
//   price_of_book: 99,
//   email_of_seller: "angel@hotmail.com",
// }

export const createBook = async({onSuccess, onError, body}) => {
  try {
    const response = await axios.post(endpointURL, body)
    Alert.alert("Book Has Been Created!")
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log(error)
    onError && onError(error);
  }
}

export const updateBook = async({onSuccess, onError, body, id}) => {
  try {
    const response = await axios.put(`${endpointURL}/${id}`, body)

    Alert.alert("Book Has Been Updated!")
    onSuccess && onSuccess(response.data);
  } catch (error) {
    console.log(error)
    onError && onError(error);
  }
}