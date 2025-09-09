namespace TaskManagerBackend.Models
{
    public class TaskEvent
    {
        public TaskItem Task { get; set; }
        public string MutationType { get; set; }
    }
}
