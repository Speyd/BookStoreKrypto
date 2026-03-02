import axios from "axios";
import AuthForm from "./AuthForm";
import { useNavigate } from "react-router";
import { showSuccess, showError } from "../ui/notifications";
import { CARD, AUTH_LOGIN } from "../../api";
import Account from "./Account";
import { ROUTES } from "../../rout/router";
import { useEffect } from "react";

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

            showSuccess("Login successful");
            navigate(ROUTES.ACCOUNT);  
        } 
        catch (err)
        {
            showError("Login error");
        }
    };

    useEffect(() => 
    {
        const token = localStorage.getItem("token");
        if (token) 
            navigate(ROUTES.ACCOUNT);
    }, [navigate]);

    return (
        <AuthForm
            title="Login"
            buttonText="Login"
            onSubmit={({ email, password }) => handleLogin({ email, password })}
            footerText="Don't have an account?"
            footerLink={{ href: "/register", text: "Register here" }}
            fields={[
                { label: "Email", type: "text", key: "email" },
                { label: "Password", type: "password", key: "password" },
            ]}
        />
    );
}