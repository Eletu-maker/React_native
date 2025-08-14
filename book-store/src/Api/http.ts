
 import axios, { AxiosError } from "axios";
import { Alert } from "react-native";

const endpointUrl = "https://68990c09ddf05523e5606375.mockapi.io/books";

// Define the shape of a Book (adjust fields based on API response)
export interface Book {
  id: string;
  title: string;
  author: string;
  // add more fields if API returns them
}

// Generic API handler types
interface ApiHandler<T> {
  onSuccess?: (data: T) => void;
  onError?: (error: AxiosError) => void;
}

// GET books
export const getListOfBooks = async ({
  onSuccess,
  onError,
}: ApiHandler<Book[]>) => {
  try {
    const response = await axios.get<Book[]>(endpointUrl);
    console.log(JSON.stringify(response.data, null, 2));
    onSuccess?.(response.data);
  } catch (error) {
    onError?.(error as AxiosError);
    console.error("Error fetching book list:", error);
  }
};

// DELETE book by ID
export const deleteBookID = async ({
  onSuccess,
  onError,
  itemId,
}: ApiHandler<Book> & { itemId: string }) => {
  try {
    const response = await axios.delete<Book>(`${endpointUrl}/${itemId}`);
    onSuccess?.(response.data);
    Alert.alert("Book deleted successfully");
  } catch (error) {
    onError?.(error as AxiosError);
    console.log("Error deleting book:", error);
  }
};

// CREATE new book
export const createBook = async ({
  onSuccess,
  onError,
  body,
}: ApiHandler<Book> & { body: Partial<Book> }) => {
  try {
    const response = await axios.post<Book>(endpointUrl, body);
    onSuccess?.(response.data);
    Alert.alert("Post successful");
  } catch (error) {
    onError?.(error as AxiosError);
    Alert.alert("Error creating book");
  }
};

// UPDATE book
export const updateBook = async ({
  onSuccess,
  onError,
  body,
  ID,
}: ApiHandler<Book> & { body: Partial<Book>; ID: string }) => {
  try {
    const response = await axios.put<Book>(`${endpointUrl}/${ID}`, body);
    onSuccess?.(response.data);
    Alert.alert("Update successful");
  } catch (error) {
    onError?.(error as AxiosError);
    Alert.alert("Error updating book: " + error);
  }
};


// export  const getListOfBooks = async ({onSuccess,onError}) => {
//     try {
//       const response = await axios.get(endpointUrl);
//       console.log(JSON.stringify(response.data, null, 2));
//       onSuccess&& onSuccess(response.data);
//     } catch (error) {
//         onError&& onError(error)
//       console.error("Error fetching book list:", error);
//     }
//   };



// export  const deleteBookID = async ({onSuccess,onError,itemId}) => {
//     try {
//       const response = await axios.delete(`${endpointUrl}/${itemId}`);
//        onSuccess&& onSuccess(response.data)
//       Alert.alert("Book deleted successfully:");
//     } catch (error) {
//          onError&& onError(error)
//       console.log("Error deleting book:", error);
//     }
//   };



// export  const createBook = async ({onSuccess,onError,body}) => {
//     try {
//       const response = await axios.post(endpointUrl,body);
//        onSuccess&& onSuccess(response.data)
//       Alert.alert("post successful" );

//     } catch (error) {
//          onError&& onError(error)
//       Alert.alert("Error creating book");
//     }
//   };


// export  const updateBook = async ({onSuccess,onError,body,ID}) => {
//      try {
//       const response = await axios.put(`${endpointUrl}/${ID}`, body);
//        onSuccess&& onSuccess(response.data)
//       Alert.alert("update successful" );

//     } catch (error) {
//         onError&& onError(error)
//       Alert.alert("Error update book:" + error);
//     }
//   }

  