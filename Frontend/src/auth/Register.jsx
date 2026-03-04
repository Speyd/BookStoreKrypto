import React, { useEffect } from "react";
import axios from "axios";
import AuthForm from "./AuthForm";
import { showSuccess, showError } from "../ui/notifications";
import { AUTH_REGISTER, AUTH_LOGIN } from "../../api";
import { useNavigate } from "react-router";
import { ROUTES } from "../../rout/router";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {
    const navigate = useNavigate();

    const checkData = ({ email, password }) => {
        if (!email || !emailRegex.test(email)) {
            showError("Please enter a valid email address!");
            return false;
        }

        if (!password || password.length < 6) {
            showError("Password must be at least 6 characters long!");
            return false;
        }

        return true; // ✅ исправлено
    };

    const handleRegister = async ({ email, password }) => {
        if (!checkData({ email, password })) return;

        try {
            const response = await axios.post(AUTH_REGISTER, { email, password });  
            showSuccess("Registration was successful");

            // Вход после регистрации
            const responseLogin = await axios.post(AUTH_LOGIN, { email, password });
            const user = responseLogin.data;
            localStorage.setItem("token", user.token);
            navigate(ROUTES.ACCOUNT);
        } catch (err) {
            if (err.response?.status === 400) 
                showError("An account with this email already exists!");
            else 
                showError("Registration failed");
        }
    };

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) navigate(ROUTES.ACCOUNT);
    }, []);

    return (
        <AuthForm
            title="Register"
            buttonText="Create Account"
            onSubmit={handleRegister}
            footerText="Already have an account?"
            footerLink={{ href: "/login", text: "Login here" }}
            fields={[
                { label: "Email", type: "text", key: "email" },
                { label: "Password", type: "password", key: "password" },
            ]}
        />
    );
}