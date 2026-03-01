using System.Security.Claims;

namespace Backend.Claims;

public static class ClaimsPrincipalExtensions
{
    public static int GetUserId(this ClaimsPrincipal user)
    {
        var claim = user.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (claim == null) throw new UnauthorizedAccessException("The user is not authorized");

        return int.Parse(claim.Value);
    }
}