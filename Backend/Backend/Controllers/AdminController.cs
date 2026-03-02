using Backend.Data;
using Backend.DTOs;
using Backend.DTOs.Auth;
using Backend.DTOs.Auth.Update;
using Backend.DTOs.Basket.Update;
using Backend.DTOs.Book;
using Backend.Models.Profiles;
using Backend.Models.Profiles.Enum;
using Backend.Models.StoreItem;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers;


[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AdminController : ControllerBase
{
    private readonly AppDbContext _context;

    public AdminController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("userss")]
    [AllowAnonymous]
    public async Task<IActionResult> Add()
    {

        var user = new User
        {
            Email = "nikitakolesnik.w123@gmail.com",
            Role = UserRole.Admin,
        };

        var hasher = new PasswordHasher<User>();
        user.PasswordHash = hasher.HashPassword(user, "qwerty123");

        _context.Users.Add(user);
        _context.SaveChanges();

        return Ok(new { user.Id, user.Email });
    }

    [HttpGet("users")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetUsers()
    {
        var users = await _context.Users
            .Select(u => new UserDto
            {
                Id = u.Id,
                Email = u.Email,
                Role = u.Role.ToString() 
            })
            .ToListAsync();

        return Ok(users);
    }

    [HttpPost("user/{userId}/change-role")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> ChangeUserRole(int userId, [FromBody] ChangeUserRoleDto dto)
    {
        if (dto == null || userId == 0 || string.IsNullOrWhiteSpace(dto.NewRole))
            return BadRequest(new { message = "UserId and NewRole are required" });

        if (!Enum.TryParse<UserRole>(dto.NewRole, true, out var newRole))
            return BadRequest(new { message = $"Invalid role: {dto.NewRole}" });

        var user = await _context.Users.FindAsync(userId);
        if (user == null)
            return NotFound(new { message = "User not found" });

        user.Role = newRole;
        await _context.SaveChangesAsync();

        return Ok(new { message = $"User role updated to {newRole}" });
    }

    [HttpPost("user/add")]
    [Authorize(Roles = "Admin")]
    public IActionResult AddUser([FromBody] RegisterAdminDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Email) || string.IsNullOrWhiteSpace(dto.Password))
            return BadRequest("Email and password are required");

        if (!Enum.TryParse<UserRole>(dto.Role, true, out var newRole))
            return BadRequest(new { message = $"Invalid role: {dto.Role}" });

        if (_context.Users.Any(u => u.Email == dto.Email))
            return BadRequest("User already exists");

        var user = new User
        {
            Email = dto.Email,
            Role = newRole
        };

        var hasher = new PasswordHasher<User>();
        user.PasswordHash = hasher.HashPassword(user, dto.Password);

        _context.Users.Add(user);
        _context.SaveChanges();

        return Ok(new { user.Id, user.Email });
    }

    [HttpGet("user/{userId}/orders")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetUserOrders(int userId)
    {
        var user = await _context.Users.FindAsync(userId);
        if (user == null)
            return NotFound(new { message = "User not found" });

        var orders = _context.Orders
           .Where(o => o.UserId == userId)
           .Select(o => new
           {
               o.Id,
               o.TotalEth,
               o.CreatedAt,
               o.Status,
               Items = o.Items.Select(oi => new
               {
                   oi.Book.Author,
                   oi.Book.Id,
                   oi.Book.ImageUrl,
                   oi.Book.PriceEth,
                   oi.Quantity
               }).ToList()
           })
           .ToList();

        return Ok(orders);
    }


    [HttpGet("books")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetBooks()
    {
        var books = await _context.Books.ToListAsync();

        return Ok(books);
    }

    [HttpPost("books/add")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> AddBooks([FromBody] Book book)
    {
        if (book == null)
            return BadRequest("Book data is required");

        _context.Books.Add(book);
        await _context.SaveChangesAsync();

        return Ok(book);
    }

    [HttpDelete("books/{bookId}/delete")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteBook(int bookId)
    {
        var book = await _context.Books.FindAsync(bookId);
        if (book == null)
            return NotFound("Book not found");

        var cartsWithBook = _context.CartItems.Where(c => c.BookId == bookId);
        _context.CartItems.RemoveRange(cartsWithBook);

        _context.Books.Remove(book);

        await _context.SaveChangesAsync();

        return Ok(new { message = "Book deleted successfully" });
    }


    [HttpPut("books/{bookId}/update")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateBook(int bookId, [FromBody] UpdateBookDto dto)
    {
        var book = await _context.Books.FindAsync(bookId);
        if (book == null)
            return NotFound(new { message = "Book not found" });

        if (!string.IsNullOrWhiteSpace(dto.Title)) book.Title = dto.Title;
        if (!string.IsNullOrWhiteSpace(dto.Author)) book.Author = dto.Author;
        if (dto.PriceEth.HasValue) book.PriceEth = dto.PriceEth.Value;
        if (!string.IsNullOrWhiteSpace(dto.Description)) book.Description = dto.Description;
        if (!string.IsNullOrWhiteSpace(dto.ImageUrl)) book.ImageUrl = dto.ImageUrl;

        await _context.SaveChangesAsync();

        return Ok(new { message = "Book updated successfully", book });
    }

    [HttpPut("books/{bookId}/update/price")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateBookPrice(int bookId, [FromBody] UpdatePriceDto dto)
    {
        if (dto.Price <= 0)
            return BadRequest("Price must be greater than 0");

        var book = await _context.Books.FindAsync(bookId);
        if (book == null)
            return NotFound("Book not found");

        book.PriceEth = dto.Price;
        await _context.SaveChangesAsync();

        return Ok(new { message = "Book price updated successfully", newPrice = book.PriceEth });
    }

    [HttpGet("books/search")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> SearchBooks([FromQuery] string query)
    {
        if (string.IsNullOrWhiteSpace(query))
            return BadRequest("Query is required");

        var books = await _context.Books
            .Where(b => b.Title.Contains(query) || b.Author.Contains(query))
            .ToListAsync();

        return Ok(books);
    }
}