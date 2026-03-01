using Backend.Data;
using Backend.Models.Baskets;
using Backend.Models.StoreItem;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers;
[ApiController]
[Route("api/[controller]")]
public class BooksController : ControllerBase
{
    private readonly AppDbContext _context;

    public BooksController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetBooks()
    {
        var books = await _context.Books.ToListAsync();
        return Ok(books);
    }

    [HttpPost("add")]
    [HttpGet("add-test")] // новый маршрут для быстрого теста
    public async Task<IActionResult> AddBookTest()
    {
        var newBook = new Book()
        {
            Title = "Новое приключение",
            Author = "Иван Иванов",
            PriceEth = 2,
            Description = "Увлекательная книга для любителей приключений",
            ImageUrl = "https://res.cloudinary.com/dvq5kvhpy/image/upload/v1772277890/hK8EYD7Qw8dMCJsDHmSUlmBjTLEuSK0UIL3GQPNf.jpg_1_juydie.webp"
        };

        _context.Books.Add(newBook);
        await _context.SaveChangesAsync();

        return Ok(newBook);
    }
}