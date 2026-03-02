namespace Backend.DTOs.Book;

public class UpdateBookDto
{
    public string? Title { get; set; }
    public string? Author { get; set; }
    public decimal? PriceEth { get; set; }
    public string? Description { get; set; }
    public string? ImageUrl { get; set; }
}
