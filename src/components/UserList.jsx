import React from 'react';
import './UserList.css';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const UserList = ({ users, loading, error, onEdit, onDelete }) => {
  if (loading) {
    return <LoadingSpinner message="Loading users..." />;
  }

  if (error) {
    return <ErrorMessage message="Error fetching users. Is the backend running?" />;
  }

  return (
    <div className="user-list-container">
      <h2>User List</h2>
      {users.length === 0 ? (
        <div className="empty-state">
          <p>No users found. Add your first user!</p>
        </div>
      ) : (
        <ul className="user-list">
          {users.map((user) => (
            <li key={user.userId} className="user-item">
              <div className="user-info">
                <div className="user-name">{user.name}</div>
                <div className="user-email">{user.email}</div>
              </div>
              <div className="user-actions">
                <button onClick={() => onEdit(user)} className="edit-btn">Edit</button>
                <button onClick={() => onDelete(user.userId)} className="delete-btn">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;
