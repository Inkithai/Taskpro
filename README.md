# TaskPro - Full Stack Todo Application

## 🚀 Quick Start

### Prerequisites
- Docker installed
- Docker Compose installed

### Run the Application

#### Option 1: Development Mode (Recommended for Coding)

**Hot Reload Enabled** - Changes automatically refresh the browser

```bash
# Clone the repository
git clone https://github.com/Inkithai/Taskpro.git
cd taskpro

# Start all services with frontend hot reload
docker-compose up --build

# Or run in detached mode
docker-compose up --build -d
```

**Access Points:**
- **Frontend (Vite Dev Server)**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Health Check**: http://localhost:3000/health

---

#### Option 2: Production Mode (Static Build)

**Nginx Serving Optimized Build** - For production deployment

```bash
# Stop development containers (if running)
docker-compose down

# Start production build
docker-compose -f docker-compose.prod.yml up --build
```

**Access Points:**
- **Frontend (Nginx)**: http://localhost
- **Backend API**: http://localhost:3000
- **Health Check**: http://localhost:3000/health

---

For detailed instructions, see [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)

### Stop the Application
```bash
docker-compose down
```

---

## Features

✅ Create tasks with title and description  
✅ View latest 5 incomplete tasks  
✅ Mark tasks as completed with "Done" button  
✅ Completed tasks automatically hidden from UI  
✅ Clean, modern responsive UI  

---

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌──────────┐
│   Frontend  │────▶│ Backend API  │────▶│ Database │
│    React    │     │ Express.js   │     │PostgreSQL│
│  Port 5173  │     │  Port 3000   │     │Port 5432 │
└─────────────┘     └──────────────┘     └──────────┘
```

### Tech Stack

**Database:**
- PostgreSQL 15 (Alpine)
- Single table `task` with proper indexing
- Automatic schema initialization on container startup

**Backend:**
- Node.js 20 + TypeScript
- Express.js framework
- Layered architecture: Controllers → Services → Repositories
- RESTful API design
- Connection pooling with pg

**Frontend:**
- React 19 + TypeScript
- Vite build tool
- Custom hooks for state management
- Modern CSS with responsive design

---

## Project Structure

```
taskpro/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # HTTP request handlers
│   │   ├── services/        # Business logic
│   │   ├── repositories/    # Data access layer
│   │   ├── models/          # TypeScript interfaces
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Error handling
│   │   └── tests/           # Unit & integration tests
│   ├── database.sql         # Database schema
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── hooks/           # Custom hooks
│   │   ├── pages/           # Page components
│   │   ├── services/        # API client
│   │   ├── types/           # TypeScript types
│   │   └── tests/           # Component tests
│   ├── nginx.conf           # Nginx configuration
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml       # Docker orchestration
├── Dockerfile.backend       # Backend container
├── Dockerfile.frontend      # Frontend container
└── README.md
```

---

## Database Schema

```sql
CREATE TABLE task (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_task_status ON task(status);
CREATE INDEX idx_task_created_at ON task(created_at DESC);
```

---

## API Endpoints

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| `GET` | `/api/tasks` | Get latest 5 incomplete tasks | - | Array of tasks |
| `POST` | `/api/tasks` | Create a new task | `{title, description}` | Created task |
| `PUT` | `/api/tasks/:id/complete` | Mark task as completed | - | Updated task |
| `GET` | `/health` | Health check | - | `{status, timestamp}` |

### Example Requests

**Create a task:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"My Task","description":"Task description"}'
```

**Get tasks:**
```bash
curl http://localhost:3000/api/tasks
```

**Complete a task:**
```bash
curl -X PUT http://localhost:3000/api/tasks/1/complete
```

---

## Testing

### Backend Tests
```bash
cd backend
npm test
```

**Test Coverage:**
- ✅ Unit tests for Service layer
- ✅ Unit tests for Repository layer  
- ✅ Integration tests for API endpoints

### Frontend Tests
```bash
cd frontend
npm test
```

**Test Coverage:**
- ✅ TaskForm component tests
- ✅ TaskCard component tests

---

## Design Decisions

### Architecture

1. **Layered Architecture** (Controller → Service → Repository)
   - Separation of concerns
   - Easy to test each layer independently
   - Follows SOLID principles, especially Single Responsibility and Dependency Inversion

2. **RESTful API Design**
   - Standard HTTP methods (GET, POST, PUT)
   - Clear endpoint naming (`/tasks`, `/tasks/:id/complete`)
   - Proper status codes (200, 201, 400, 404)

3. **Single Table Design**
   - Simple requirements don't need complex schema
   - All data in one `task` table
   - Efficient queries with proper indexes

4. **Docker First Approach**
   - Evaluator only needs Docker
   - No manual setup required
   - Consistent environment across machines

### Technology Choices

- **TypeScript**: Type safety, better developer experience, fewer bugs
- **React**: Component-based architecture, highly testable
- **Express**: Lightweight, flexible, easy to test
- **PostgreSQL**: Reliable, ACID-compliant, standard SQL
- **Docker**: Reproducible, isolated, production-ready

---

## Requirements Compliance

| Requirement | Status | Evidence |
|------------|--------|----------|
| Create task with title + description | ✅ | TaskForm component, POST /api/tasks |
| Latest 5 incomplete tasks shown | ✅ | `SELECT * FROM task WHERE status='pending' ORDER BY created_at DESC LIMIT 5` |
| Done button marks complete | ✅ | PUT /api/tasks/:id/complete |
| Completed tasks not visible | ✅ | Filtered by status='pending' |
| Relational database | ✅ | PostgreSQL |
| Table named "task" | ✅ | Single table `task` |
| Backend REST API | ✅ | Express.js endpoints |
| Frontend SPA | ✅ | React application |
| All components run using Docker | ✅ | docker-compose with 3 services |
| Clean architecture | ✅ | Controllers → Services → Repositories |
| SOLID principles | ✅ | Single responsibility, dependency injection |
| Backend unit tests | ✅ | Service + Repository tests |
| Backend integration tests | ✅ | API endpoint tests |
| Frontend component tests | ✅ | TaskForm + TaskCard tests |
| Pretty UI (extra) | ✅ | Clean Tailwind CSS design |

---

## Troubleshooting

### Port Conflicts

If ports are already in use:
```bash
# Stop other containers using the same ports
docker stop <container-name>

# Or change ports in docker-compose.yml
```

### Database Issues

```bash
# View database logs
docker logs taskpro-db

# Reset database volume
docker-compose down -v
docker-compose up --build
```

### Check All Services

```bash
# View running containers
docker ps

# View all logs
docker-compose logs -f
```

---

## License

ISC

---

**Built for Assessment** ✅

This project was built specifically for this Full Stack Engineer/Intern assessment, following all requirements precisely.
