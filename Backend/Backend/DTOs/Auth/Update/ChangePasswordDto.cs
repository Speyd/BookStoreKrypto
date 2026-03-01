namespace Backend.DTOs.Auth.Update;
public class ChangePasswordDto
{
    public string OldPassword { get; set; } = "";
    public string NewPassword { get; set; } = "";
}
