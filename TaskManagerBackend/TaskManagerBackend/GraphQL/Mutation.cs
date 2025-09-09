using HotChocolate.Subscriptions;
using TaskManagerBackend.Data;
using TaskManagerBackend.Models;

namespace TaskManagerBackend.GraphQL
{
    public class Mutation
    {
        public async Task<TaskItem> CreateTask(
        string title,
        string description,
        [Service] AppDbContext context,
        [Service] ITopicEventSender eventSender)
        {
            var task = new TaskItem
            {
                Title = title,
                Description = description,
                Status = "Pending"
            };
            context.Tasks.Add(task);
            await context.SaveChangesAsync();

            // Publish subscription event
            await eventSender.SendAsync("TaskUpdated", new TaskEvent
            {
                Task = task,
                MutationType = "CREATED"
            });

            return task;
        }

        public async Task<TaskItem> UpdateTaskStatus(
            int id,
            string status,
            [Service] AppDbContext context,
            [Service] ITopicEventSender eventSender)
        {
            var task = await context.Tasks.FindAsync(id);
            if (task == null)
                throw new GraphQLException(new Error("Task not found", "TASK_NOT_FOUND"));

            task.Status = status;
            await context.SaveChangesAsync();

            // Publish subscription event
            await eventSender.SendAsync("TaskUpdated", new TaskEvent
            {
                Task = task,
                MutationType = "UPDATED"
            });

            return task;
        }

        public async Task<TaskItem> DeleteTask(
    int id,
    [Service] AppDbContext context,
    [Service] ITopicEventSender eventSender)
        {
            var task = await context.Tasks.FindAsync(id);
            if (task == null)
                throw new GraphQLException(new Error("Task not found", "TASK_NOT_FOUND"));

            context.Tasks.Remove(task);
            await context.SaveChangesAsync();

            // Publish subscription event
            await eventSender.SendAsync("TaskUpdated", new TaskEvent
            {
                Task = task,
                MutationType = "DELETED"
            });

            return task;
        }

    }
}
