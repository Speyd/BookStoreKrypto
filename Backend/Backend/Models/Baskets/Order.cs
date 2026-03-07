using Backend.Models.Baskets.Enum;
using Backend.Models.Profiles;

namespace Backend.Models.Baskets;

public class Order
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public decimal TotalEth { get; set; }
    public string TxHash { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public string DeliveryAddress { get; set; } = "";

    public OrderStatus Status { get; set; } = OrderStatus.PendingPayment;

    public User User { get; set; }
    public List<OrderItem> Items { get; set; } = new();
}