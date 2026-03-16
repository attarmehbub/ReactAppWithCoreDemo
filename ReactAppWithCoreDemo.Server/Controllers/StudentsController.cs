using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ReactAppWithCoreDemo.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentsController : ControllerBase
    {
        List<Student> studentDetails;
        public StudentsController() {

            studentDetails = new List<Student>
            {
                new Student { Id = 1, Name = "Alice", Email = "a@gmail.com", Grade = "A" },
                new Student { Id = 2, Name = "Bob", Email = "b@gmia.com", Grade = "B" },
                new Student { Id = 3, Name = "Charlie", Email = "c@gmail", Grade = "C" }
            };
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(studentDetails);
        }

        [HttpPost]
        public IActionResult CreateResult(Student student)
        {
            studentDetails.Add(student);
            return Ok(studentDetails);
        }

        [HttpDelete]
        public IActionResult DeleteResult(int id)
        {
            var st=studentDetails.Find(x => x.Id == id);
            studentDetails.Remove(st);
            return Ok(studentDetails);
        }

    }

    public class Student
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public string Grade { get; set; }

    }
}
