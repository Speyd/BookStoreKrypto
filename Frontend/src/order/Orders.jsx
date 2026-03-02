import React, { useEffect, useState } from "react";
import axios from "axios";
import { ORDER } from "../../api";
import OrderItem from "./OrderItem";
import "./Orders.css";
import { useNavigate } from "react-router";

export default function Orders() 
{
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => 
    {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem("token");

                const { data } = await axios.get(ORDER, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                setOrders(data);
            } catch (err) {
                console.error("Error loading orders", err);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) return <div className="orders-loading">Loading orders...</div>;

    if (!orders.length) return <div className="orders-empty">You have no orders yet.</div>;

    return (
        <div className="orders-page">
             <button className="back-button" onClick={() => navigate(-1)}>
                ← Go back
            </button>
            <h1 className="orders-title">Your Orders</h1>

            <div className="orders-list">
                {orders.map(order => (
                    <OrderItem key={order.id} order={order} />
                ))}
            </div>
        </div>
    );
}