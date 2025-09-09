using TaskManagerBackend.Models;

namespace TaskManagerBackend.GraphQL
{
    public class TaskItemType : ObjectType<TaskItem>
    {
        protected override void Configure(IObjectTypeDescriptor<TaskItem> descriptor)
        {
            // Configure the Id field to be GraphQL ID! and convert int to string
            descriptor.Field(t => t.Id)
                      .Type<NonNullType<IdType>>()           // GraphQL ID!
                      .Resolve(ctx => ctx.Parent<TaskItem>().Id.ToString());

            // Optional: other fields are automatically inferred
            descriptor.Field(t => t.Title);
            descriptor.Field(t => t.Description);
            descriptor.Field(t => t.Status);
        }
    }
}
