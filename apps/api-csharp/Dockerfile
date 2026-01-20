# Build stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS builder

WORKDIR /app

# Copy project file and restore
COPY *.csproj ./
RUN dotnet restore

# Copy source and build
COPY . .
RUN dotnet publish -c Release -o out

# Production stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runner

WORKDIR /app

ENV ASPNETCORE_URLS=http://+:3003
ENV PORT=3003

COPY --from=builder /app/out .

EXPOSE 3003

CMD ["dotnet", "api-csharp.dll"]
