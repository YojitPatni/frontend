import React from 'react';
import './BookList.css';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const BookList = ({ books, loading, error, onEdit, onDelete }) => {
  if (loading) {
    return <LoadingSpinner message="Loading books..." />;
  }

  if (error) {
    return <ErrorMessage message="Error fetching books. Is the backend running?" />;
  }

  return (
    <div className="book-list-container">
      <h2>Book List</h2>
      {books.length === 0 ? (
        <div className="empty-state">
          <p>No books found. Add your first book!</p>
        </div>
      ) : (
        <ul className="book-list">
          {books.map((book) => (
            <li key={book.bookId} className="book-item">
              <div className="book-info">
                <div className="book-title">{book.title}</div>
                <div className="book-author">by {book.author}</div>
              </div>
              <div className="book-actions">
                <button onClick={() => onEdit(book)} className="edit-btn">Edit</button>
                <button onClick={() => onDelete(book.bookId)} className="delete-btn">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BookList;
