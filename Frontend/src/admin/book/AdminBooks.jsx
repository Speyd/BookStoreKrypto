import React, { useEffect, useState } from "react";
import {
  getBooks,
  deleteBook,
  searchBooks
} from "../adminService";


import "./AdminBooks.css";
import UpdateBookForm from "../form/book/UpdateBookForm";
import AddBookForm from "../form/book/AddBookForm";

const AdminBooks = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  const fetchBooks = async () => {
    const res = await getBooks();
    setBooks(res.data);
  };

  const handleDelete = async (id) => {
    await deleteBook(id);
    fetchBooks();
  };

  const handleSearch = async () => {
    const res = await searchBooks(search);
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <div className="books-container">
      <h2>Books</h2>

      <AddBookForm onSuccess={fetchBooks} />
        <input
          type="text"
          placeholder="Search by book name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="catalog-search"
        />

      {filteredBooks.map((book) => (
        <div key={book.id} className="book-card">
          <img src={book.imageUrl} alt={book.title} />

          <div className="book-info">
            <h4>{book.title}</h4>
            <p>ID: {book.id}</p>
            <p>Author: {book.author}</p>
            <p>Price: {book.priceEth} ETH</p>
          </div>

          <div className="book-actions">
            <UpdateBookForm 
              book={book}    
              bookId={book.id} 
              onSuccess={fetchBooks} 
            />
            <button
              className="delete-btn"
              onClick={() => handleDelete(book.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminBooks;