import axios from "axios";
import { ADMIN, AUTH_ME } from "../../api";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getUsers = async (email = "") => {
  let url = `${ADMIN}/users`;
  if (email) url += `?email=${encodeURIComponent(email)}`;
  return await axios.get(url, getAuthHeader());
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


export const getUserOrders = async (email = "") => {
  let url = `${ADMIN}/orders`;
  if (email) url += `?email=${encodeURIComponent(email)}`;
  return await axios.get(url, getAuthHeader());
};


export const getCurrentUser = async () => {
  const res = await axios.get(`${AUTH_ME}`, getAuthHeader());
  return res.data;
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