import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import ThemeSwitcher from './components/ThemeSwitcher';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import EditBook from './components/EditBook';
import UserList from './components/UserList';
import AddUser from './components/AddUser';
import EditUser from './components/EditUser';
import BorrowRecordList from './components/BorrowRecordList';
import BorrowBook from './components/BorrowBook';
import BookService from './services/BookService';
import UserService from './services/UserService';
import BorrowRecordService from './services/BorrowRecordService';
import './App.css';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [activeView, setActiveView] = useState('books');
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [borrowRecords, setBorrowRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingBook, setEditingBook] = useState(null);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const fetchBooks = () => {
    setLoading(true);
    BookService.getAllBooks().then(res => {
      setBooks(res.data);
      setLoading(false);
    }).catch(err => {
      setError(err);
      setLoading(false);
    });
  };

  const fetchUsers = () => {
    setLoading(true);
    UserService.getAllUsers().then(res => {
      setUsers(res.data);
      setLoading(false);
    }).catch(err => {
      setError(err);
      setLoading(false);
    });
  };

  const fetchBorrowRecords = () => {
    setLoading(true);
    BorrowRecordService.getAllBorrowRecords().then(res => {
      setBorrowRecords(res.data);
      setLoading(false);
    }).catch(err => {
      setError(err);
      setLoading(false);
    });
  };

  useEffect(() => {
    if (activeView === 'books') fetchBooks();
    else if (activeView === 'users') fetchUsers();
    else if (activeView === 'borrow') fetchBorrowRecords();
  }, [activeView]);

  // Handlers remain the same...
  const handleEditBook = (book) => setEditingBook(book);
  const handleCancelEditBook = () => setEditingBook(null);
  const handleBookUpdated = () => { setEditingBook(null); fetchBooks(); };
  const handleDeleteBook = (id) => { BookService.deleteBook(id).then(fetchBooks).catch(setError); };
  const handleEditUser = (user) => setEditingUser(user);
  const handleCancelEditUser = () => setEditingUser(null);
  const handleUserUpdated = () => { setEditingUser(null); fetchUsers(); };
  const handleDeleteUser = (id) => { UserService.deleteUser(id).then(fetchUsers).catch(setError); };
  const handleBookBorrowed = () => fetchBorrowRecords();
  const handleBookReturned = (id) => { BorrowRecordService.returnBook(id).then(fetchBorrowRecords).catch(setError); };

  return (
    <div className="App" data-theme={theme}>
      <header className="App-header">
        <h1>Library Management System</h1>
        <Navigation activeView={activeView} setActiveView={setActiveView} />
        <ThemeSwitcher theme={theme} toggleTheme={toggleTheme} />
      </header>
      <main>
        {activeView === 'books' && (
          <>
            <div className="layout-container">
              <AddBook onBookAdded={fetchBooks} />
              <BookList books={books} loading={loading} error={error} onEdit={handleEditBook} onDelete={handleDeleteBook} />
            </div>
            {editingBook && <EditBook book={editingBook} onBookUpdated={handleBookUpdated} onCancel={handleCancelEditBook} />}
          </>
        )}
        {activeView === 'users' && (
          <>
            <div className="layout-container">
              <AddUser onUserAdded={fetchUsers} />
              <UserList users={users} loading={loading} error={error} onEdit={handleEditUser} onDelete={handleDeleteUser} />
            </div>
            {editingUser && <EditUser user={editingUser} onUserUpdated={handleUserUpdated} onCancel={handleCancelEditUser} />}
          </>
        )}
        {activeView === 'borrow' && (
          <>
            <div className="layout-container">
              <BorrowBook onBookBorrowed={handleBookBorrowed} />
              <BorrowRecordList records={borrowRecords} loading={loading} error={error} onReturn={handleBookReturned} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
