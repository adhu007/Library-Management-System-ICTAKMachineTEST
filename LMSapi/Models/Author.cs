using System.ComponentModel.DataAnnotations;

namespace LMSapi.Models
{
    public class Author

    {

        [Key] 
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        public string? Bio { get; set; }

        public ICollection<Book> Books { get; set; } = new List<Book>();

    }
}
