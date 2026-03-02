import axios from "axios";
import { Outlet, useOutlet, useNavigate } from "react-router";
import { showSuccess, showError } from "../ui/notifications";
import { AUTH_ME } from "../../api";
import { useEffect, useState } from "react";
import { ROUTES } from "../../rout/router";
import "./Account.css";

export default function Account() 
{
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => 
    {
        const token = localStorage.getItem("token");

        if (!token) 
        {
            navigate(ROUTES.LOGIN);
            return;
        }

        const fetchUser = async () => 
        {
            try 
            {
                const response = await axios.get(AUTH_ME, {
                headers: { Authorization: `Bearer ${token}` },
                });

                setUser(response.data);
            } 
            catch (err) 
            {
                console.error(err);
                navigate(ROUTES.LOGIN);
                showError("Failed to load user data");
            } 
            finally 
            {
                setLoading(false);
            }
        };

        fetchUser();
    }, [navigate]);

    const handleLogout = () => 
    {
        localStorage.removeItem("token");  
        navigate(ROUTES.LOGIN);                
    };

    const outlet = useOutlet();



    if (loading) return <div>Loading data...</div>;
    if (!user) return null;


    return outlet ? (
        outlet
    ) : (
        <div className="account-page">
        <h2>Personal account</h2>

        <div className="account-card">
            <div className="account-info">
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
            </div>

            <div className="account-actions">
            <button className="btn btn-primary" onClick={() => navigate(ROUTES.ORDERS)}>
                My purchases
            </button>

            <button className="btn btn-secondary" onClick={() => navigate(ROUTES.CHANGE_PASSWORD)}>
                Change password
            </button>

            <button className="btn btn-logout" onClick={handleLogout}>
                Log out of your account
            </button>
            </div>
        </div>
        </div>
    );
}