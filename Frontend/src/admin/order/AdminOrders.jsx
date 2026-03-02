import React, { useState } from "react";
import { getUserOrders } from "../adminService";
import "./AdminOrders.css";

const AdminOrders = () => {
  const [userId, setUserId] = useState("");
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    if (!userId) {
        alert("Пожалуйста, введите корректный ID пользователя");
        return;
    }
    try {
        const res = await getUserOrders(userId);
        setOrders(res.data);
    } catch (error) {
        console.error(error);
        alert("Ошибка при получении заказов");
    }
    };

  return (
    <div className="orders-container">
      <h2>User Orders</h2>

      <input
        type="number"
        placeholder="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />
      <button onClick={fetchOrders}>Get Orders</button>

      {orders.map((order) => (
        <div key={order.id} className="order-card">
          <p>Total: {order.totalEth} ETH</p>
          <p>Status: {order.status}</p>

          {order.items.map((item, index) => (
            <div key={index}>
              <p>{item.author}</p>
              <p>Qty: {item.quantity}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default AdminOrders;