import React, { useState, useEffect } from 'react';
import BorrowRecordService from '../services/BorrowRecordService';
import UserService from '../services/UserService';
import BookService from '../services/BookService';
import './BorrowBook.css';

const BorrowBook = ({ onBookBorrowed }) => {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [selectedBook, setSelectedBook] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    UserService.getAllUsers().then(response => setUsers(response.data)).catch(setError);
    BookService.getAllBooks().then(response => setBooks(response.data)).catch(setError);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedUser || !selectedBook) {
      setError({ message: 'Please select a user and a book.' });
      return;
    }

    BorrowRecordService.borrowBook(selectedUser, selectedBook)
      .then(() => {
        setSelectedUser('');
        setSelectedBook('');
        setError(null);
        onBookBorrowed();
      })
      .catch(err => {
        setError(err);
      });
  };

  return (
    <div className="borrow-book-container">
      <h2>Borrow a Book</h2>
      <form onSubmit={handleSubmit} className="borrow-book-form">
        <div className="form-group">
          <label htmlFor="user">User:</label>
          <select id="user" value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)} required>
            <option value="" disabled>Select a user</option>
            {users.map(user => (
              <option key={user.userId} value={user.userId}>{user.name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="book">Book:</label>
          <select id="book" value={selectedBook} onChange={(e) => setSelectedBook(e.target.value)} required>
            <option value="" disabled>Select a book</option>
            {books.map(book => (
              <option key={book.bookId} value={book.bookId}>{book.title}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="submit-btn">Borrow Book</button>
      </form>
      {error && <div className="error-message">{error.message || 'Error borrowing book.'}</div>}
    </div>
  );
};

export default BorrowBook;
