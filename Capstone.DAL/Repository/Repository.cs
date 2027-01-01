using Capstone.DAL.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Repository
{
    public class Repository:IRepository
    {
        private readonly HelpDeskDbContext _context;

        public Repository ( HelpDeskDbContext Context)
        {
            _context = Context;
        }

        public bool Authenticate(User user)
        {
            if (user == null || string.IsNullOrWhiteSpace(user.UserName) || string.IsNullOrWhiteSpace(user.Password))
            {
                return false;
            }

            try
            {
                User validUser = _context.Users
                    .Include(u => u.Role)
                    .FirstOrDefault(u => u.UserName == user.UserName && u.Password == user.Password);

                return validUser != null;
            }
            catch
            {
                return false;
            }
        }

        public bool CloseRequest(int requestId)
        {
            if (requestId <= 0)
            {
                return false;
            }

            try
            {
                ServiceRequest request = _context.ServiceRequests.Find(requestId);
                if (request == null)
                {
                    return false;
                }

                Status closedStatus = _context.Statuses
                    .FirstOrDefault(s => s.Description.ToLower() == "closed");

                if (closedStatus == null)
                {
                    return false;
                }

                request.ReqStatus = closedStatus.StatusId;
                _context.SaveChanges();

                return true;
            }
            catch
            {
                return false;
            }
        }

        public bool DeleteRequest(int requestId)
        {
            if (requestId <= 0)
            {
                return false;
            }

            try
            {
                ServiceRequest request = _context.ServiceRequests.Find(requestId);
                if (request == null)
                {
                    return false;
                }

                _context.ServiceRequests.Remove(request);
                _context.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public ServiceRequest GetRequestById(int requestId)
        {
            if (requestId <= 0)
            {
                return null;
            }

            try
            {
                return _context.ServiceRequests
                    .Include(r => r.Status)
                    .FirstOrDefault(r => r.RequestId == requestId);
            }
            catch
            {
                return null;
            }

        }

        //request assigned to service provider
        public List<ServiceRequest> GetRequestBySP(string userName)
        {
            if (string.IsNullOrWhiteSpace(userName))
            {
                return new List<ServiceRequest>();
            }

            try
            {
                return _context.ServiceRequests
                    .Where(r => r.RaisedBy.ToLower() == userName.ToLower())
                    .Include(r => r.Status)
                    .ToList();
            }
            catch
            {
                return new List<ServiceRequest>();
            }
        }

        public User GetUser(string userName)
        {
            if (string.IsNullOrWhiteSpace(userName))
            {
                return null;
            }

            try
            {
                return _context.Users
                    .Include(u => u.Role)
                    .FirstOrDefault(u => u.UserName.ToLower() == userName.ToLower());
            }
            catch
            {
                return null;
            }
        }

        public int RaiseRequest(ServiceRequest newRequest)
        {
            if (newRequest == null)
            {
                return 0;
            }

            try
            {
                _context.ServiceRequests.Add(newRequest);
                _context.SaveChanges();
                return newRequest.RequestId;
            }
            catch
            {
                return 0;
            }
        }

        public bool ReOpenRequest(ServiceRequest request)
        {
            if (request == null || request.RequestId <= 0)
            {
                return false;
            }

            try
            {
                ServiceRequest previousReq = _context.ServiceRequests.Find(request.RequestId);
                if (previousReq == null)
                {
                    return false;
                }

                //if open give open value else if give reopened value if exit else give null 
                Status reopenedStatus = _context.Statuses
                    .FirstOrDefault(s => s.Description.ToLower() == "reopened")
                    ?? _context.Statuses.FirstOrDefault(s => s.Description.ToLower() == "open");

                if (reopenedStatus != null)
                {
                    previousReq.ReqStatus = reopenedStatus.StatusId;
                }
                else if (request.ReqStatus > 0)
                {
                    previousReq.ReqStatus = request.ReqStatus;
                }
                else
                {
                    return false;
                }

                _context.SaveChanges();

                return true;
            }
            catch
            {
                return false;
            }
        }

        public List<ServiceRequest> ViewRequests()
        {
            try
            {
                return _context.ServiceRequests.Include(s => s.Status).ToList();
            }
            catch
            {
                return new List<ServiceRequest>();
            }
        }

        public List<ServiceRequest> ViewRequests(string userName)
        {
            if (string.IsNullOrWhiteSpace(userName))
            {
                return new List<ServiceRequest>();
            }

            try
            {
                return _context.ServiceRequests
                    .Where(u => u.RaisedBy.ToLower() == userName.ToLower())
                    .Include(s => s.Status)
                    .ToList();
            }
            catch
            {
                return new List<ServiceRequest>();
            }
        }
    }
}
