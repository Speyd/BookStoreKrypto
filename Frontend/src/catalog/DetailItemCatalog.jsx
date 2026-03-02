import React from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import axios from "axios";
import { CARD } from "../../api";
import "./DetailItemCatalog.css";
import { showSuccess, showError } from "../ui/notifications";

export default function DetailItemCatalog() 
{
    const book = useLoaderData();
    const navigate = useNavigate();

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
          <button onClick={addToBasket}>Add to basket</button>
        </div>
      </div>
    </div>
  );
}