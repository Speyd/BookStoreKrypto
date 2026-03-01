import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "../../api";
import "./Catalog.css";
import ItemCatalog from "./ItemCatalog";

export default function Catalog() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const { data } = await axios.get(`${API_BASE}/api/books`);
        setBooks(data);
      } catch (err) {
        console.error("Error loading books", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  if (loading) return <div className="catalog-loading">Loading books...</div>;

  return (
    <div className="catalog-page">
      <h1 className="catalog-title">Explore Our Books</h1>
      <div className="books-grid">
        {books.map((book) => (
          <ItemCatalog key={book.id} data={book} />
        ))}
      </div>
    </div>
  );
}