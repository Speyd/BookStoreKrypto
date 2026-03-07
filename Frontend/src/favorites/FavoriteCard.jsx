import React from "react";
import "./Favorites.css";
import { useNavigate } from "react-router";
import { ROUTES } from "../../rout/router";

export default function FavoriteCard({ book, onRemove }) {
  const navigate = useNavigate();


  const goToBook = () => {
    navigate(`${ROUTES.CATALOG}/${book.bookId}`);
  };


  return (
     <div className="favorite-card" onClick={goToBook}>
      {book.imageUrl && <img src={book.imageUrl} alt={book.title} />}
      <div className="favorite-info">
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <p className="price">{book.priceEth} ETH</p>
        <div className="favorite-buttons">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove(book.bookId);
            }}
          >Remove</button>
        </div>
      </div>
    </div>
  );
}