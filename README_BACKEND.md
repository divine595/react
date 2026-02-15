# Redivine-Isimbi - Full Stack Application

A full-stack React application with Node.js/Express backend and MySQL database for user and content management.

## Features

✅ User Authentication (JWT)  
✅ Admin Dashboard  
✅ User Management (CRUD)  
✅ Content Management (CRUD)  
✅ Role-based Access Control  
✅ Responsive Design  

## Tech Stack

**Frontend:**
- React 19
- Vite
- CSS3

**Backend:**
- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcryptjs

## Quick Start

### 1. Run Setup Script
```bash
setup.bat
```

### 2. Setup MySQL Database

Create database and tables:
```sql
CREATE DATABASE `redivine-isimbi`;
```

Then run:
```bash
cd backend
npm run create-admin
```

### 3. Configure Environment

Edit `backend/.env`:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=redivine-isimbi
JWT_SECRET=your_secret_key
```

### 4. Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### 5. Login

Open http://localhost:5173

**Admin Credentials:**
- Username: `admin`
- Password: `admin123`

## API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "username": "john",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

#### Login
```http
POST /api/users/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

### User Management (Admin Only)

#### Get All Users
```http
GET /api/users
Authorization: Bearer <token>
```

#### Update User
```http
PUT /api/users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "username": "newname",
  "email": "new@email.com",
  "role": "admin"
}
```

#### Delete User
```http
DELETE /api/users/:id
Authorization: Bearer <token>
```

### Content Management

#### Create Content
```http
POST /api/contents
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My Article",
  "description": "Short description",
  "content": "Full content here",
  "status": "published"
}
```

#### Get All Contents
```http
GET /api/contents
```

#### Get Single Content
```http
GET /api/contents/:id
```

#### Update Content
```http
PUT /api/contents/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "content": "Updated content",
  "status": "draft"
}
```

#### Delete Content (Admin Only)
```http
DELETE /api/contents/:id
Authorization: Bearer <token>
```

## Admin Dashboard

Access the admin dashboard after logging in as admin:
- Navigate to "Admin Dashboard" in the sidebar
- Manage users and contents
- Create, edit, and delete records
- Switch between Users and Contents tabs

## Project Structure

```
react-isimbi/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── controllers/
│   │   ├── userController.js    # User CRUD operations
│   │   └── contentController.js # Content CRUD operations
│   ├── middleware/
│   │   └── auth.js              # JWT authentication
│   ├── routes/
│   │   ├── userRoutes.js        # User API routes
│   │   └── contentRoutes.js     # Content API routes
│   ├── .env                     # Environment variables
│   ├── server.js                # Express server
│   ├── createAdmin.js           # Admin user creation script
│   └── package.json
├── src/
│   ├── Component/
│   │   ├── Admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── AdminDashboard.css
│   │   ├── Login.jsx
│   │   ├── sidebar.jsx
│   │   └── ...
│   ├── App.jsx
│   └── main.jsx
├── SETUP.md                     # Detailed setup guide
└── package.json
```

## Database Schema

### Users Table
```sql
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- username (VARCHAR(50), UNIQUE)
- email (VARCHAR(100), UNIQUE)
- password (VARCHAR(255))
- role (ENUM: 'admin', 'user')
- created_at (TIMESTAMP)
```

### Contents Table
```sql
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- title (VARCHAR(255))
- description (TEXT)
- content (TEXT)
- author_id (INT, FOREIGN KEY)
- status (ENUM: 'draft', 'published')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Role-based access control
- Protected API endpoints
- SQL injection prevention with prepared statements

## Troubleshooting

**Database Connection Failed:**
- Check MySQL is running
- Verify credentials in `.env`
- Ensure database exists

**CORS Error:**
- Backend must run on port 5000
- Frontend must run on port 5173

**Login Failed:**
- Run `npm run create-admin` in backend folder
- Clear browser cache/localStorage

## License

MIT

## Author

Masengesho Divine
