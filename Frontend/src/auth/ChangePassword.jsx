import axios from "axios";
import AuthForm from "./AuthForm";
import { useNavigate } from "react-router";
import { showSuccess, showError } from "../ui/notifications";
import { AUTH_CHANGE_PASSWORD } from "../../api";
import Account from "./Account";
import { ROUTES } from "../../rout/router";

export default function ChangePassword() 
{
    const navigate = useNavigate();

    const handleChange = async ({ oldPassword, newPassword }) => 
    {
        try 
        {
            const token = localStorage.getItem("token");
            if (!token) 
            {
                navigate(ROUTES.LOGIN);
                return;
            }


            const response = await axios.post(AUTH_CHANGE_PASSWORD, 
                { oldPassword, newPassword }, 
                { headers: { Authorization: `Bearer ${token}` },
            });
            
            const user = response.data;

            localStorage.setItem("token", user.token);

            showSuccess("Password changed successfully");
            navigate(ROUTES.ACCOUNT);  
        } 
        catch (err)
        {
            showError("Error changing password");
        }
};

    return (
        <AuthForm
            title="Change Password"
            buttonText="Save New Password"
            onSubmit={({ oldPassword, newPassword }) => handleChange({ oldPassword, newPassword })}
            fields={[
                { label: "Old Password", type: "password", key: "oldPassword" },
                { label: "New Password", type: "password", key: "newPassword" },
            ]}
        />
    )
}