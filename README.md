
# Task Management System

## Project Overview
The Task Management System is a REST API built using Node.js, Express.js, and MongoDB. It helps users create, view, update, delete, search, filter, and manage tasks.

## Live Deployment

The Task Management System API is deployed on Render.

**Live API URL:** https://task-management-system-6eee.onrender.com

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Features
- Create new tasks
- View all tasks
- View a single task by ID
- Update existing tasks
- Delete tasks
- Filter tasks by status
- Filter tasks by priority
- Search tasks by title
- Sort tasks by creation date and due date
- View task statistics
- Input validation and error handling

## Task Details
Each task contains:
- Title
- Description
- Status (Pending, In Progress, Completed)
- Priority (Low, Medium, High)
- Due Date
- Created At
- Updated At

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/dhanamyoga5-lab/task-management-system.git
   ```

2. Open the project folder:

   ```bash
   cd task-management-system
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root folder.

5. Add your environment variables:

   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```

6. Start the server:

   ```bash
   node server.js
   ```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Check API status |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks/stats | Get task statistics |

## Filtering, Searching and Sorting

- Filter by status: `/api/tasks?status=Pending`
- Filter by priority: `/api/tasks?priority=High`
- Search by title: `/api/tasks?search=assignment`
- Sort latest: `/api/tasks?sort=latest`
- Sort oldest: `/api/tasks?sort=oldest`
- Sort by due date: `/api/tasks?sort=dueDate`

## Database
MongoDB Atlas is used to store task information.

## Testing
All API endpoints are tested using Postman.

The Postman collection is included in the repository.

API testing screenshots are available in the `screenshots` folder.

## Security
- Environment variables are stored in `.env`.
- `.env` and `node_modules` are excluded using `.gitignore`.
- Database credentials are not shared in the GitHub repository.

## Learning Outcome
This project helped me understand REST API development, CRUD operations, MongoDB database integration, API testing, input validation, deployment, and error handling.
