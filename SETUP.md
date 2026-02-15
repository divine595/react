# Redivine-Isimbi Backend Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- MySQL Server (v8 or higher)
- npm or yarn

## Setup Instructions

### 1. Database Setup

1. Start MySQL server
2. Open MySQL command line or phpMyAdmin
3. Run the SQL script:
   ```bash
   mysql -u root -p < backend/database.sql
   ```
   Or manually execute the SQL in `backend/database.sql`

### 2. Backend Configuration

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure `.env` file:
   - Open `backend/.env`
   - Update database credentials:
     ```
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=redivine-isimbi
     JWT_SECRET=your_secret_key_here
     ```

4. Start the backend server:
   ```bash
   npm run dev
   ```
   Server will run on http://localhost:5000

### 3. Frontend Setup

1. Install frontend dependencies (from root folder):
   ```bash
   npm install axios
   ```

2. Start the frontend:
   ```bash
   npm run dev
   ```
   Frontend will run on http://localhost:5173

## Default Admin Credentials

**Username:** admin  
**Password:** admin123

## API Endpoints

### Authentication
- POST `/api/users/register` - Register new user
- POST `/api/users/login` - Login user

### Users (Admin only)
- GET `/api/users` - Get all users
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user

### Contents
- POST `/api/contents` - Create content (authenticated)
- GET `/api/contents` - Get all contents
- GET `/api/contents/:id` - Get single content
- PUT `/api/contents/:id` - Update content (authenticated)
- DELETE `/api/contents/:id` - Delete content (admin only)

## Admin Dashboard Features

1. **User Management**
   - View all users
   - Add new users
   - Edit user details
   - Delete users
   - Assign roles (admin/user)

2. **Content Management**
   - View all contents
   - Create new content
   - Edit content
   - Delete content
   - Publish/Draft status

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database `redivine-isimbi` exists

### CORS Error
- Backend must run on port 5000
- Frontend must run on port 5173
- Check CORS configuration in `server.js`

### Authentication Error
- Clear browser localStorage
- Check JWT_SECRET in `.env`
- Verify token is being sent in headers

## Project Structure

```
react-isimbi/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── userController.js
│   │   └── contentController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   └── contentRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
├── src/
│   ├── Component/
│   │   ├── Admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── AdminDashboard.css
│   │   └── Login.jsx
│   └── App.jsx
└── package.json
```
