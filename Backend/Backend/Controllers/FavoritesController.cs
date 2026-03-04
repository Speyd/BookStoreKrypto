using Backend.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Linq;
using Backend.Claims;
using Backend.DTOs;
using Backend.Models;

[ApiController]
[Route("api/[controller]")]
public class FavoritesController : ControllerBase
{
    private readonly AppDbContext _context;

    public FavoritesController(AppDbContext context)
    {
        _context = context;
    }

    [Authorize]
    [HttpGet]
    public IActionResult GetMyFavorites()
    {
        var userId = User.GetUserId();

        var favorites = _context.FavoriteItems
            .Where(f => f.UserId == userId)
            .Select(f => new
            {
                f.Id,
                f.BookId,
                Title = f.Book.Title,
                Author = f.Book.Author,
                PriceEth = f.Book.PriceEth,
                ImageUrl = f.Book.ImageUrl
            })
            .ToList();

        return Ok(favorites);
    }

    [Authorize]
    [HttpPost("add")]
    public IActionResult AddToFavorites([FromBody] AddToFavoritesDto dto)
    {
        var userId = User.GetUserId();
        Console.WriteLine("FFFFFFFFFFFFFFFFFFFFF");
        var bookExists = _context.Books.Any(b => b.Id == dto.BookId);
        if (!bookExists)
            return NotFound("Book not found");

        Console.WriteLine("LLLLLLLLLLLLLLLLLLLL");
        var alreadyExists = _context.FavoriteItems.Any(f => f.UserId == userId && f.BookId == dto.BookId);
        if (alreadyExists)
            return BadRequest("Book is already in favorites");

        var favorite = new FavoriteItem
        {
            UserId = userId,
            BookId = dto.BookId
        };

        _context.FavoriteItems.Add(favorite);
        _context.SaveChanges();

        return Ok(favorite);
    }

    [Authorize]
    [HttpDelete("remove/{bookId}")]
    public IActionResult RemoveFromFavorites(int bookId)
    {
        var userId = User.GetUserId();

        var favorite = _context.FavoriteItems
            .FirstOrDefault(f => f.BookId == bookId && f.UserId == userId);

        if (favorite == null)
            return NotFound("Favorite item not found");

        _context.FavoriteItems.Remove(favorite);
        _context.SaveChanges();

        return Ok(new { message = "Favorite removed" });
    }
}