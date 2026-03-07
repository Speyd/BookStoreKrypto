using Backend.Models.Profiles.Enum;

namespace Backend.Models.Profiles;
public class User
{
    public int Id { get; set; }
    public string Email { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public UserRole Role { get; set; } = UserRole.User;
}

