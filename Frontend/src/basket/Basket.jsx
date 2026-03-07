import React, { useEffect, useState } from "react";
import axios from "axios";
import { ethers } from "ethers";
import { CARD, CONTRACT, ORDER } from "../../api";
import { showSuccess, showError } from "../ui/notifications";
import { ABI } from "../../abi";
import "./Basket.css";
import CartItemCard from "./CartItemCard";

export default function Basket()
{
    const [basket, setBasket] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const [contractAddress, setContractAddress] = useState("");
    const [chainId, setChainId] = useState("");
    const [account, setAccount] = useState("");
    const [deliveryAddress, setDeliveryAddress] = useState(""); 

    const token = localStorage.getItem("token");

    useEffect(() => 
    {
        if (!token) return;

        const fetchBasket = async () => 
        {
            try 
            {
            const { data } = await axios.get(CARD, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setBasket(data);
            } 
            catch (err) 
            {
            console.error("Error loading cart", err);
            } 
            finally 
            {
            setLoading(false);
            }
        };

        const loadContractInfo = async () => 
        {
            try 
            {
            const { data } = await axios.get(CONTRACT);
            setContractAddress(data.contractAddress);
            } 
            catch (err) 
            {
            console.error("Error loading contract data", err);
            }
        };

        fetchBasket();
        loadContractInfo();
    }, [token]);


    const removeFromBasket = async (itemId) => 
    {
        try 
        {
            await axios.delete(`${CARD}/${itemId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setBasket(prev => prev.filter(item => item.id !== itemId));

            showSuccess("The book has been successfully deleted.");
        } 
        catch (err) 
        {
            console.error("Error deleting book", err);
            showError("Failed to delete book from cart");
        }
    };

    const changedQuantity = async (itemId, quantity) => 
    {
        try 
        {
            if(quantity <= 0)
            {
                removeFromBasket(itemId);
                return;
            }

            await axios.patch(`${CARD}/${itemId}`, 
                {quantity}, 
                {headers: { Authorization: `Bearer ${token}` },
            });

            setBasket(prev =>
                prev.map(item =>
                    item.id === itemId ? { ...item, quantity } : item
            ));
        } 
        catch (err) 
        {
            console.error("Error when changing quantity", err);
            showError("Failed to delete change quantity");
        }
    };

    const payWithMetaMask = async (orderId, totalEth) => 
    {
        if (!window.ethereum) throw new Error("MetaMask не установлен");

        const provider = new ethers.BrowserProvider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();

        const contract = new ethers.Contract(contractAddress, ABI, signer);

        const tx = await contract.pay({
            value: ethers.parseEther(totalEth.toString())
        });
    
        return await tx.wait();
    };

    async function connect() 
    {
        try 
        {
            const provider = new ethers.BrowserProvider(window.ethereum);
            await provider.send("eth_requestAccounts", []);

            const signer = await provider.getSigner();
            setAccount(await signer.getAddress());

            const net = await provider.getNetwork();
            setChainId(net.chainId.toString());

        } 
        catch (e) 
        {
            console.error(e);
            showError("Failed to connect wallet");
        }
    }

    const confirmAndPay = async () => 
    {
        let orderId = null; 

        try 
        {
            if (!basket.length) return alert("The cart is empty");

            if (!deliveryAddress.trim()) {
                showError("Please enter your delivery address");
                return;
            }

            await connect();

            const confirmResponse = await axios.post(`${ORDER}/confirm`, 
            {
                userId: basket[0].userId,
                deliveryAddress,
                items: basket.map(i => ({ bookId: i.bookId, quantity: i.quantity }))
                }, {
                headers: { Authorization: `Bearer ${token}` }
            });


            const totalEth = confirmResponse.data.totalEth;
            orderId = confirmResponse.data.orderId;

            const receipt = await payWithMetaMask(orderId, totalEth);
            showSuccess(`Payment was successful!`);

            await axios.patch(`${ORDER}/${orderId}/status`, 
                { status: "Paid", txHash: receipt.hash },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            await axios.delete(CARD, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setBasket([]);
            setDeliveryAddress("");
        } 
        catch (err) 
        {
            console.error("Error confirming or paying", err);
            showError(err?.reason || err?.message || "Payment error");

            if (orderId) 
            {
                await axios.patch(`${ORDER}/${orderId}/status`, 
                    { status: "Failed" },
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            }
        }
    };


   const totalEth = basket.reduce((sum, item) => sum + (item.priceEth * item.quantity), 0);

    if (loading) return <div className="basket-empty-state">Loading the basket...</div>;
    if (!basket.length) return <div className="basket-empty-state">Your basket is empty</div>;

   return (
    <div className="basket-page">
      <h2>Your basket</h2>

      <div className="basket-grid">
        {basket.map((item) => (
          <CartItemCard
            key={item.id}
            item={item}
            onIncrease={(id) =>
              changedQuantity(id, basket.find((i) => i.id === id).quantity + 1)
            }
            onDecrease={(id) =>
              changedQuantity(id, basket.find((i) => i.id === id).quantity - 1)
            }
            onRemove={removeFromBasket}
          />
        ))}
      </div>

      <div className="delivery-address">
        <label>Delivery Address:</label>
        <textarea
          value={deliveryAddress}
          onChange={(e) => setDeliveryAddress(e.target.value)}
          placeholder="Enter your delivery address"
        />
      </div>

      <div className="basket-footer">
        <button className="pay-button" onClick={confirmAndPay}>
          Confirm and pay via MetaMask
        </button>
        <h3>Total amount: {totalEth} ETH</h3>
      </div>
    </div>
  );
}