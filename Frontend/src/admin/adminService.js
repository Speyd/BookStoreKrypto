import axios from "axios";
import { ADMIN } from "../../api";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getUsers = async () => {
  return await axios.get(`${ADMIN}/users`, getAuthHeader());
};

export const addUser = async (data) => {
  return await axios.post(`${ADMIN}/user/add`, data, getAuthHeader());
};

export const changeUserRole = async (userId, data) => {
  return await axios.post(
    `${ADMIN}/user/${userId}/change-role`,
    data,
    getAuthHeader()
  );
};

export const getUserOrders = async (userId) => {
  return await axios.get(
    `${ADMIN}/user/${userId}/orders`,
    getAuthHeader()
  );
};

export const getBooks = async () => {
  return await axios.get(`${ADMIN}/books`, getAuthHeader());
};

export const addBook = async (data) => {
  return await axios.post(`${ADMIN}/books/add`, data, getAuthHeader());
};

export const deleteBook = async (bookId) => {
  return await axios.delete(
    `${ADMIN}/books/${bookId}/delete`,
    getAuthHeader()
  );
};

export const updateBook = async (bookId, data) => {
  return await axios.put(
    `${ADMIN}/books/${bookId}/update`,
    data,
    getAuthHeader()
  );
};

export const updateBookPrice = async (bookId, data) => {
  return await axios.put(
    `${ADMIN}/books/${bookId}/update/price`,
    data,
    getAuthHeader()
  );
};

export const searchBooks = async (query) => {
  return await axios.get(
    `${ADMIN}/books/search?query=${query}`,
    getAuthHeader()
  );
};