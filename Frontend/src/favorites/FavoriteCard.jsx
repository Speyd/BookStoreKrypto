import React from "react";
import "./Favorites.css";

export default function FavoriteCard({ book, onRemove }) {
  return (
    <div className="favorite-card">
      {book.imageUrl && <img src={book.imageUrl} alt={book.title} />}
      <div className="favorite-info">
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <p className="price">{book.priceEth} ETH</p>
        <div className="favorite-buttons">
          <button onClick={() => onRemove(book.id)}>Remove</button>
        </div>
      </div>
    </div>
  );
}