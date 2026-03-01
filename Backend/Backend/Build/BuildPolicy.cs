using Backend.Data;
using Microsoft.EntityFrameworkCore;

namespace Backend.Build;

public static class BuildPolicy
{
    public static string Host { get; set; } = "http://localhost:5173";
    public static void Build(WebApplicationBuilder builder)
    {

        builder.Services.AddCors(options =>
        {
            options.AddPolicy("ReactCors", policy =>
            {
                policy.WithOrigins(Host)
                      .AllowAnyHeader()
                      .AllowAnyMethod();
            });
        });
    }
}
