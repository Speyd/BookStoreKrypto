import React, { useState } from "react";
import "./Orders.css";
import { getOrderStatus } from "./orderStatus";

export default function OrderItem({ order }) {

    const [expanded, setExpanded] = useState(false);
    const status = getOrderStatus(order.status);

    const uniqueItemsCount = order.items?.length || 0;

    const totalQuantity = order.items?.reduce(
        (sum, item) => sum + item.quantity,
        0
    ) || 0;

    return (
        <div 
            className={`order-card ${expanded ? "expanded" : ""}`}
            onClick={() => setExpanded(prev => !prev)}
        >
            <div className="order-header">
                <div>
                    <h3>Order #{order.id}</h3>
                    <p>{new Date(order.createdAt).toLocaleString()}</p>

                    {order.deliveryAddress && (
                        <p className="delivery-address-order">
                            📦 {order.deliveryAddress.length > 60 
                                ? order.deliveryAddress.slice(0, 60) + "..." 
                                : order.deliveryAddress
                            }
                        </p>
                    )}

                    <p className="order-summary">
                        {uniqueItemsCount} types • {totalQuantity} books total
                    </p>
                </div>

                <div className="order-right">
                    <div className={`order-status ${status.className}`}>
                        {status.label}
                    </div>
                    <span className="order-total">
                        {order.totalEth} ETH
                    </span>
                </div>
            </div>

            {expanded && (
                <div className="order-items">
                    {order.items?.map(item => (
                        <div key={item.id} className="order-product">
                            <img src={item.imageUrl} alt={item.author} />
                            <div>
                                <p className="product-title">{item.author}</p>
                                <p>Qty: {item.quantity}</p>
                                <p>{item.priceEth} ETH</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}