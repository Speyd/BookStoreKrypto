import React from "react";
import { useNavigate } from "react-router-dom";
import "./ItemCatalog.css";
import { showError, showSuccess } from "../ui/notifications";
import { ROUTES } from "../../rout/router";

export default function ItemCatalog({ data, isFavorite, toggleFavorite }) {
  const navigate = useNavigate();

  const handleFavorite = async (id) => {
    try {
      await toggleFavorite(id);
      if (!isFavorite) {
        showSuccess("Added to favorites!");
      } else {
        showSuccess("Removed from favorites!");
      }
    } catch (err) {
      console.error(err);
      showError("Operation failed.");
    }
  };


  if (!data) return <div>Loading...</div>;

  return (
    <div className="item-card">
      {data.imageUrl && <img src={data.imageUrl} alt={data.title} />}

      <div className="item-info">
        <h3>{data.title}</h3>
        <p className="author">{data.author}</p>
        <p className="price">{data.priceEth} ETH</p>

        <div className="buttons">
          <button onClick={() => navigate(`${ROUTES.CATALOG}/${data.id}`)}>Read more</button>

          <span
            className={`favorite-icon ${isFavorite ? "active" : ""}`}
            onClick={() => handleFavorite(data.id)}
          >
            ♥
          </span>
        </div>
      </div>
    </div>
  );
}