using Backend.Data;
using Backend.Models.Baskets;
using Backend.Models.Profiles;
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


    [HttpGet("{itemId}")]
    public async Task<IActionResult> GetBook(int itemId)
    {
        var book = await _context.Books.FindAsync(itemId);

        if (book == null)
            return NotFound("An unknown book");

        return Ok(book);
    }


    [HttpPost("add")]
    [HttpGet("add-test")]
    public async Task<IActionResult> AddBookTest()
    {
        var newBook = new Book()
        {
            Title = "Володар Перстнів",
            Author = "Дж. Р. Р. Толкін",
            PriceEth = 1,
            Description = "Увлекательная книга для любителей приключений",
            ImageUrl = "https://res.cloudinary.com/dvq5kvhpy/image/upload/v1772219643/RBFxjvp5LLtDOivrgPKfmBVtVTvfVQXIR5NcCQ12.jpg_kaufoz.webp"
        };

        _context.Books.Add(newBook);
        await _context.SaveChangesAsync();

        return Ok(newBook);
    }
}