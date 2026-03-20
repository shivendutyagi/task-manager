# TaskManager

A full-stack Kanban-style task management application with drag-and-drop support, built with **Go**, **React**, and **MongoDB**.

![Go](https://img.shields.io/badge/Go-1.22-00ADD8?logo=go&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)

---

## Features

- **Kanban Board** — Organize tasks across To Do, In Progress, and Done columns
- **Drag & Drop** — Move tasks between columns with smooth drag-and-drop (powered by `@hello-pangea/dnd`)
- **JWT Authentication** — Secure register/login flow with bcrypt password hashing
- **Task Management** — Create, edit, delete tasks with title, description, priority, status, and due date
- **Priority Levels** — Low, Medium, High with color-coded badges
- **Overdue Detection** — Visual warnings for tasks past their due date
- **Stats Dashboard** — Real-time overview of total tasks, completion rate, and high-priority items
- **Progress Bar** — Track overall task completion at a glance
- **Responsive UI** — Dark-themed interface that works on desktop and mobile
- **Dockerized** — One-command setup with Docker Compose

---

## Tech Stack

| Layer      | Technology                          |
| ---------- | ----------------------------------- |
| Frontend   | React 18, Vite, Tailwind CSS       |
| Backend    | Go, Gin, JWT, bcrypt                |
| Database   | MongoDB 7                           |
| Drag & Drop| @hello-pangea/dnd                   |
| Infra      | Docker, Docker Compose              |

---

## Getting Started

### Prerequisites

- [Docker](https://www.docker.com/) & Docker Compose
- [Node.js](https://nodejs.org/) (v18+) — for frontend dev server
- [Go](https://go.dev/) (1.22+) — only if running backend outside Docker

### Quick Start (Docker)

```bash
# Clone the repo
git clone https://github.com/<your-username>/task-manager.git
cd task-manager

# Start MongoDB + Backend
docker compose up -d

# Start Frontend
cd frontend
npm install
npm run dev
```

The app will be available at **http://localhost:5173**

### Manual Setup

**Backend:**
```bash
cd backend
cp .env.example .env   # or use the existing .env
go mod download
go run main.go
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## API Endpoints

### Auth
| Method | Endpoint             | Description       |
| ------ | -------------------- | ----------------- |
| POST   | `/api/auth/register` | Create account    |
| POST   | `/api/auth/login`    | Login, get JWT    |

### Tasks (requires `Authorization: Bearer <token>`)
| Method | Endpoint          | Description                              |
| ------ | ----------------- | ---------------------------------------- |
| GET    | `/api/tasks`      | List tasks (filter: `?status=&priority=`)|
| POST   | `/api/tasks`      | Create a task                            |
| PUT    | `/api/tasks/:id`  | Update a task                            |
| DELETE | `/api/tasks/:id`  | Delete a task                            |

---

## Project Structure

```
task-manager/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── handlers/        # Auth & Task HTTP handlers
│   ├── middleware/       # JWT auth middleware
│   ├── models/          # User & Task data models
│   ├── routes/          # Route definitions
│   ├── main.go          # Entry point
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/         # Axios instance with interceptors
│   │   ├── components/  # TaskCard, TaskModal, StatsBar
│   │   ├── context/     # Auth context & provider
│   │   ├── pages/       # Login, Register, Dashboard
│   │   ├── app.jsx      # Root component with routing
│   │   └── main.jsx     # React entry point
│   ├── index.html
│   └── vite.config.js
└── docker-compose.yaml
```

---

## Screenshots

> Add screenshots of your Login page, Dashboard with Kanban columns, and Drag & Drop in action here.

---

## License

This project is open source and available under the [MIT License](LICENSE).
