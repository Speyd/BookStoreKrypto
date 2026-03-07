import { useNavigate } from "react-router";
import "./Navbar.css";

export default function Navbar() 
{
    const navigate = useNavigate();


     return (

        <div className="navbar">
        <p className="logo" onClick={() => navigate("/home")}>
            MyShop
        </p>

        <div className="nav-links">
            <p onClick={() => navigate("/home")}>Home</p>
            <p onClick={() => navigate("/catalog")}>Catalog</p>
            <p onClick={() => navigate("/favor")}>Favorite</p>   
            <p onClick={() => navigate("/basket")}>Basket</p>
            <p onClick={() => navigate("/account")}>Account</p>
        </div>
        </div>
    );
}