using Backend.Data;
using Backend.DTOs.Basket.Update;
using Backend.DTOs.Confirm;
using Backend.Models.Baskets.Enum;
using Backend.Models.Baskets;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Backend.Controllers;


[ApiController]
[Route("api/[controller]")]
public class OrderController : ControllerBase
{
    private readonly AppDbContext _context;

    public OrderController(AppDbContext context)
    {
        _context = context;
    }


    [Authorize]
    [HttpPost("confirm")]
    public IActionResult ConfirmOrder([FromBody] ConfirmOrderDto dto)
    {
        var userIdClaim = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userIdClaim == null) return Unauthorized();
        int userId = int.Parse(userIdClaim.Value);

        var order = new Order()
        {
            UserId = userId,
            TotalEth = 0,
            DeliveryAddress = dto.DeliveryAddress,
        };

        _context.Orders.Add(order);
        _context.SaveChanges();

        foreach (var itemDto in dto.Items)
        {
            var book = _context.Books.Find(itemDto.BookId);
            if (book == null) continue;

            var orderItem = new OrderItem
            {
                OrderId = order.Id,
                BookId = book.Id,
                Quantity = itemDto.Quantity,
                PriceEth = book.PriceEth,
                Book = book,
            };

            order.TotalEth += book.PriceEth * itemDto.Quantity;
            _context.OrderItems.Add(orderItem);
        }

        _context.SaveChanges();

        return Ok(new { orderId = order.Id, order.TotalEth });
    }

    [Authorize]
    [HttpPatch("{orderId}/status")]
    public IActionResult UpdateOrderStatus(int orderId, [FromBody] StatusUpdateDto dto)
    {
        var order = _context.Orders.Find(orderId);
        if (order == null) return NotFound();

        var userIdClaim = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userIdClaim == null) return Unauthorized();
        int userId = int.Parse(userIdClaim.Value);

        if (order.UserId != userId) return Forbid();

        if (!Enum.TryParse<OrderStatus>(dto.Status, out var status))
            return BadRequest("Invalid status");

        order.Status = status;
        if (!string.IsNullOrEmpty(dto.TxHash))
            order.TxHash = dto.TxHash;

        _context.SaveChanges();
        return Ok(order);
    }


    [Authorize]
    [HttpGet]
    public IActionResult GetUserOrders()
    {
        var userIdClaim = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userIdClaim == null) return Unauthorized();

        int userId = int.Parse(userIdClaim.Value);

        var orders = _context.Orders
             .Where(o => o.UserId == userId)
             .Select(o => new
             {
                 o.Id,
                 o.TotalEth,
                 o.CreatedAt,
                 o.Status,
                 o.DeliveryAddress,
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
    [Authorize]
    [HttpDelete("{orderId}")]
    public IActionResult DeleteOrder(int orderId)
    {
        var userIdClaim = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userIdClaim == null) return Unauthorized();

        int userId = int.Parse(userIdClaim.Value);

        var order = _context.Orders
            .Where(o => o.Id == orderId && o.UserId == userId)
            .FirstOrDefault();

        if (order == null)
            return NotFound();

        if (order.Status != OrderStatus.Paid)
            return BadRequest("Only pending orders can be deleted");

        var orderItems = _context.OrderItems
            .Where(oi => oi.OrderId == orderId)
            .ToList();

        _context.OrderItems.RemoveRange(orderItems);
        _context.Orders.Remove(order);

        _context.SaveChanges();

        return Ok(new { message = "Order deleted successfully" });
    }
}
