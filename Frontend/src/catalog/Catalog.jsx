import React, { useEffect, useState } from "react";
import axios from "axios";
import { BOOKS } from "../../api";
import "./Catalog.css";
import ItemCatalog from "./ItemCatalog";
import { useLoaderData } from "react-router";

export default function Catalog() 
{
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
const book = useLoaderData();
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
        <ItemCatalog key={book.id} data={book} />
      ))}
    </div>
  </div>
</div>
  );
}