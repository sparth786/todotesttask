using TaskManagerBackend.Models;

namespace TaskManagerBackend.GraphQL
{
    public class Subscription
    {
        [Subscribe]
        [Topic("TaskUpdated")]
        public TaskEvent OnTaskUpdated([EventMessage] TaskEvent taskEvent) => taskEvent;
    }
}
