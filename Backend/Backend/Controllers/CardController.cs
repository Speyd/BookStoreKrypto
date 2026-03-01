using Backend.Data;
using Backend.DTOs.Basket.Update;
using Backend.DTOs.Basket;
using Backend.Models.Baskets;
using Backend.Models.Profiles;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Backend.Claims;

namespace Backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CardController : ControllerBase
{
    private readonly AppDbContext _context;

    public CardController(AppDbContext context)
    {
        _context = context;
    }

    [Authorize]
    [HttpGet]
    public IActionResult GetMyBasket()
    {
        var userId = User.GetUserId();

        var cartItems = _context.CartItems
            .Where(c => c.UserId == userId)
            .Select(c => new
            {
                c.Id,
                c.BookId,
                c.Quantity,
                BookTitle = c.Book.Title,
                Author = c.Book.Author,
                PriceEth = c.Book.PriceEth,
                ImageUrl = c.Book.ImageUrl,
            })
            .ToList();

        return Ok(cartItems);
    }


    [Authorize]
    [HttpPost]
    public IActionResult AddToBasket([FromBody] AddToBasketDto dto)
    {
        var userId = User.GetUserId();

        var book = _context.Books.FirstOrDefault(b => b.Id == dto.BookId);
        if (book == null)
            return NotFound("Book not found");

        var cartItem = _context.CartItems
            .FirstOrDefault(c => c.BookId == dto.BookId && c.UserId == userId);

        Console.WriteLine($"fffffffffffffffffffffff: {cartItem == null}");
        if (cartItem == null)
        {
            cartItem = new CartItem
            {
                UserId = userId,
                BookId = dto.BookId,
                Quantity = dto.Quantity,
                Book = book
            };
            _context.CartItems.Add(cartItem);
        }
        else
        {
            cartItem.Quantity += dto.Quantity;
        }

        _context.SaveChanges();

        return Ok(cartItem);
    }

    [Authorize]
    [HttpDelete("{itemId}")]
    public IActionResult RemoveFromBasket(int itemId)
    {
        var userId = User.GetUserId();

        var cartItem = _context.CartItems.FirstOrDefault(c => c.Id == itemId && c.UserId == userId);
        if (cartItem == null) return NotFound("Basket item not found");

        _context.CartItems.Remove(cartItem);
        _context.SaveChanges();

        return Ok(new { message = "The element has been removed." });
    }

    [Authorize]
    [HttpDelete]
    public IActionResult RemoveFromBasket()
    {
        var userId = User.GetUserId();

        var cartItems = _context.CartItems.Where(c => c.UserId == userId).ToList();
        if (!cartItems.Any())
            return NotFound("No cart items found");

        _context.CartItems.RemoveRange(cartItems);
        _context.SaveChanges();

        return Ok(new { message = "Cart items removed" });
    }


    [Authorize]
    [HttpPatch("{itemId}")]
    public IActionResult UpdateFromBasket(int itemId, [FromBody] CartItemUpdateDto dto)
    {
        var userId = User.GetUserId();

        var cartItem = _context.CartItems.FirstOrDefault(c => c.Id == itemId && c.UserId == userId);
        if (cartItem == null) return NotFound("Cart item not found");


        cartItem.Quantity = dto.Quantity ?? cartItem.Quantity;
        _context.SaveChanges();

        return Ok(new { message = "Quantity updated", cartItem });
    }
}
