using TaskManagerBackend.Data;
using TaskManagerBackend.Models;

namespace TaskManagerBackend.GraphQL
{
    public class Query
    {
        public IQueryable<TaskItem> GetAllTasks([Service] AppDbContext context)
        {
            return context.Tasks;
        }
    }
}
