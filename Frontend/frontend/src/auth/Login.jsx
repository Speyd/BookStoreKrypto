import axios from "axios";
import AuthForm from "./AuthForm";
import { useNavigate } from "react-router";
import { showSuccess, showError } from "../ui/notifications";
import { CARD, AUTH_LOGIN } from "../../api";

export default function Login() 
{
    const navigate = useNavigate();

    const handleLogin = async ({ email, password }) => 
    {
        try 
        {
            const response = await axios.post(AUTH_LOGIN, { email, password });
            const user = response.data;

            localStorage.setItem("token", user.token);

            const token = localStorage.getItem("token");
            const ordersResponse = await axios.get(CARD, {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            showSuccess("Login successful");
           // navigate("/home");
        } 
        catch (err)
        {
            showError("Login error");
        }
};

    return <AuthForm title="Login" buttonText="Login to your account" onSubmit={handleLogin} />;
}