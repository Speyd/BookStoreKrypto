import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./ItemCatalog.css";
import { ROUTES } from "../../rout/router";
import { FAVORITES } from "../../api";

export default function ItemCatalog({ data }) {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  if (!data) return <div>Loading...</div>;

  const toggleFavorite = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first!");
      return;
    }

    try {
      if (!isFavorite) {
        // ➕ Добавить
        await axios.post(
          `${FAVORITES}/add`,
          { bookId: data.id },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setIsFavorite(true);
      } else {
        // ❌ Удалить
        await axios.delete(
          `${FAVORITES}/remove/${data.id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setIsFavorite(false);
      }
    } catch (err) {
      console.error(err);
      alert("Operation failed.");
    }
  };

  return (
    <div className="item-card">
      {data.imageUrl && <img src={data.imageUrl} alt={data.title} />}

      <div className="item-info">
        <h3>{data.title}</h3>
        <p className="author">{data.author}</p>
        <p className="price">{data.priceEth} ETH</p>

        <div className="buttons">
          <button onClick={() => navigate(`${ROUTES.CATALOG}/${data.id}`)}>
            Подробнее
          </button>

          <span
            className={`favorite-icon ${isFavorite ? "active" : ""}`}
            onClick={toggleFavorite}
          >
            ♥
          </span>
        </div>
      </div>
    </div>
  );
}