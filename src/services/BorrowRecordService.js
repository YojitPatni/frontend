import axios from 'axios';

const API_URL = 'http://localhost:9000/borrow-records';

const getAllBorrowRecords = () => {
  return axios.get(API_URL);
};

const borrowBook = (userId, bookId) => {
  return axios.post(`${API_URL}/borrow`, null, { params: { userId, bookId } });
};

const returnBook = (borrowId) => {
  return axios.post(`${API_URL}/return/${borrowId}`);
};

export default {
  getAllBorrowRecords,
  borrowBook,
  returnBook,
};
