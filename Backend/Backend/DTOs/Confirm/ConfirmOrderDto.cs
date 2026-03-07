namespace Backend.DTOs.Confirm;
public class ConfirmOrderDto
{
    public int UserId { get; set; }
    public string DeliveryAddress { get; set; } = "";
    public List<OrderItemDto> Items { get; set; } = new();
}
