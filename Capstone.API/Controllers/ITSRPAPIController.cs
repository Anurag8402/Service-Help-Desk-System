using Capstone.DAL.Repository;
using Capstone.DAL.Models;
using Capstone.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Capstone.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class ITSRPAPIController : ControllerBase
    {
        private readonly IRepository _repo;
        private readonly IConfiguration _configuration;

        public ITSRPAPIController(IRepository repo, IConfiguration configuration)
        {
            _repo = repo;
            _configuration = configuration;
        }

        [HttpPost("Authenticate")]
        [AllowAnonymous]
        public IActionResult Authenticate([FromBody] LoginRequest login)
        {
            if (login == null || string.IsNullOrWhiteSpace(login.UserName) || string.IsNullOrWhiteSpace(login.Password))
            {
                return BadRequest("Username and password are required.");
            }

            try
            {
                User user = new User();
                user.UserName = login.UserName;
                user.Password = login.Password;
                
                
                bool status = _repo.Authenticate(user);

                if (!status)
                {
                    return Unauthorized();
                }
                else {
                    User serviceProvider = _repo.GetUser(login.UserName);
                    if (serviceProvider != null)
                    {
                        if (serviceProvider.RoleId == 1)
                        {
                            user.RoleId = 1; // ServiceProvider role

                        }
                        else
                        {
                            user.RoleId = 2;//Customer role
                        }
                    }
                }

                var jwtSection = _configuration.GetSection("Jwt");
                var key = jwtSection["Key"];
                var issuer = jwtSection["Issuer"];
                var audience = jwtSection["Audience"];
                var expireMinutes = int.TryParse(jwtSection["ExpireMinutes"], out int minutes) ? minutes : 60;

                var claims = new List<Claim>
                {
                    new Claim(ClaimTypes.Name, user.UserName),
                    new Claim(ClaimTypes.Role, user.RoleId.ToString())
                };

                var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key));
                var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

                var token = new JwtSecurityToken(
                    issuer: issuer,
                    audience: audience,
                    claims: claims,
                    expires: DateTime.UtcNow.AddMinutes(expireMinutes),
                    signingCredentials: credentials
                );

                var tokenValue = new JwtSecurityTokenHandler().WriteToken(token);

                return Ok(new
                {
                    token = tokenValue,
                    userName = user.UserName,
                    roleId = user.RoleId
                });
            }
            catch
            {
                return StatusCode(StatusCodes.Status500InternalServerError, "An error occurred while authenticating user.");
            }
        }



        [HttpGet("GetAllRequest")]
        public IActionResult GetAllRequest()
        {
            try
            {
                List<ServiceRequest> listRequest = _repo.ViewRequests();
                if (listRequest == null || listRequest.Count == 0)
                {
                    return NotFound();
                }

                return Ok(listRequest);
            }
            catch
            {
                return StatusCode(StatusCodes.Status500InternalServerError, "An error occurred while fetching requests.");
            }
        }



        [HttpGet("GetRequestByuserName")]
        public IActionResult GetRequestByUN(string userName)
        {
            if (string.IsNullOrWhiteSpace(userName))
            {
                return BadRequest("Username is required.");
            }

            try
            {
                List<ServiceRequest> listRequest = _repo.GetRequestBySP(userName);
                return Ok(listRequest);
            }
            catch
            {
                return StatusCode(StatusCodes.Status500InternalServerError, "An error occurred while fetching requests by username.");
            }
        }


        [HttpGet("GetRequestById")]
        public IActionResult GetRequestById(int reqId)
        {
            if (reqId <= 0)
            {
                return BadRequest("Request id must be greater than zero.");
            }

            try
            {
                ServiceRequest request = _repo.GetRequestById(reqId);
                if (request == null)
                {
                    return NotFound();
                }

                return Ok(request);
            }
            catch
            {
                return StatusCode(StatusCodes.Status500InternalServerError, "An error occurred while fetching request.");
            }
        }



        [HttpGet("GetUser")]
        public IActionResult GetUser(string userName)
        {
            if (string.IsNullOrWhiteSpace(userName))
            {
                return BadRequest("Username is required.");
            }

            try
            {
                User user = _repo.GetUser(userName);
                if (user == null)
                {
                    return NotFound();
                }

                return Ok(user);
            }
            catch
            {
                return StatusCode(StatusCodes.Status500InternalServerError, "An error occurred while fetching user.");
            }
        }



        [HttpGet("CloseRequest")]
        public IActionResult CloseRequest(int id)
        {
            if (id <= 0)
            {
                return BadRequest("Id must be greater than zero.");
            }

            try
            {
                bool status = _repo.CloseRequest(id);
                if (!status)
                {
                    return NotFound();
                }

                return Ok();
            }
            catch
            {
                return StatusCode(StatusCodes.Status500InternalServerError, "An error occurred while closing request.");
            }
        }



        [HttpPost("reopen")]
        public IActionResult ReOpenRequest(ServiceRequest request)
        {
            if (!ModelState.IsValid || request == null)
            {
                return BadRequest(ModelState);
            }

            try
            {
                bool status = _repo.ReOpenRequest(request);
                if (!status)
                {
                    return NotFound();
                }

                return Ok(request);
            }
            catch
            {
                return StatusCode(StatusCodes.Status500InternalServerError, "An error occurred while reopening request.");
            }
        }



        [HttpPost("CreateNewSerRequest")]
        public IActionResult Post(ServiceRequest newRequest)
        {
            if (!ModelState.IsValid || newRequest == null)
            {
                return BadRequest(ModelState);
            }

            try
            {
                int createdId = _repo.RaiseRequest(newRequest);
                if (createdId <= 0)
                {
                    return StatusCode(StatusCodes.Status500InternalServerError, "Unable to create service request.");
                }

                return Ok(createdId);
            }
            catch
            {
                return StatusCode(StatusCodes.Status500InternalServerError, "An error occurred while creating service request.");
            }
        }

      

        [HttpGet("Delete")]
        public IActionResult Delete(int id)
        {
            if (id <= 0)
            {
                return BadRequest("Id must be greater than zero.");
            }

            try
            {
                bool status = _repo.DeleteRequest(id);
                if (!status)
                {
                    return NotFound();
                }

                return Ok();
            }
            catch
            {
                return StatusCode(StatusCodes.Status500InternalServerError, "An error occurred while deleting request.");
            }
        }

    }
}
