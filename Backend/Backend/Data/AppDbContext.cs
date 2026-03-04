using Backend.Models;
using Backend.Models.Baskets;
using Backend.Models.Profiles;
using Backend.Models.StoreItem;
using Microsoft.EntityFrameworkCore;


namespace Backend.Data;
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
    : base(options)
    { }

    public DbSet<User> Users { get; set; }
    public DbSet<Book> Books { get; set; }
    public DbSet<CartItem> CartItems { get; set; }
    public DbSet<FavoriteItem> FavoriteItems { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderItem> OrderItems { get; set; }
}