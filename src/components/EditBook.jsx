import React, { useState, useEffect } from 'react';
import BookService from '../services/BookService';
import './EditBook.css';

const EditBook = ({ book, onBookUpdated, onCancel }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (book) {
      setTitle(book.title);
      setAuthor(book.author);
    }
  }, [book]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedBook = { ...book, title, author };

    BookService.updateBook(book.bookId, updatedBook)
      .then(() => {
        setError(null);
        onBookUpdated();
      })
      .catch(err => {
        setError(err);
      });
  };

  if (!book) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit Book</h2>
        <form onSubmit={handleSubmit} className="edit-book-form">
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
          <div className="form-actions">
            <button type="submit" className="submit-btn">Save Changes</button>
            <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
          </div>
        </form>
        {error && <div className="error-message">Error updating book.</div>}
      </div>
    </div>
  );
};

export default EditBook;
