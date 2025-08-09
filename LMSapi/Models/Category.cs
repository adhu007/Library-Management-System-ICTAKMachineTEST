using System.ComponentModel.DataAnnotations;

namespace LMSapi.Models
{
    public class Category
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public string? Description { get; set; }


        public ICollection<Book> Books { get; set; } = new List<Book>();
    }
}
