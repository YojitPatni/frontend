import React from 'react';
import './Navigation.css';

const Navigation = ({ activeView, setActiveView }) => {
  return (
    <nav className="main-nav">
      <button
        className={activeView === 'books' ? 'active' : ''}
        onClick={() => setActiveView('books')}
      >
        Books
      </button>
      <button
        className={activeView === 'users' ? 'active' : ''}
        onClick={() => setActiveView('users')}
      >
        Users
      </button>
      <button
        className={activeView === 'borrow' ? 'active' : ''}
        onClick={() => setActiveView('borrow')}
      >
        Borrow Records
      </button>
    </nav>
  );
};

export default Navigation;
