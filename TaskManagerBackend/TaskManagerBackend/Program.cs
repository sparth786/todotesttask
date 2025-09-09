using Microsoft.EntityFrameworkCore;
using TaskManagerBackend.Data;
using TaskManagerBackend.GraphQL;
var builder = WebApplication.CreateBuilder(args);

// Enable CORS for React frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactDevServer", policy =>
    {
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// Configure SQLite database
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=tasks.db"));

// Configure GraphQL with introspection only in development
builder.Services
    .AddGraphQLServer()
    .AllowIntrospection(builder.Environment.IsDevelopment())
    .AddQueryType<Query>()
    .AddMutationType<Mutation>()
    .AddSubscriptionType<Subscription>()
    .AddType<TaskItemType>()
    .AddInMemorySubscriptions();

var app = builder.Build();

// Apply migrations at startup
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate();
}

// Enable WebSockets
app.UseWebSockets();

// Enable CORS with policy
app.UseCors("AllowReactDevServer");

// Serve static files
app.UseStaticFiles();

// Map GraphQL endpoint
app.MapGraphQL("/graphql");

// Map fallback for SPA
app.MapFallbackToFile("index.html");

// Run the app
app.Run();
