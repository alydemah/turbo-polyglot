var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.MapGet("/api", () => Results.Ok(new ApiResponse<HelloData>
{
    Success = true,
    Data = new HelloData { Message = "Hello from C# ASP.NET Core!" }
}));

app.MapGet("/api/health", () => Results.Ok(new ApiResponse<HealthData>
{
    Success = true,
    Data = new HealthData
    {
        Status = "ok",
        Timestamp = DateTime.UtcNow.ToString("o")
    }
}));

var port = Environment.GetEnvironmentVariable("PORT") ?? "3003";
app.Run($"http://0.0.0.0:{port}");

// Models
public record ApiResponse<T>
{
    public bool Success { get; init; }
    public T? Data { get; init; }
    public string? Error { get; init; }
}

public record HelloData
{
    public required string Message { get; init; }
}

public record HealthData
{
    public required string Status { get; init; }
    public required string Timestamp { get; init; }
}
