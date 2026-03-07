import React, { useState, useEffect } from "react";
import { getUserOrders } from "../adminService";
import "./AdminOrders.css";
import { showError } from "../../ui/notifications";

const AdminOrders = () => {
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState([]);

  
  const fetchOrders = async (searchEmail = "") => {
    try {
      const res = await getUserOrders(searchEmail);
      setOrders(res.data);
    } catch (error) {
      console.error(error);
      showError("Error receiving orders");
    }
  };


  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="orders-container">
      <h2>User Orders</h2>

      <input
        type="text"
        placeholder="Search by User Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={() => fetchOrders(email)}>Search</button>

      {orders.map((order) => (
        <div key={order.id} className="order-card">
          <p>ID order: {order.id}</p>
          <p>User Email: {order.userEmail}</p>
          <p>Total: {order.totalEth} ETH</p>
          <p>Status: {order.status}</p>
          <p>📦 {order.deliveryAddress.length > 20 
                                ? order.deliveryAddress.slice(0, 20) + "..." 
                                : order.deliveryAddress
                            }</p>
          {order.items.map((item, index) => (
            <div key={index}>
              <p>ID book: {item.id}</p>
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