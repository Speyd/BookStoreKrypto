import React, { useState } from "react";
import "./AuthForm.css";
import { showError } from "../ui/notifications";

export default function AuthForm({ 
    title,
    buttonText,
    onSubmit,
    footerText,
    footerLink,
    fields = [] 
}) {

    const [values, setValues] = useState(
        fields.reduce((acc, field) => {
            acc[field.key] = field.initialValue || "";
            return acc;
        }, {})
    );

    const handleChange = (key, value) => {
        setValues(prev => ({ ...prev, [key]: value }));
    };

    const handleSubmit = () => 
    {
        for (const field of fields) {
            if (!values[field.key].trim()) {
                showError(`${field.label} can't be empty!`);
                return;
            }
        }
        onSubmit(values); 
    };

    return (
        <div className="auth-form">
            <h3>{title}</h3>

            {fields.map(field => (
                <div className="input-group" key={field.key}>
                    <input
                        type={field.type}
                        value={values[field.key]}
                        onChange={(e) => handleChange(field.key, e.target.value)}
                        placeholder=" "
                        required
                    />
                    <label>{field.label}</label>
                </div>
            ))}

            <button onClick={handleSubmit}>{buttonText}</button>

            {footerText && footerLink && (
                <div className="auth-footer">
                    {footerText} <a href={footerLink.href}>{footerLink.text}</a>
                </div>
            )}
        </div>
    );
}