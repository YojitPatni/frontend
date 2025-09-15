import React from 'react';
import './BorrowRecordList.css';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const BorrowRecordList = ({ records, loading, error, onReturn }) => {
  if (loading) {
    return <LoadingSpinner message="Loading borrow records..." />;
  }

  if (error) {
    return <ErrorMessage message="Error fetching borrow records. Is the backend running?" />;
  }

  return (
    <div className="borrow-record-list-container">
      <h2>Borrow Records</h2>
      {records.length === 0 ? (
        <div className="empty-state">
          <p>No borrow records found. Start borrowing books!</p>
        </div>
      ) : (
        <ul className="borrow-record-list">
          {records.map((record) => (
            <li key={record.borrowId} className="borrow-record-item">
              <div className="record-info">
                <div>
                  <span className="user-name">{record.user.name}</span> borrowed <span className="book-title">{record.book.title}</span>
                </div>
                <div className="record-dates">
                  <span>Borrowed: {new Date(record.borrowDate).toLocaleDateString()}</span>
                  {record.returnDate && <span>Returned: {new Date(record.returnDate).toLocaleDateString()}</span>}
                </div>
              </div>
              {!record.returnDate && (
                <button onClick={() => onReturn(record.borrowId)} className="return-btn">Return</button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BorrowRecordList;
