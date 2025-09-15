import React, { useState } from 'react';
import UserService from '../services/UserService';
import './AddUser.css';

const AddUser = ({ onUserAdded }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = { name, email };

    UserService.createUser(newUser)
      .then(() => {
        setName('');
        setEmail('');
        setError(null);
        onUserAdded();
      })
      .catch(err => {
        setError(err);
      });
  };

  return (
    <div className="add-user-container">
      <h2>Add a New User</h2>
      <form onSubmit={handleSubmit} className="add-user-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="submit-btn">Add User</button>
      </form>
      {error && <div className="error-message">Error adding user.</div>}
    </div>
  );
};

export default AddUser;
