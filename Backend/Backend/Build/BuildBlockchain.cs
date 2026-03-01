using Backend.Data;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Nethereum.Web3;
using System.Text;

namespace Backend.Build;

public static class BuildBlockchain
{
    public static void Build(WebApplicationBuilder builder)
    {
        builder.Services.AddSingleton(sp =>
        {
            var cfg = sp.GetRequiredService<IConfiguration>();
            var rpcUrl = cfg["Blockchain:RpcUrl"];

            if (string.IsNullOrWhiteSpace(rpcUrl))
                throw new ArgumentNullException(nameof(rpcUrl));

            var logger = sp.GetRequiredService<ILogger<Program>>();
            logger.LogInformation("Using RPC URL: {RpcUrl}", rpcUrl);

            return new Web3(rpcUrl);
        });
    }
}
