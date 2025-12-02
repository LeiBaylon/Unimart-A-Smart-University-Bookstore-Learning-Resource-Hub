# 🚀 Quick Start Guide

## Prerequisites Installation

### 1. Install PostgreSQL (Required)

**macOS (using Homebrew):**
```bash
# Install PostgreSQL
brew install postgresql@14

# Start PostgreSQL service
brew services start postgresql@14

# Create database
createdb unimart_db

# Run database migrations
psql -d unimart_db -f backend/migrations/init_schema.sql
```

**Alternative: Postgres.app**
1. Download from https://postgresapp.com/
2. Install and start the app
3. Click "Initialize" to create a new server
4. Open terminal and run:
```bash
createdb unimart_db
psql -d unimart_db -f backend/migrations/init_schema.sql
```

### 2. Update Database Credentials

Edit `backend/.env` file with your PostgreSQL credentials:
```env
DB_USER=postgres
DB_PASSWORD=postgres  # or your password
```

## Running the Application

### Option 1: Run Both Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```
Backend runs on: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm start
```
Frontend runs on: http://localhost:3000

### Option 2: Using PM2 (Process Manager)

```bash
# Install PM2 globally
npm install -g pm2

# Start backend
cd backend
pm2 start server.js --name unimart-backend

# Start frontend
cd ../frontend
pm2 start npm --name unimart-frontend -- start

# View status
pm2 status

# View logs
pm2 logs
```

## Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api/v1
- **Health Check:** http://localhost:5000/health

## Default Test Accounts

After running migrations, you'll have:

**Admin Account:**
- Email: admin@university.edu
- Password: Admin123

**Student Account:**
- Email: student@university.edu
- Password: Student123

## Troubleshooting

### Backend won't start
- ✅ PostgreSQL is installed and running
- ✅ Database `unimart_db` exists
- ✅ Migrations have been run
- ✅ `.env` file has correct credentials

### Frontend shows API errors
- ✅ Backend server is running on port 5000
- ✅ Check `frontend/.env` has `REACT_APP_API_URL=http://localhost:5000/api/v1`

### Port already in use
```bash
# Find process using port 5000
lsof -ti:5000

# Kill the process
kill -9 $(lsof -ti:5000)
```

## Development Workflow

1. Make backend changes → Server auto-restarts (with nodemon)
2. Make frontend changes → Browser auto-refreshes
3. Check console for errors
4. Test API endpoints using browser or Postman

## Next Steps

1. Browse products at http://localhost:3000
2. Register a new account
3. Add items to cart
4. Complete checkout process
5. Access admin dashboard at http://localhost:3000/admin (login as admin)

---

**Current Status:**
- ✅ Frontend is running on http://localhost:3000
- ⏳ Backend needs PostgreSQL to be installed and running
