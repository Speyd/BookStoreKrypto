import React from "react";
import axios from "axios";
import AuthForm from "./AuthForm";
import { showSuccess, showError } from "../ui/notifications";
import { AUTH_REGISTER } from "../../api";

export default function Register() 
{
    const handleRegister = async ({ email, password }) => 
    {
        try 
        {
            const response = await axios.post(AUTH_REGISTER, { email, password });
            handleLoginSuccess
            showSuccess("Registration was successful")
        } 
        catch (err) 
        {
            if (err.response?.status === 400) 
                showError("An account with this email already exists!")
            else 
                showError("Registration was successful")
        }
    };

  return <AuthForm title="Register" buttonText="Create new account" onSubmit={handleRegister} />;
}