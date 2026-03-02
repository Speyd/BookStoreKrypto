import React from "react";
import "./Basket.css";

export default function CartItemCard({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item-card">
      <img src={item.imageUrl} alt={item.bookTitle} />
      <div className="cart-item-info">
        <h3>{item.bookTitle}</h3>
        <p><strong>Author:</strong> {item.author}</p>
        <p className="price">{item.priceEth} ETH</p>
        <div className="quantity-controls">
          <button onClick={() => onDecrease(item.id)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => onIncrease(item.id)}>+</button>
        </div>
        <button className="remove-button" onClick={() => onRemove(item.id)}>Удалить</button>
      </div>
    </div>
  );
}