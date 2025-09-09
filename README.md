# 📝 Simple TO-DO List with Real-Time Sync

## 📌 Project Overview

This project is a **Task Manager Application**. It consists of:

* A **.NET Core backend** exposing a **GraphQL API**.
* A **React frontend** (built with Adobe React Spectrum) to manage tasks.
* A **Dockerized deployment** using `docker-compose` to orchestrate backend, frontend, and database services.

The application allows users to:

* Create new tasks with title & description.
* Toggle task status between **Pending** and **Completed**.
* Persist data in a SQL database (SQLite for simplicity).

---

## 🛠️ Tech Stack

### Backend

* **ASP.NET Core** (.NET 8)
* **GraphQL (HotChocolate)**
* **Entity Framework Core**
* **SQLite (for local persistence)**

### Frontend

* **React (CRA)**
* **React Spectrum (Adobe)** for UI components
* **Relay GraphQL Client** for queries and mutations

### Deployment

* **Docker**
* **Docker Compose**

---

## ⚙️ Features Implemented

1. **GraphQL Schema**

   * `Task` type with fields: `id`, `title`, `description`, `status`.
   * `Query`: `getAllTasks`
   * `Mutations`: `createTask`, `deleteTask`, `updateTaskStatus`, `taskServiceSubscription`

2. **Backend**

   * ASP.NET Core API with HotChocolate for GraphQL.
   * EF Core with SQLite.
   * Migrations enabled for DB schema.

3. **Frontend**

   * Add new tasks via form.
   * Toggle task status.
   * Display all tasks in list view.

4. **Dockerization**

   * Backend Dockerfile.
   * Frontend Dockerfile.
   * SQLite container volume for persistence.
   * `docker-compose.yml` to orchestrate all services.

---

## 🚀 Setup & Installation

### 1. Clone Repository

```bash
git clone https://github.com/sparth786/todotesttask.git
cd TaskManager
```

### 2. Backend Setup (Optional local run)

```bash
cd TaskManagerBackend
dotnet restore
dotnet ef database update
dotnet run
```

Backend will run at `http://localhost:8080/graphql`.

### 3. Frontend Setup (Optional local run)

```bash
cd taskmanager-frontend
npm install
npm start
```

Frontend will run at `http://localhost:3000`.

---

## 🐳 Docker Setup

### 1. Build & Run Containers

```bash
cd TaskManager
docker build -t taskmanagerbackend:dev . 
docker run -d -p 8080:8080 --name taskmanagerbackend taskmanagerbackend:dev 
```

### 2. Services

* **Backend** → `http://localhost:8080/graphql`
* **Frontend** → `http://localhost:8080`
* **Database** → SQLite mounted volume
---

## 🔌 API Details

### GraphQL Schema (schema.graphql)

```graphql
type Task {
  id: ID!
  title: String!
  description: String
  status: String!
}

# Queries
type Query {
  getAllTasks: [Task!]!
}

# Mutations
type Mutation {
  createTask(title: String!, description: String): Task!
  updateTaskStatus(id: ID!, status: String!): Task!
  deleteTask(id: Int!): Task!
}

type Subscription {
  onTaskUpdated: TaskEvent!
}

type TaskEvent {
  task: TaskItem!
  mutationType: String!
}
```

### Example Queries/Mutations

#### Create Task

```graphql
mutation {
  createTask(title: "Test Task", description: "My first task") {
    id
    title
    status
  }
}
```

#### Get All Tasks

```graphql
query {
  getAllTasks {
    id
    title
    description
    status
  }
}
```

#### Update Task Status

```graphql
mutation {
  updateTaskStatus(id: 1, status: "Completed") {
    id
    title
    status
  }
}
```

---

## 🖥️ Frontend Usage

1. Open `http://localhost:3000` in browser.
2. Use the form to **add new tasks**.
3. Click task items to **toggle status** between **Pending** and **Completed**.
4. Task list updates instantly.

---

## ✅ Testing & Verification

* Verified CRUD operations via GraphQL Playground.
* Confirmed persistence in SQLite database.
* Frontend integrated successfully with backend API.
* Tested end-to-end with Docker Compose setup.

---

## 🤖 AI Tools Used

This project was built using **AI-assisted development** tools to accelerate workflow:

* **ChatGPT (GPT-5)** → Generated backend GraphQL schema, EF Core setup, and Dockerfiles.
* **GitHub Copilot** → Autocompleted React Spectrum UI components.
* **Cursor IDE Agent** → Suggested Docker Compose configuration.

---

## 📖 Reflections

* **AI boosted productivity**: The project was completed in under an hour by offloading boilerplate and configuration generation to AI.
* **Best practices**: While AI handled scaffolding, manual refinements were necessary for project structure and ensuring Docker orchestration worked correctly.
* **Future improvements**: Could add user authentication, real-time subscriptions for GraphQL, and unit tests.

---

## 📂 Repository Structure

```
.
├── backend/               # ASP.NET Core GraphQL API
│   ├── Models/
│   ├── Data/
│   ├── GraphQL/
│   ├── Dockerfile
│
├── taskmanager-frontend/  # React + Relay + Spectrum UI
│   ├── src/
│   ├── schema.graphql
│   ├── Dockerfile
│
├── docker-compose.yml
└── README.md
```

---

## 📌 Submission Checklist

✔ Backend source code (.NET Core + GraphQL + EF Core)
✔ Frontend source code (React + Spectrum + Relay)
✔ Docker Compose setup
✔ README with approach, AI tools, reflections, **screenshots/examples** ✅
