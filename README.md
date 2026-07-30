# Task Dashboard 📋

An interactive, full-stack task management dashboard built with **Node.js, Express, MongoDB, and Vanilla JavaScript**. Supports complete asynchronous CRUD (Create, Read, Update, Delete) operations against a live MongoDB database through a secure REST API.

## ✨ Features

- **Create Tasks** — Add new tasks with title, description, status, and priority
- **Read Tasks** — View all tasks in a clean, real-time dashboard
- **Update Tasks** — Cycle task status (Pending → In Progress → Completed) with a single click
- **Delete Tasks** — Remove tasks instantly
- **Async Frontend** — All operations use `async/await` with the Fetch API, no page reloads
- **Priority Badges** — Visual indicators for Low / Medium / High priority tasks
- **Responsive UI** — Dark-themed, mobile-friendly dashboard layout
- **Input Sanitization** — Frontend escapes user input before rendering to prevent XSS
- **Live Task Counter** — Displays the current number of active tasks

## 🛠️ Tech Stack

| Layer      | Technology                     |
|------------|---------------------------------|
| Frontend   | HTML5, CSS3, Vanilla JavaScript |
| Backend    | Node.js, Express.js             |
| Database   | MongoDB (via Mongoose ODM)      |
| API Style  | RESTful, JSON over HTTP         |

## 📁 Project Structure

```
task-dashboard/
├── public/
│   ├── app.js         # Frontend logic (fetch calls, DOM rendering)
│   ├── index.html      # Dashboard UI
│   └── style.css       # Styling
├── server.js            # Express server, API routes, MongoDB schema
├── package.json
├── .gitignore
└── .env                 # Environment variables (not committed)
```

## 🔌 API Endpoints

| Method | Endpoint          | Description              |
|--------|--------------------|---------------------------|
| GET    | `/api/tasks`        | Fetch all tasks           |
| POST   | `/api/tasks`         | Create a new task         |
| PUT    | `/api/tasks/:id`      | Update a task by ID       |
| DELETE | `/api/tasks/:id`      | Delete a task by ID       |

### Task Schema

```js
{
  title: String,        // required
  description: String,
  status: String,        // "Pending" | "In Progress" | "Completed"
  priority: String,      // "Low" | "Medium" | "High"
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally (or a MongoDB Atlas connection string)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/YOUR_USERNAME/task-dashboard.git
   cd task-dashboard
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory
   ```
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/taskDB
   ```

4. Start MongoDB (if running locally)
   ```bash
   mongod --dbpath "<your-data-folder-path>"
   ```

5. Start the server
   ```bash
   npm start
   ```

6. Open your browser
   ```
   http://localhost:3000
   ```

## 📝 License

This project was built as part of an internship task to demonstrate full-stack CRUD application development.