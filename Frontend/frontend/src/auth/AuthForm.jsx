import React, { useState } from "react";
import "./AuthForm.css";
import { showError } from "../ui/notifications";

export default function AuthForm({ title, buttonText, onSubmit }) 
{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = () => 
    {
        if (!email.trim() || !password.trim()) 
        {
            showError("Email and password cannot be empty!");
            return;
        }

        onSubmit({ email, password });

        setEmail("");
        setPassword("");
    };

     return (
        <div className="auth-form">
            <h3>{title}</h3>

            <div className="input-group">
                <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder=" "
                required
                />
                <label>Email</label>
            </div>

            <div className="input-group">
                <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder=" "
                required
                />
                <label>Password</label>
            </div>

            <button onClick={handleSubmit}>{buttonText}</button>
        </div>
    );
}