using Backend.Blockchain;
using Microsoft.AspNetCore.Mvc;
using Nethereum.Web3;
using System.Numerics;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContractController : ControllerBase
{

    private readonly Web3 _web3;
    private readonly IConfiguration _cfg;

    public ContractController(Web3 web3, IConfiguration cfg)
    {
        _web3 = web3;
        _cfg = cfg;
    }

    [HttpGet("info")]
    public async Task<IActionResult> Info()
    {
        var contractAddress = _cfg["Blockchain:ContractAddress"];
        if (string.IsNullOrWhiteSpace(contractAddress))
            return BadRequest("Blockchain:ContractAddress is missing in appsettings.json");

        var handler = _web3.Eth.GetContractHandler(contractAddress);

        string owner;
        BigInteger balanceWei;

        try
        {
            owner = await handler.QueryAsync<OwnerFunction, string>(new OwnerFunction());
            balanceWei = await handler.QueryAsync<GetBalanceFunction, BigInteger>(new GetBalanceFunction());

            Console.WriteLine($"Owner from blockchain: {owner}");
            Console.WriteLine($"Balance from blockchain: {balanceWei}");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error querying blockchain: {ex.Message}");
            return Problem(detail: ex.Message, title: "Blockchain call failed");
        }
        Console.WriteLine($"Contract address: {contractAddress}");
        return Ok(new
        {
            contractAddress,
            owner,
            balanceWei = balanceWei.ToString()
        });
    }
}
