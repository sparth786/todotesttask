# Build stage for .NET Core backend
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
ARG BUILD_CONFIGURATION=Release
WORKDIR /src

# Copy .csproj and restore dependencies
COPY ["TaskManagerBackend/TaskManagerBackend/TaskManagerBackend.csproj", "TaskManagerBackend/"]

RUN dotnet restore "TaskManagerBackend/TaskManagerBackend.csproj"

# Copy all backend source files
COPY TaskManagerBackend/. ./TaskManagerBackend/
WORKDIR /src/TaskManagerBackend

# Build the backend project
RUN dotnet build "TaskManagerBackend/TaskManagerBackend.csproj" -c $BUILD_CONFIGURATION -o /app/build

# Build stage for React frontend
FROM node:18 AS react-build
WORKDIR /app

# Copy package files and install dependencies
COPY taskmanager-frontend/package*.json ./
RUN npm install

# Copy all frontend source files and build React app
COPY taskmanager-frontend/. ./
RUN npm run build

# Publish backend application
FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "TaskManagerBackend/TaskManagerBackend.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

# Final runtime image
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app

# Set environment to listen on port 8080
ENV ASPNETCORE_URLS=http://+:8080

# Copy published backend files
COPY --from=publish /app/publish ./

# Copy React build output to wwwroot for static file serving
COPY --from=react-build /app/build ./wwwroot

# Expose port 8080
EXPOSE 8080

# Run the application
ENTRYPOINT ["dotnet", "TaskManagerBackend.dll"]
