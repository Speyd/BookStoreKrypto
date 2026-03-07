import React, { useEffect, useState } from "react";
import axios from "axios";
import { BOOKS, FAVORITES } from "../../api";
import "./Catalog.css";
import ItemCatalog from "./ItemCatalog";
import { useLoaderData } from "react-router";

export default function Catalog() 
{
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const book = useLoaderData();
  const [favorites, setFavorites] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => 
    {
        const fetchBooks = async () => {
        try 
        {
            const { data } = await axios.get(BOOKS);
            setBooks(data);
        } 
        catch (err) 
        {
            console.error("Error loading books", err);
        }
        finally 
        {
            setLoading(false);
        }
        };

        fetchBooks();
    }, []);


      useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const { data } = await axios.get(FAVORITES, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFavorites(data.map(f => f.bookId));

      } catch (err) {
        console.error(err);
      }
    };
    fetchFavorites();
  }, [token]);

   const toggleFavorite = async (bookId) => {
    try {
      if (favorites.includes(bookId)) {
        await axios.delete(`${FAVORITES}/${bookId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFavorites(favorites.filter(id => id !== bookId));
      } else {
        await axios.post(FAVORITES, { bookId }, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFavorites([...favorites, bookId]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="catalog-loading">Loading books...</div>;

  return (
    <div className="catalog-page">
      <h1 className="catalog-title">Explore Our Books</h1>

      <input
        type="text"
        placeholder="Search by book name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="catalog-search"
      />

      <div className="books-grid-container">
        <div className="books-grid">
          {filteredBooks.map((book) => (
            <ItemCatalog
              key={book.id}
              data={book}
              isFavorite={favorites.includes(book.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </div>
    </div>
  );
}