import React, { useState } from 'react';
import BookService from '../services/BookService';
import './AddBook.css';

const AddBook = ({ onBookAdded }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBook = { title, author };

    BookService.createBook(newBook)
      .then(() => {
        setTitle('');
        setAuthor('');
        setError(null);
        onBookAdded();
      })
      .catch(err => {
        setError(err);
      });
  };

  return (
    <div className="add-book-container">
      <h2>Add a New Book</h2>
      <form onSubmit={handleSubmit} className="add-book-form">
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="author">Author:</label>
          <input
            type="text"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="submit-btn">Add Book</button>
      </form>
      {error && <div className="error-message">Error adding book.</div>}
    </div>
  );
};

export default AddBook;
