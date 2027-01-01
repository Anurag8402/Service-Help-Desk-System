using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Models
{
    public class User
    {
        [Key]
        public string UserName { get; set; }

        [Required]
        [MinLength(8)]
        [MaxLength(20)]
        public string Password { get; set; }

        [Required]
        public DateTime CreatedOn { get; set; } = DateTime.Now;

        public int RoleId { get; set; }

        [ForeignKey("RoleId")]
        public Role Role { get; set; }
        
    }
}
