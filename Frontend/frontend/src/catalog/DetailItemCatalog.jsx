import React from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../../api";
import "./DetailItemCatalog.css";

export default function DetailItemCatalog() 
{
    const book = useLoaderData();
    const navigate = useNavigate();

  const addToBasket = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Сначала войдите в аккаунт");

      await axios.post(
        `${API_BASE}/api/card`,
        { bookId: book.id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Книга добавлена в корзину!");
    } catch (err) {
      console.error("Ошибка добавления", err);
      alert("Ошибка при добавлении");
    }
  };

  if (!book) return <div>Загрузка...</div>;

   return (
    <div className="detail-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Вернуться назад
      </button>

      <div className="detail-card">
        <img src={book.imageUrl} alt={book.title} />
        <div className="detail-info">
          <h1>{book.title}</h1>
          <p><strong>Автор:</strong> {book.author}</p>
          <p className="price"><strong>Цена:</strong> {book.priceEth} ETH</p>
          <p className="description">{book.description}</p>
          <button onClick={addToBasket}>Добавить в корзину</button>
        </div>
      </div>
    </div>
  );
}