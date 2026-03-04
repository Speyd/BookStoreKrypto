import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Favorites.css";
import FavoriteCard from "./FavoriteCard";
import { FAVORITES } from "../../api"; 

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    const fetchFavorites = async () => {
      try {
        const { data } = await axios.get(FAVORITES, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFavorites(data);
      } catch (err) {
        console.error("Error loading favorites", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [token]);

  const removeFromFavorites = async (id) => {
    try {
      await axios.delete(`${FAVORITES}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFavorites(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error("Failed to remove favorite", err);
    }
  };

  if (loading) return <div className="favorite-empty-state">Loading favorites...</div>;
  if (!favorites.length) return <div className="favorite-empty-state">Your favorites list is empty</div>;

  return (
    <div className="favorites-page">
      <h2 className="favorites-title">Your Favorites</h2>
      <div className="favorites-grid">
        {favorites.map(book => (
          <FavoriteCard 
            key={book.id} 
            book={book} 
            onRemove={removeFromFavorites} 
          />
        ))}
      </div>
    </div>
  );
}