import React from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import axios from "axios";
import { CARD, FAVORITES } from "../../api";
import "./DetailItemCatalog.css";
import { showSuccess, showError } from "../ui/notifications";
import { useEffect } from "react";

export default function DetailItemCatalog() 
{
    const book = useLoaderData();
    const navigate = useNavigate();
    const [isFavorite, setIsFavorite] = React.useState(false);

    useEffect(() => {
      const token = localStorage.getItem("token");
      if (!token) return;

      const fetchFavorite = async () => {
        try {
          const { data } = await axios.get(FAVORITES, {
            headers: { Authorization: `Bearer ${token}` },
          });
          const exists = data.some(f => f.bookId === book.id);
          setIsFavorite(exists);
        } catch (err) {
          console.error(err);
        }
      };

      fetchFavorite();
    }, [book.id]);

    const addToBasket = async () => 
    {
        try 
        {
            const token = localStorage.getItem("token");
            if (!token) return showError("First, log in to your account");

            await axios.post(
                CARD,
                { bookId: book.id, quantity: 1 },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            showSuccess("The book has been added to your cart!");
        }
        catch (err) 
        {
            console.error("Error adding", err);
            showError("Error adding.");
        }
    };

  const toggleFavorite = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      return showError("First, log in to your account");
    }

    try {
      if (!isFavorite) {
        await axios.post(
          FAVORITES,
          { bookId: book.id },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setIsFavorite(true);
        showSuccess("Added to favorites!");
      } else {
        await axios.delete(
          `${FAVORITES}/${book.id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setIsFavorite(false);
        showSuccess("Removed from favorites!");
      }
    } catch (err) {
      console.error(err);
      showError("Operation failed.");
    }
  };

  
  if (!book) return <div>Loading...</div>;

   return (
    <div className="detail-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Go back
      </button>

      <div className="detail-card">
        <img src={book.imageUrl} alt={book.title} />

        <div className="detail-info">
          <h1>{book.title}</h1>
          <p><strong>Author:</strong> {book.author}</p>
          <p className="price"><strong>Price:</strong> {book.priceEth} ETH</p>
          <p className="description">{book.description}</p>

          <div className="detail-buttons">
            <button className="add-to-basket" onClick={addToBasket}>
              Add to Basket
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
    </div>
  );
}