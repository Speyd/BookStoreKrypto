using Backend.Models.StoreItem;

namespace Backend.Models.Baskets;

public class OrderItem
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public int BookId { get; set; }
    public int Quantity { get; set; }
    public decimal PriceEth { get; set; }

    public Book Book { get; set; }
}