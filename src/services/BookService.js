import axios from 'axios';

const API_URL = 'http://localhost:9000/books';

const getAllBooks = () => {
  return axios.get(API_URL);
};

const getBookById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

const createBook = (book) => {
  return axios.post(API_URL, book);
};

const updateBook = (id, book) => {
  return axios.put(`${API_URL}/${id}`, book);
};

const deleteBook = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};

export default {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
